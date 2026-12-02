#!/usr/bin/env node
// Blue Minch static site builder. No framework: pages are JS modules returning HTML strings.
// Usage: node build.js   (env: SITE_URL=https://user.github.io/BlueMinch-website  OUT=_site)
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { makeCtx, addressLine } = require('./src/lib');
const { render } = require('./src/partials/layout');
const nav = require('./src/partials/nav');

const OUT = path.resolve(process.env.OUT || '_site');
const site = JSON.parse(fs.readFileSync('content/site.json', 'utf8'));
if (process.env.SITE_URL) site.site.url = process.env.SITE_URL.replace(/\/$/, '');
const basePath = (new URL(site.site.url).pathname.replace(/\/?$/, '/'));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync('assets', path.join(OUT, 'assets'), { recursive: true });

const pages = fs.readdirSync('src/pages').filter((f) => f.endsWith('.js')).sort()
  .flatMap((f) => [].concat(require('./src/pages/' + f)));

const abs = (p) => site.site.url + '/' + p;
const xml = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Freshness: last commit date of the repo (stable across rebuilds, honest for lastmod); falls back to today outside git.
const today = new Date().toISOString().slice(0, 10);
let modified = today;
try { modified = execSync('git log -1 --format=%cs', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || today; } catch (e) { /* not a git checkout */ }

// ── Entity: one LocalBusiness node reused (by @id) from every page's graph ─────────────────────────────────────────────
const loc = site.location;
const address = {
  '@type': 'PostalAddress', addressLocality: loc.city, addressRegion: loc.region, addressCountry: loc.country,
  ...(loc.streetAddress ? { streetAddress: loc.streetAddress } : {}), ...(loc.postalCode ? { postalCode: loc.postalCode } : {})
};
const org = {
  '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': abs('#org'),
  name: site.brand.shortName, alternateName: site.brand.name, ...(site.brand.legalName ? { legalName: site.brand.legalName } : {}),
  url: abs(''), logo: abs('assets/img/icon-512.png'), image: abs(site.site.ogImage),
  description: site.seo.summary, slogan: site.brand.tagline, foundingDate: site.brand.founded,
  address,
  areaServed: [{ '@type': 'City', name: loc.city }, { '@type': 'AdministrativeArea', name: loc.region }, { '@type': 'Country', name: loc.countryName }],
  knowsAbout: site.seo.knowsAbout,
  knowsLanguage: site.languages.map((l) => l.name),
  numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 150, unitText: 'full-time professionals' },
  makesOffer: nav.solutions.map((n) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n.name, url: abs(n.path) } })),
  ...(site.contact.email ? { email: site.contact.email } : {}),
  ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
  ...(site.contact.mapUrl ? { hasMap: site.contact.mapUrl } : {}),
  ...(loc.geo.lat && loc.geo.lng ? { geo: { '@type': 'GeoCoordinates', latitude: +loc.geo.lat, longitude: +loc.geo.lng } } : {}),
  ...(loc.hours ? { openingHours: loc.hours } : {}),
  ...(loc.priceRange ? { priceRange: loc.priceRange } : {}),
  ...(site.social.some((s) => s.url) ? { sameAs: site.social.filter((s) => s.url).map((s) => s.url) } : {})
};
const website = {
  '@context': 'https://schema.org', '@type': 'WebSite', '@id': abs('#website'), url: abs(''), name: site.brand.shortName,
  alternateName: `${site.brand.shortName} — video marketing agency in ${loc.city}`, inLanguage: 'en-IN', publisher: { '@id': org['@id'] }
};

const built = [];
for (const page of pages) {
  const is404 = page.file === '404.html';
  const depth = page.path.split('/').filter(Boolean).length;
  const root = is404 ? basePath : (depth ? '../'.repeat(depth) : './');
  const ctx = makeCtx(site, page, root);
  let body = page.body(ctx);
  const jsonld = [org, website];
  if (page.path) {
    const crumbs = [{ name: 'Home', p: '' }, ...(page.crumbs || []), { name: page.navTitle || page.title, p: page.path }];
    jsonld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.p) })) });
  }
  const own = page.jsonld ? page.jsonld(ctx, { abs, org }) : [];
  // Every indexable page gets a WebPage node (unless it supplies a more specific *Page type) tying it to the entity and site.
  if (!own.some((n) => /Page$/.test(n['@type']))) {
    jsonld.push({
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': abs(page.path) + '#page', url: abs(page.path), name: page.title,
      description: page.description, inLanguage: 'en-IN', isPartOf: { '@id': website['@id'] }, about: { '@id': org['@id'] },
      primaryImageOfPage: { '@type': 'ImageObject', url: abs(site.site.ogImage), width: 1200, height: 630 }, dateModified: modified
    });
  }
  jsonld.push(...own);
  if (ctx.faqs.length) jsonld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: ctx.faqs.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a.replace(/<[^>]+>/g, '') } })) });
  let html = render(ctx, { ...page, jsonld: is404 ? [] : jsonld }, body).replace(/\{\{root\}\}/g, root);
  const file = page.file || path.join(page.path, 'index.html');
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), html);
  built.push({ ...page, file });
}

// ── sitemap.xml (with a video sitemap block for the portfolio page) ─────────────────────────────────────────────────────
const priority = (p) => (p === '' ? '1.0' : p.startsWith('solutions/') || p.startsWith('video-marketing-agency') ? '0.9' : '0.7');
const videoBlock = (p) => (p === 'work/' ? site.videos.filter((v) => v.src).map((v) => `
    <video:video>
      <video:thumbnail_loc>${xml(abs(v.posterLg || v.poster))}</video:thumbnail_loc>
      <video:title>${xml(v.title)}</video:title>
      <video:description>${xml(`${v.title}: ${v.category}${v.sub ? ' / ' + v.sub : ''} video by Blue Minch, a video marketing agency in ${loc.city}.`)}</video:description>
      <video:content_loc>${xml(abs(v.src))}</video:content_loc>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>`).join('') : '');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${built.filter((p) => !p.noindex).map((p) => `  <url><loc>${xml(abs(p.path))}</loc><lastmod>${modified}</lastmod><priority>${priority(p.path)}</priority>${videoBlock(p.path)}</url>`).join('\n')}
</urlset>
`);

// ── robots.txt: open to search engines and to the bots that power AI answers ───────────────────────────────────────────
// Search/retrieval bots are listed explicitly so a future blanket rule can't silently remove the site from AI answers.
// Training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot) are left at the default (allowed). To opt out of training
// only, add `User-agent: GPTBot` / `ClaudeBot` / `Google-Extended` with `Disallow: /`; that does not affect search or citations.
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *
Allow: /

# AI answer engines: these bots fetch pages to cite them in answers
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Applebot
User-agent: Bingbot
Allow: /

Sitemap: ${abs('sitemap.xml')}
`);

// ── llms.txt: plain-language map of the site for AI agents (optional, low cost; no vendor documents it as a ranking input) ──
const pageUrl = (p) => abs(p);
fs.writeFileSync(path.join(OUT, 'llms.txt'), `# ${site.brand.shortName}

> ${site.seo.summary}

## Key facts
- Based in: ${addressLine(site)}
- Founded: ${site.brand.founded}
- Team: ${site.figures.professionals.value} ${site.figures.professionals.label}, ${site.figures.workstations.value} ${site.figures.workstations.label}
- Languages: ${site.languages.map((l) => l.name).join(', ')}
- How to start: request a free sample at ${pageUrl('enquire/')}

## Solutions
${nav.solutions.map((n) => `- [${n.name}](${pageUrl(n.path)}): ${n.blurb}`).join('\n')}

## Company
- [Video marketing agency in ${loc.city}](${pageUrl('video-marketing-agency-siliguri/')}): who we are, what we make and how to start
- [Our work](${pageUrl('work/')}): portfolio of AI ads, MicroDrama and UGC
- [About](${pageUrl('about/')}): origin and team
- [Infrastructure](${pageUrl('infrastructure/')}): capacity and production floor
- [Contact](${pageUrl('contact/')}): enquiries and address
`);

// ── Redirect stubs for old blueminch.com URLs (GitHub Pages cannot send HTTP 301, so use refresh + canonical) ────────────
for (const [from, to] of Object.entries(site.seo.redirects || {})) {
  if (built.some((p) => p.path === from)) continue;
  fs.mkdirSync(path.join(OUT, from), { recursive: true });
  fs.writeFileSync(path.join(OUT, from, 'index.html'), `<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><title>Moved | ${xml(site.brand.shortName)}</title>
<link rel="canonical" href="${xml(abs(to))}"><meta http-equiv="refresh" content="0; url=${xml(abs(to))}">
<meta name="robots" content="follow"></head>
<body><p>This page has moved to <a href="${xml(abs(to))}">${xml(abs(to))}</a>.</p></body></html>
`);
}

fs.writeFileSync(path.join(OUT, 'site.webmanifest'), JSON.stringify({ name: site.brand.shortName, short_name: site.brand.shortName, start_url: './', display: 'standalone', background_color: site.site.themeColor, theme_color: site.site.themeColor, icons: [{ src: 'assets/img/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'assets/img/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }] }, null, 2));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
if (fs.existsSync('CNAME')) fs.copyFileSync('CNAME', path.join(OUT, 'CNAME'));
console.log(`Built ${built.length} pages → ${path.relative(process.cwd(), OUT)}/ (base ${basePath})`);
