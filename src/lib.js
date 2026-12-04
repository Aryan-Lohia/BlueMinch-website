// Shared render helpers. Every page module receives a ctx built in build.js.
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function makeCtx(site, page, root) {
  const ctx = { site, page, root, notes: new Map(), faqs: [] };
  ctx.url = (p = '') => root + p;
  ctx.asset = (p) => root + 'assets/' + p;

  // Figure: value + unit. Unverified figures still render (they come from client copy); markers stay off the page.
  ctx.fig = (id, opts = {}) => {
    const f = site.figures[id];
    if (!f) throw new Error('Unknown figure: ' + id);
    if (!f.verified && site.site.hideUnverified) return '';
    const unit = f.unit && opts.unit !== false ? `<span class="unit">${esc(f.unit)}</span>` : '';
    const count = opts.count ? ` data-count="${esc(f.value)}"` : '';
    return `<span class="fig"><span class="fig-v"${count}>${esc(f.value)}</span>${unit}</span>`;
  };
  ctx.figText = (id) => { const f = site.figures[id]; return f.value + (f.unit ? ' ' + f.unit : ''); };
  ctx.label = (id) => esc(site.figures[id].label);
  ctx.shown = (id) => site.figures[id].verified || !site.site.hideUnverified;
  // A "fact row" helper: big number + label, skipped entirely when hidden.
  ctx.stat = (id, cls = '') => ctx.shown(id)
    ? `<div class="stat ${cls}">${ctx.fig(id, { count: true })}<span class="stat-l">${ctx.label(id)}</span></div>` : '';

  ctx.faq = (items, title = 'Good questions. Straight answers.', kicker = 'FAQ', o = {}) => {
    ctx.faqs.push(...items);
    return `<section class="s-faq L-faq tone-${o.tone || 'paper'}" aria-labelledby="faq-h">
  <div class="wrap faq-grid">
    <div class="faq-head reveal">${label(kicker)}<h2 id="faq-h" class="h2">${esc(title)}</h2></div>
    <div class="faq-list reveal">${items.map((q, i) => `
      <details class="faq-item"${i === 0 ? ' open' : ''}><summary><span class="mono faq-n">${String(i + 1).padStart(2, '0')}</span><span class="faq-q">${esc(q.q)}</span><span class="faq-x" aria-hidden="true"></span></summary><div class="faq-a"><p>${q.a}</p></div></details>`).join('')}
    </div>
  </div>
</section>`;
  };
  return ctx;
}

const label = (t, cls = '') => `<p class="label mono ${cls}"><span class="rec" aria-hidden="true"></span>${esc(t)}</p>`;

const btn = (href, text, kind = 'primary', extra = '') => {
  const [k, ...rest] = String(kind).split(/\s+/);
  return `<a class="${['btn', 'btn-' + k, ...rest].join(' ')}" href="${href}"${extra}><span>${esc(text)}</span><svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></a>`;
};

const playIcon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="play-ico"><circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="2"/><path d="M26 20v24l19-12z" fill="currentColor"/></svg>`;

// Responsive photo from content/site.json photos (avif + webp + jpg fallback).
function pic(ctx, key, o = {}) {
  const p = ctx.site.photos[key]; if (!p || !p.src) throw new Error('Unknown photo ' + key);
  const set = (ext) => [480, 960, 1600].map((w) => `${ctx.url(p.src)}-${w}.${ext} ${w}w`).join(', ');
  const sizes = o.sizes || '(min-width: 960px) 50vw, 100vw';
  return `<picture class="${o.pcls || ''}"><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img class="${o.cls || ''}" src="${ctx.url(p.src)}-960.jpg" width="${p.w}" height="${p.h}" alt="${o.alt === '' ? '' : esc(p.alt)}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`;
}

const fp = (v) => `object-position:${v.fx == null ? 50 : v.fx}% ${v.fy == null ? 38 : v.fy}%`;
const vById = (ctx, id) => { const v = ctx.site.videos.find((x) => x.id === id); if (!v) throw new Error('Unknown video ' + id); return v; };

// Work tile: poster + 6s muted preview (hover-play on desktop, in-view play on touch); click opens the full reel with sound.
function videoTile(ctx, v, cls = '') {
  const data = `data-cat="${esc(v.category)}"${v.sub ? ` data-sub="${esc(v.sub)}"` : ''}`;
  const tag = `<span class="vt-cat mono">${esc(v.category)}${v.sub ? ' / ' + esc(v.sub) : ''}${v.excerpt ? ' · Excerpt' : ''}</span>`;
  if (!v.src) return '';
  const land = v.orient === 'landscape';
  return `<figure class="vt ${land ? 'vt-land' : 'vt-vert'} ${cls}" ${data}>
  <button class="vt-frame" type="button" data-video="${esc(ctx.url(v.src))}" data-poster="${esc(ctx.url(v.posterLg || v.poster))}" data-orient="${land ? 'landscape' : 'portrait'}" data-type="file" data-title="${esc(v.title)}" aria-label="Play ${esc(v.title)} with sound">
    <img class="vt-poster" style="${fp(v)}" src="${ctx.url(v.poster)}" srcset="${ctx.url(v.poster)} ${land ? 640 : 360}w, ${ctx.url(v.posterLg)} ${land ? 1280 : 720}w" sizes="(min-width:960px) 22vw, 60vw" alt="" loading="lazy" decoding="async">
    <video style="${fp(v)}" muted loop playsinline preload="none" data-lazy="${esc(ctx.url(v.loop))}" data-hover aria-hidden="true"></video>
    ${playIcon}<span class="vt-sound mono" aria-hidden="true">▶ Watch with sound</span></button>
  <figcaption>${tag}<span class="vt-t">${esc(v.title)}</span></figcaption></figure>`;
}

// Hero media: a vertical clip (loop in place, tap = pop-up with sound), framed on the face.
function heroVideo(ctx, id) {
  const v = vById(ctx, id);
  return `<div class="hero-art hero-vid"><button class="hv${v.orient === 'landscape' ? ' hv-land' : ''}" type="button" data-video="${esc(ctx.url(v.src))}" data-poster="${esc(ctx.url(v.posterLg))}" data-orient="${v.orient === 'landscape' ? 'landscape' : 'portrait'}" data-type="file" data-title="${esc(v.title)}" aria-label="Play ${esc(v.title)} with sound">
  <img style="${fp(v)}" src="${ctx.url(v.posterLg)}" alt="" width="720" height="1280" fetchpriority="high" decoding="async"><video style="${fp(v)}" muted loop playsinline preload="none" data-lazy="${esc(ctx.url(v.hero || v.loop))}" aria-hidden="true"></video>${playIcon}<span class="hv-cap mono">${esc(v.title)}</span></button></div>`;
}

// Phone-frame mockup with an autoplaying muted loop; tap opens the full reel.
function phone(ctx, v, cls = '') {
  return `<button class="phone${v.orient === 'landscape' ? ' phone-land' : ''} ${cls}" type="button" data-video="${esc(ctx.url(v.src))}" data-poster="${esc(ctx.url(v.posterLg))}" data-orient="${v.orient === 'landscape' ? 'landscape' : 'portrait'}" data-type="file" data-title="${esc(v.title)}" aria-label="Play ${esc(v.title)} with sound">
  <span class="phone-screen"><img style="${fp(v)}" src="${ctx.url(v.poster)}" alt="" loading="lazy" decoding="async" width="360" height="640"><video style="${fp(v)}" muted loop playsinline preload="none" data-lazy="${esc(ctx.url(v.loop))}" aria-hidden="true"></video></span>
  <span class="phone-cap mono">${esc(v.title)}</span></button>`;
}
function phoneRow(ctx, ids, o = {}) {
  const vs = ids.map((id) => vById(ctx, id));
  return `<section class="s-phones L-phones tone-${o.tone || 'ink'}" aria-label="${esc(o.aria || 'Selected work')}">
  <div class="wrap phones-head">${label(o.kicker || 'Now playing')}${o.h ? `<h2 class="h2 reveal">${o.h}</h2>` : ''}${o.sub ? `<p class="lead reveal">${o.sub}</p>` : ''}</div>
  <div class="phones" tabindex="0" aria-label="Phone previews, scrolls sideways">${vs.map((v, i) => phone(ctx, v, 'ph-' + (i % 5))).join('')}</div>
  <p class="wrap phones-hint mono">Tap any screen to watch with sound</p>
</section>`;
}

// Full-bleed muted video band (landscape loop) with an overlay line; tap opens the full piece.
function bleedVideo(ctx, o) {
  const open = o.open ? vById(ctx, o.open) : o.play || null;
  const inner = `<video class="band-video" muted loop playsinline preload="none" data-lazy="${esc(ctx.url(o.src))}"${o.srcSm ? ` data-lazy-sm="${esc(ctx.url(o.srcSm))}"` : ''} poster="${esc(ctx.url(o.poster))}" aria-hidden="true"></video>`;
  return `<section class="s-band L-bleed tone-image band-video-wrap${o.cls ? ' ' + o.cls : ''}" aria-label="${esc(o.aria || 'Video')}">
  <div class="band-media">${inner}</div>
  <div class="wrap band-cap">${o.kicker ? `<p class="band-kicker mono">${esc(o.kicker)}</p>` : ''}<p class="band-line">${o.line}</p>${open ? `<button class="btn btn-ghost band-play" type="button" data-video="${esc(ctx.url(open.src))}" data-poster="${esc(ctx.url(open.posterLg || open.poster))}" data-orient="${open.orient || 'landscape'}" data-type="file" data-title="${esc(open.title)}"><span>${esc(o.cta || 'Watch with sound')}</span>${playMini}</button>` : ''}</div>
</section>`;
}
const playMini = `<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z" fill="currentColor"/></svg>`;

// Photo strip (BTS) — horizontal on mobile, staggered row on desktop.
function photoStrip(ctx, keys, o = {}) {
  return `<div class="bts${o.cls ? ' ' + o.cls : ''}" tabindex="0" aria-label="${esc(o.aria || 'Photos')}">${keys.map((k, i) => `<figure class="bts-i bts-${i % 6}">${pic(ctx, k, { sizes: '(min-width:960px) 22vw, 70vw' })}<figcaption class="mono">${esc(ctx.site.photos[k].cap || '')}</figcaption></figure>`).join('')}</div>`;
}

function showreel(ctx, title = 'Showreel') {
  const s = ctx.site.showreel;
  return `<div class="reel"><button class="reel-frame" type="button" data-video="${esc(ctx.url(s.src))}" data-poster="${esc(ctx.url(s.poster))}" data-orient="landscape" data-type="file" data-title="${esc(s.title)}" aria-label="Play the showreel full screen">
      <video muted loop playsinline preload="none" data-lazy="${esc(ctx.url(s.src))}"${s.srcSm ? ` data-lazy-sm="${esc(ctx.url(s.srcSm))}"` : ''} poster="${ctx.url(s.poster)}" aria-hidden="true"></video>
      <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
      ${playIcon}<span class="reel-status">${esc(title)}</span></button></div>`;
}

function photo(ctx, key, cls = '') {
  const p = ctx.site.photos[key];
  return `<figure class="ph ${cls}">${pic(ctx, key, { sizes: '(min-width:960px) 30vw, 60vw' })}<figcaption class="mono">${esc(p.cap || '')}</figcaption></figure>`;
}

function clientWall(ctx) {
  const list = ctx.site.clients.filter((c) => c.permission === 'granted' || ctx.site.showPendingClients);
  const link = (c, inner) => c.url
    ? `<a class="logo-link" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(c.name)} (opens in a new tab)">${inner}</a>`
    : inner;
  const item = (c) => c.logo
    ? `<li class="logo logo-img">${link(c, `<img src="${ctx.url(c.logo)}" alt="" loading="lazy" decoding="async">`)}</li>`
    : `<li class="logo logo-text">${link(c, `<span>${esc(c.name)}</span>`)}</li>`;
  const row = (arr, rev) => `<div class="marquee${rev ? ' rev' : ''}"><ul class="marquee-track">${arr.map(item).join('')}</ul><ul class="marquee-track" aria-hidden="true">${arr.map(item).join('')}</ul></div>`;
  // logos and wordmarks alternate so each row mixes both
  const withLogo = list.filter((c) => c.logo), noLogo = list.filter((c) => !c.logo), mixed = [];
  while (withLogo.length || noLogo.length) { if (withLogo.length) mixed.push(withLogo.shift()); if (withLogo.length) mixed.push(withLogo.shift()); if (noLogo.length) mixed.push(noLogo.shift()); }
  const half = Math.ceil(mixed.length / 2);
  return { html: `${row(mixed.slice(0, half))}${row(mixed.slice(half), true)}`, list };
}

function timeline(steps, cls = '') {
  return `<ol class="timeline ${cls}" style="--n:${steps.length}">${steps.map((s, i) => `
  <li class="tl-step reveal" style="--i:${i}"><span class="tl-tc mono">${'0' + (i + 1)} / ${'0' + steps.length}</span><span class="tl-dot" aria-hidden="true"></span><h3 class="tl-h">${esc(s.t)}</h3>${s.d ? `<p>${esc(s.d)}</p>` : ''}${s.cta ? btn(s.cta.href, s.cta.label, 'primary tl-try') : ''}</li>`).join('')}</ol>`;
}

function ctaBand(ctx, line, opts = {}) {
  const wa = waLink(ctx);
  return `<section class="s-cta L-cta tone-${opts.tone || 'blue'}" aria-labelledby="cta-h">
  <div class="wrap">
    ${label(opts.kicker || 'Your move')}
    <h2 id="cta-h" class="mega">${String(line).includes('\n') ? String(line).split('\n').map((part) => `<span class="nw">${esc(part)}</span>`).join('<br>') : esc(line)}</h2>
    ${opts.sub ? `<p class="lead">${esc(opts.sub)}</p>` : ''}
    <div class="btns">${btn(ctx.url('enquire/'), opts.primary || 'Get a Free Sample', 'primary')}${btn(ctx.url('enquire/?type=brief'), opts.secondary || 'Discuss Your Requirements', 'ghost')}${wa ? btn(wa, 'WhatsApp us', 'ghost', ' target="_blank" rel="noopener"') : ''}</div>
    ${opts.note ? `<p class="cta-note mono">${esc(opts.note)}</p>` : ''}
  </div></section>`;
}

// One formatted address string for the footer, Contact page and JSON-LD. City/region are confirmed; street + postcode appear once supplied.
const addressLine = (site) => {
  if (site.contact.address) return site.contact.address;
  const l = site.location;
  return [l.streetAddress, l.city, [l.region, l.postalCode].filter(Boolean).join(' '), l.countryName].filter(Boolean).join(', ');
};
const SILIGURI_PATH = 'video-marketing-agency-siliguri/';

const waLink = (ctx) => {
  const w = ctx.site.whatsapp;
  return w && w.number ? `https://wa.me/${w.number}?text=${encodeURIComponent(w.message || '')}` : '';
};

const pageHero = (ctx, { kicker, title, sub, ctas = true, explore = 'Explore Our Work', exploreHref, reel = true, reelTitle, heroVideoId, heroPhoto, heroWide = false, heroEmbed = '', extra = '' }) => `
<section class="s-hero s-hero-inner L-hero-split tone-paper" aria-labelledby="h1">
  <div class="wrap hero-split"><div>
    ${label(kicker)}
    <h1 id="h1" class="h1 split">${title}</h1>
    ${sub ? `<p class="lead reveal">${sub}</p>` : ''}
    ${ctas ? `<div class="btns reveal">${btn(ctx.url('enquire/'), 'Get a Free Sample')}${btn(exploreHref || ctx.url('work/'), explore, 'ghost')}</div>` : ''}${extra}
  </div>${heroPhoto ? `<div class="hero-art hero-photo${heroWide ? ' wide' : ''}">${pic(ctx, heroPhoto, { eager: true, sizes: '(min-width:960px) 42vw, 90vw' })}</div>` : heroEmbed ? `<div class="hero-art hero-yt">${heroEmbed}</div>` : heroVideoId ? heroVideo(ctx, heroVideoId) : ''}</div>
</section>
${reel === 'phones' ? '' : reel ? `<section class="s-reel L-bleed tone-image" aria-label="Showreel"><div class="wrap-wide">${showreel(ctx, reelTitle)}</div></section>` : ''}`;

// Inline headline chip: a face-centred crop of real footage or a photo (content/site.json chips). Unknown ids render nothing.
const CHIPS = require('../content/site.json').chips || {};
const chip = (id, o = {}) => {
  const c = CHIPS[id]; if (!c) return '';
  const vid = c.loop ? `<video muted loop playsinline preload="none" data-lazy="{{root}}${esc(c.loop)}" aria-hidden="true"></video>` : '';
  return `<span class="chip-in chip-media" aria-hidden="true"><img src="{{root}}${esc(c.poster)}" alt="" width="420" height="200"${o.eager ? '' : ' loading="lazy"'} decoding="async">${vid}</span>`;
};

// Answer-first entity block (AEO): a self-contained definition plus a fact sheet, built only from verified figures.
// The same sentence lives in content/site.json (seo.summary) so title, schema, llms.txt and page copy never drift apart.
function answerBlock(ctx, o = {}) {
  const s = ctx.site, l = s.location;
  const rows = [
    ['Based in', `${l.city}, ${l.region}, ${l.countryName}`],
    ['Founded', ctx.figText('founded')],
    ['Team', `${ctx.figText('professionals')} ${ctx.label('professionals')}, ${ctx.figText('workstations')} ${ctx.label('workstations')}`],
    ['Services', s.seo.knowsAbout.slice(1, 7).join(', ')],
    ['Languages', `${ctx.figText('languages')} production languages including Bengali, Hindi and Nepali`],
    ['How to start', 'A free sample, then a quote per brief']
  ];
  return `<section class="s-answer L-answer tone-${o.tone || 'paper'}" aria-labelledby="ans-h">
  <div class="wrap ans-grid">
    <div>${label(o.kicker || 'The short answer')}<h2 id="ans-h" class="h2 reveal">${o.h || 'What is Blue Minch?'}</h2></div>
    <div>
      <p class="ans-lead reveal">${esc(o.lead || s.seo.summary)}</p>
      <dl class="specs ans-facts reveal">${rows.map(([k, v]) => `<dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      ${o.cta || ''}
    </div>
  </div>
</section>`;
}

// Full-bleed photo band with an overlay line.
function bleedPhoto(ctx, key, o = {}) {
  return `<section class="s-band L-bleed tone-image band-photo-wrap${o.cls ? ' ' + o.cls : ''}" aria-label="${esc(o.aria || 'Photo')}">
  <div class="band-media">${pic(ctx, key, { sizes: '100vw', pcls: 'band-pic', alt: '' })}</div>
  <div class="wrap band-cap">${o.kicker ? `<p class="band-kicker mono">${esc(o.kicker)}</p>` : ''}<p class="band-line">${o.line}</p></div>
</section>`;
}

// Photo slideshow (cross-fade). Slide 1 is visible without JS; assets/js/main.js adds auto-advance (paused on hover/focus,
// off-screen and with reduced motion) plus the dot buttons.
function slideshow(ctx, keys, o = {}) {
  const sizes = o.sizes || '(min-width:960px) 45vw, 100vw';
  const arrow = (dir, labelText) => `<button type="button" class="slides-arrow slides-${dir}" aria-label="${labelText}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${dir === 'prev' ? 'M15 5 8 12l7 7' : 'M9 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="2.2"/></svg></button>`;
  return `<div class="slides" data-slides role="group" aria-roledescription="carousel" aria-label="${esc(o.aria || 'Photos')}">
    ${keys.map((k, i) => `<div class="slide${i === 0 ? ' is-on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${keys.length}"${i === 0 ? '' : ' aria-hidden="true"'}>${pic(ctx, k, { sizes })}</div>`).join('')}
    ${keys.length > 1 ? `${arrow('prev', 'Previous photo')}${arrow('next', 'Next photo')}` : ''}
    <div class="slides-dots" role="group" aria-label="Choose photo">${keys.map((k, i) => `<button type="button" class="slides-dot" aria-label="Photo ${i + 1}" aria-current="${i === 0}"></button>`).join('')}</div>
  </div>`;
}

// Every distinct shot from the Academy Drive folder, in slideshow order.
const ACADEMY_SLIDES = ['academy-door', 'academy-room', 'academy-editor', 'academy-s1', 'academy-pair', 'academy-s3', 'academy-laptop', 'academy-s2', 'academy-row', 'academy-s4'];

/** Process / workflow section h2: first sentence on line 1, remainder on line 2; optional accent phrase in orange. */
function processH2(h, accent) {
  if (!h) return '';
  const dot = h.indexOf('. ');
  if (dot === -1) return esc(h);
  let line1 = h.slice(0, dot + 1);
  const line2 = h.slice(dot + 2);
  if (accent) {
    const i = line1.toLowerCase().indexOf(String(accent).toLowerCase());
    if (i >= 0) {
      line1 = esc(line1.slice(0, i)) + '<span class="word-pop">' + esc(line1.slice(i, i + accent.length)) + '</span>' + esc(line1.slice(i + accent.length));
    } else line1 = esc(line1);
  } else line1 = esc(line1);
  return line1 + '<br><span class="process-h-l2">' + esc(line2) + '</span>';
}

module.exports = { slideshow, ACADEMY_SLIDES, answerBlock, addressLine, SILIGURI_PATH, bleedPhoto, chip, heroVideo, fp, esc, slug, makeCtx, label, btn, videoTile, showreel, photo, pic, phone, phoneRow, bleedVideo, photoStrip, vById, clientWall, timeline, ctaBand, waLink, pageHero, playIcon, processH2 };
