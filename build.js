#!/usr/bin/env node
// Blue Minch static site builder. No framework: pages are JS modules returning HTML strings.
// Usage: node build.js   (env: SITE_URL=https://user.github.io/BlueMinch-website  OUT=_site)
const fs = require('fs');
const path = require('path');
const { makeCtx } = require('./src/lib');
const { render } = require('./src/partials/layout');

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
const org = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': abs('#org'),
  name: site.brand.shortName, alternateName: site.brand.name, url: abs(''), logo: abs('assets/img/icon-512.png'),
  foundingDate: site.brand.founded, slogan: site.brand.tagline,
  description: 'AI-enabled, high-volume video production company built for unbelievable turnaround times and precise execution at scale.',
  ...(site.contact.email ? { email: site.contact.email } : {}),
  ...(site.social.some((s) => s.url) ? { sameAs: site.social.filter((s) => s.url).map((s) => s.url) } : {})
};

const built = [];
for (const page of pages) {
  const is404 = page.file === '404.html';
  const depth = page.path.split('/').filter(Boolean).length;
  const root = is404 ? basePath : (depth ? '../'.repeat(depth) : './');
  const ctx = makeCtx(site, page, root);
  let body = page.body(ctx);
  const jsonld = [org];
  if (page.path) {
    const crumbs = [{ name: 'Home', p: '' }, ...(page.crumbs || []), { name: page.navTitle || page.title, p: page.path }];
    jsonld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.p) })) });
  }
  if (page.jsonld) jsonld.push(...page.jsonld(ctx, { abs, org }));
  if (ctx.faqs.length) jsonld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: ctx.faqs.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a.replace(/<[^>]+>/g, '') } })) });
  let html = render(ctx, { ...page, jsonld: is404 ? [] : jsonld }, body).replace(/\{\{root\}\}/g, root);
  const file = page.file || path.join(page.path, 'index.html');
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), html);
  built.push({ ...page, file });
}

// sitemap, robots, manifest, .nojekyll
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${built.filter((p) => !p.noindex).map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${today}</lastmod><priority>${p.path === '' ? '1.0' : p.path.startsWith('solutions/') ? '0.9' : '0.7'}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml')}\n`);
fs.writeFileSync(path.join(OUT, 'site.webmanifest'), JSON.stringify({ name: site.brand.shortName, short_name: site.brand.shortName, start_url: './', display: 'standalone', background_color: site.site.themeColor, theme_color: site.site.themeColor, icons: [{ src: 'assets/img/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'assets/img/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }] }, null, 2));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
if (fs.existsSync('CNAME')) fs.copyFileSync('CNAME', path.join(OUT, 'CNAME'));
console.log(`Built ${built.length} pages → ${path.relative(process.cwd(), OUT)}/ (base ${basePath})`);
