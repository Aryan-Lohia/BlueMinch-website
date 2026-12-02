const { esc, btn, waLink, addressLine, SILIGURI_PATH } = require('../lib');
const nav = require('./nav');

// Home-page-only colour themes (see "Home page theme switch" in main.css). Blue stays constant; neutrals and the second accent change.
const THEMES = [
  { id: 'default', name: 'Default', sw: ['#F1F0EC', '#0A0A0A', '#FF4A1C'] },
  { id: 'slate', name: 'Slate', sw: ['#EDF0F4', '#0F172A', '#D97706'] },
  { id: 'sand', name: 'Sand', sw: ['#F4EFE6', '#1C1917', '#0F9D6B'] },
  { id: 'gold', name: 'Gold', sw: ['#FBF4D6', '#1A1608', '#FFC21A'] }
];
const swatch = (t) => `<span class="ts-sw" aria-hidden="true" style="--a:${t.sw[0]};--b:${t.sw[1]};--c:${t.sw[2]}"></span>`;
function themeSwitch() {
  return `<li class="theme-sw" data-theme-sw>
    <button class="ts-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="ts-menu"><span class="ts-dot" aria-hidden="true"></span>Theme<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
    <ul class="ts-menu" id="ts-menu" aria-label="Home page theme" hidden>${THEMES.map((t) => `<li><button type="button" data-theme-set="${t.id}" aria-pressed="${t.id === 'default'}">${swatch(t)}<span>${t.name}</span></button></li>`).join('')}</ul>
  </li>`;
}
function themeSwitchMobile() {
  return `<div class="mm-theme" role="group" aria-label="Home page theme"><p class="label mono">Theme</p><div class="mm-theme-opts">${THEMES.map((t) => `<button type="button" data-theme-set="${t.id}" aria-pressed="${t.id === 'default'}">${swatch(t)}<span>${t.name}</span></button>`).join('')}</div></div>`;
}

function head(ctx, meta) {
  const s = ctx.site;
  const canonical = s.site.url.replace(/\/$/, '') + '/' + (meta.file === '404.html' ? '' : meta.path);
  const og = s.site.url.replace(/\/$/, '') + '/' + s.site.ogImage;
  const title = meta.path === '' ? meta.title : `${meta.title} | ${s.brand.shortName}`;
  const ld = (meta.jsonld || []).map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n');
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta.description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="theme-color" content="${s.site.themeColor}">
<meta name="color-scheme" content="light">
${meta.noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">'}
${meta.noindex ? '' : `<link rel="alternate" hreflang="en-IN" href="${esc(canonical)}">
<link rel="alternate" hreflang="x-default" href="${esc(canonical)}">
<meta name="author" content="${esc(s.brand.shortName)}">
<meta name="geo.region" content="${esc(s.location.regionCode)}">
<meta name="geo.placename" content="${esc(s.location.city)}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(s.brand.name)}">
<meta property="og:locale" content="${s.site.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(og)}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(s.brand.name)} — AI video marketing agency in ${esc(s.location.city)}, ${esc(s.location.region)}"><meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(meta.description)}">
<meta name="twitter:image" content="${esc(og)}">
<meta name="twitter:image:alt" content="${esc(s.brand.name)} — AI video marketing agency in ${esc(s.location.city)}, ${esc(s.location.region)}">
<link rel="icon" href="${ctx.asset('img/favicon.ico')}" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="${ctx.asset('img/favicon-32.png')}">
<link rel="apple-touch-icon" href="${ctx.asset('img/apple-touch-icon.png')}">
<link rel="manifest" href="${ctx.url('site.webmanifest')}">
<link rel="preload" href="${ctx.asset('fonts/Anton-400.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ctx.asset('fonts/Inter-400-800.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ctx.asset('css/fonts.css')}">
<link rel="stylesheet" href="${ctx.asset('css/main.css')}">
<style>:root{--blue:${s.design.accent};--pop:${s.design.pop}}</style>${meta.path === '' ? `
<script>try{var t=localStorage.getItem('bm-home-theme');if(/^(slate|sand|gold)$/.test(t))document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>` : ''}
${ld}
</head>`;
}

function header(ctx, meta) {
  const cur = (p) => (meta.path === p ? ' aria-current="page"' : '');
  const inSol = meta.path.startsWith('solutions/');
  const sol = nav.solutions.map((n, i) => `<li class="${n.flagship ? 'flag' : ''}"><a href="${ctx.url(n.path)}"${cur(n.path)}><span class="mono dd-n">0${i + 1}</span><span class="dd-t">${esc(n.short || n.name)}</span><span class="dd-b">${esc(n.blurb)}</span></a></li>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="utility" role="navigation" aria-label="Secondary">
  <div class="wrap utility-in"><span class="mono ut-tc"><span class="rec"></span> ${esc(ctx.site.brand.core)}</span>
  <ul>${nav.secondary.map((n) => `<li><a href="${ctx.url(n.path)}"${cur(n.path)}>${esc(n.name)}</a></li>`).join('')}${meta.path === '' ? themeSwitch() : ''}</ul></div>
</div>
<header class="site-header" data-header>
  <div class="wrap hdr">
    <a class="brand" href="${ctx.url('')}" aria-label="${esc(ctx.site.brand.shortName)} — home"><img src="${ctx.asset('img/logo-color.png')}" alt="${esc(ctx.site.brand.name)}" width="404" height="118"></a>
    <nav class="main-nav" aria-label="Primary">
      <ul>
        <li class="has-dd" data-dd><button class="dd-btn${inSol ? ' is-cur' : ''}" type="button" aria-expanded="false" aria-controls="dd-sol">Solutions<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
          <div class="dd" id="dd-sol"><ul>${sol}</ul><a class="dd-all mono" href="${ctx.url('solutions/')}">All solutions →</a></div></li>
        ${nav.primary.map((n) => `<li><a href="${ctx.url(n.path)}"${cur(n.path)}>${esc(n.name)}</a></li>`).join('')}
      </ul>
    </nav>
    ${btn(ctx.url('enquire/'), 'Get a Free Sample', 'primary', ' data-hdr-cta')}
    <button class="burger" type="button" aria-expanded="false" aria-controls="mmenu" data-burger><span class="sr">Menu</span><span class="bars" aria-hidden="true"></span></button>
  </div>
</header>
<div class="mmenu" id="mmenu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
  <div class="mmenu-in">
    <p class="label mono"><span class="rec"></span>Solutions</p>
    <ul class="mm-sol">${nav.solutions.map((n, i) => `<li><a href="${ctx.url(n.path)}"${cur(n.path)}><span class="mono">0${i + 1}</span>${esc(n.short || n.name)}</a></li>`).join('')}</ul>
    <ul class="mm-main">${[...nav.primary, ...nav.secondary].map((n) => `<li><a href="${ctx.url(n.path)}"${cur(n.path)}>${esc(n.name)}</a></li>`).join('')}</ul>
    ${meta.path === '' ? themeSwitchMobile() : ''}
    ${btn(ctx.url('enquire/'), 'Get a Free Sample')}
  </div>
</div>`;
}

function footnotes() {
  return '';
}

function footer(ctx) {
  const s = ctx.site;
  const socials = s.social.filter((x) => x.url);
  const wa = waLink(ctx);
  const contactRows = [
    s.contact.email && `<dt class="mono">Email</dt><dd><a href="mailto:${esc(s.contact.email)}">${esc(s.contact.email)}</a></dd>`,
    s.contact.phone && `<dt class="mono">Phone</dt><dd><a href="tel:${esc(s.contact.phone)}">${esc(s.contact.phone)}</a></dd>`,
    `<dt class="mono">Office</dt><dd><address>${esc(addressLine(s))}</address></dd>`,
    wa && `<dt class="mono">WhatsApp</dt><dd><a href="${wa}" target="_blank" rel="noopener">Message us</a></dd>`
  ].filter(Boolean).join('');
  return `<footer class="site-footer">
  <div class="wrap">
    <p class="foot-mega" aria-hidden="true">EXECUTION IS EVERYTHING.</p>
    <div class="foot-cols">
      <div class="foot-brand">
        <img src="${ctx.asset('img/logo-color.png')}" alt="${esc(s.brand.name)}" width="202" height="59" loading="lazy">
        <p class="foot-tag">${esc(s.brand.tagline)}</p>
        <p class="muted">${esc(s.brand.origin)}</p>
        <p class="foot-local"><a href="${ctx.url(SILIGURI_PATH)}">Video marketing agency in ${esc(s.location.city)}</a></p>
        ${contactRows ? `<dl class="foot-contact">${contactRows}</dl>` : ''}
        ${socials.length ? `<ul class="socials">${socials.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a></li>`).join('')}</ul>` : ''}
      </div>
      <nav aria-label="Solutions"><h2 class="foot-h mono">Solutions</h2><ul>${nav.solutions.map((n) => `<li><a href="${ctx.url(n.path)}">${esc(n.short || n.name)}</a></li>`).join('')}</ul></nav>
      <nav aria-label="Company"><h2 class="foot-h mono">Company</h2><ul>${nav.company.map((n) => `<li><a href="${ctx.url(n.path)}">${esc(n.name)}</a></li>`).join('')}</ul></nav>
    </div>
    <p class="foot-illus mono">Illustrations are original artwork.</p>
    <div class="foot-base mono"><span>© ${new Date().getFullYear()} ${esc(s.brand.legalName || s.brand.name)}. All rights reserved.</span>
      <span><a href="${ctx.url('privacy-policy/')}">Privacy</a> · <a href="${ctx.url('terms-and-conditions/')}">Terms</a></span></div>
  </div>
</footer>
${wa ? `<a class="wa-float" href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp Blue Minch">WA</a>` : ''}
<div class="sticky-cta" data-sticky-cta>${btn(ctx.url('enquire/'), 'Get a Free Sample')}</div>
<div class="vmodal" id="vmodal" role="dialog" aria-modal="true" aria-label="Video player" hidden>
  <div class="vmodal-bar"><span class="mono" data-vtitle></span><span><button type="button" class="vm-btn" data-vfs>Full screen</button><button type="button" class="vm-btn" data-vclose>Close ✕</button></span></div>
  <div class="vmodal-stage" data-vstage></div>
</div>`;
}

function render(ctx, meta, body) {
  return `${head(ctx, meta)}
<body class="${meta.bodyClass || ''}">
${header(ctx, meta)}
<main id="main" tabindex="-1">
${body}
${footnotes(ctx)}
</main>
${footer(ctx)}
<script>window.BM=${JSON.stringify({ forms: ctx.site.forms, root: ctx.root })};</script>
<script src="${ctx.asset('js/main.js')}" defer></script>
</body>
</html>
`;
}

module.exports = { render };
