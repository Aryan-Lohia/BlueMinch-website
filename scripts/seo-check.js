#!/usr/bin/env node
// SEO / AEO regression check on the built site (_site). No browser needed: node build.js && node scripts/seo-check.js
// Fails (exit 1) on hard errors; prints warnings for things worth a human look.
const fs = require('fs');
const path = require('path');

const OUT = path.resolve(process.env.OUT || '_site');
const site = JSON.parse(fs.readFileSync('content/site.json', 'utf8'));
const errors = [], warns = [];
const fail = (m) => errors.push(m), warn = (m) => warns.push(m);

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const htmlFiles = walk(OUT).filter((f) => f.endsWith('.html'));
const city = site.location.city;

const sitemap = fs.readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const base = site.site.url.replace(/\/$/, '');
const inSitemap = new Set(locs.map((u) => u.replace(base, '').replace(/^\//, '')));

const titles = new Map(), descs = new Map();
const LOCAL_PAGES = ['', 'about/', 'contact/', 'solutions/', 'video-marketing-agency-siliguri/', 'solutions/ai-video-ads/', 'solutions/ugc-content/', 'solutions/influencer-marketing/'];

for (const f of htmlFiles) {
  const rel = path.relative(OUT, f).replace(/\\/g, '/').replace(/index\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');
  if (/http-equiv="refresh"/.test(html)) continue; // redirect stub
  const is404 = rel === '404.html';
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const tag = `/${rel}`;

  if (!title) fail(`${tag}: missing <title>`);
  if (title.length > 66) warn(`${tag}: title is ${title.length} chars (Google truncates around 60): ${title}`);
  if (!is404 && (desc.length < 70 || desc.length > 165)) warn(`${tag}: description is ${desc.length} chars (aim 70–160)`);
  if (h1s !== 1) fail(`${tag}: ${h1s} <h1>`);
  if (is404) continue;

  titles.set(title, [...(titles.get(title) || []), tag]);
  descs.set(desc, [...(descs.get(desc) || []), tag]);
  if (!/<link rel="canonical" href="[^"]+"/.test(html)) fail(`${tag}: missing canonical`);
  if (!/<meta name="robots" content="index, follow, max-image-preview:large/.test(html)) fail(`${tag}: missing robots meta with large-preview directives`);
  if (!inSitemap.has(rel)) fail(`${tag}: not in sitemap.xml`);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const nodes = [];
  for (const b of blocks) { try { nodes.push(JSON.parse(b)); } catch (e) { fail(`${tag}: invalid JSON-LD`); } }
  const types = nodes.map((n) => [].concat(n['@type']).join('/'));
  for (const need of ['LocalBusiness', 'WebSite', 'BreadcrumbList'].filter((t) => !(t === 'BreadcrumbList' && rel === ''))) if (!types.includes(need)) fail(`${tag}: JSON-LD missing ${need}`);
  if (!types.some((t) => /Page$/.test(t))) fail(`${tag}: JSON-LD missing a WebPage-type node`);
  const lb = nodes.find((n) => n['@type'] === 'LocalBusiness');
  if (lb && (!lb.address || lb.address.addressLocality !== city)) fail(`${tag}: LocalBusiness address.addressLocality should be ${city}`);

  if (LOCAL_PAGES.includes(rel)) {
    const visible = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
    if (!new RegExp(city).test(title + desc)) fail(`${tag}: ${city} missing from title/description`);
    if (!new RegExp(city).test(visible.replace(/<head>[\s\S]*?<\/head>/, ''))) fail(`${tag}: ${city} missing from page copy`);
  }
  if (rel !== 'video-marketing-agency-siliguri/' && !html.includes('video-marketing-agency-siliguri/')) fail(`${tag}: no internal link to the ${city} page`);
}
[...titles].filter(([, v]) => v.length > 1).forEach(([t, v]) => fail(`duplicate title "${t}" on ${v.join(', ')}`));
[...descs].filter(([, v]) => v.length > 1).forEach(([t, v]) => fail(`duplicate description on ${v.join(', ')}`));

// robots.txt / llms.txt / sitemap
const robots = fs.readFileSync(path.join(OUT, 'robots.txt'), 'utf8');
for (const bot of ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot']) if (!robots.includes(bot)) fail(`robots.txt does not name ${bot}`);
if (/Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt blocks the whole site');
if (!/Sitemap: /.test(robots)) fail('robots.txt has no Sitemap line');
if (!fs.existsSync(path.join(OUT, 'llms.txt'))) fail('llms.txt missing');
for (const u of locs) if (!inSitemap.has(u.replace(base, '').replace(/^\//, ''))) fail(`sitemap URL malformed: ${u}`);

// NAP completeness is a warning, not a failure: the client has not supplied it yet
const l = site.location;
if (!l.streetAddress || !l.postalCode) warn('NAP: street address / postal code not set in content/site.json → location (LocalBusiness lacks a full PostalAddress)');
if (!site.contact.phone) warn('NAP: contact.phone empty');
if (!site.contact.email) warn('NAP: contact.email empty');
if (!site.social.some((s) => s.url)) warn('sameAs: no social profile URLs set (links the entity to Instagram / LinkedIn / YouTube)');
if (!l.geo.lat) warn('geo: coordinates empty (copy from the Google Business Profile pin)');
if (/localhost/.test(site.site.url) && !process.env.SITE_URL) warn('site.url is localhost: set SITE_URL (or a CNAME) before deploying so canonicals/sitemap are real');

warns.forEach((w) => console.log('  ! ' + w));
errors.forEach((e) => console.log('  ✗ ' + e));
console.log(`\nSEO check: ${errors.length ? 'FAIL' : 'PASS'} — ${htmlFiles.length} HTML files, ${errors.length} error(s), ${warns.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
