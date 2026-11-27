// Shared render helpers. Every page module receives a ctx built in build.js.
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function makeCtx(site, page, root) {
  const ctx = { site, page, root, notes: new Map(), faqs: [] };
  ctx.url = (p = '') => root + p;
  ctx.asset = (p) => root + 'assets/' + p;

  // Figure: value + unit, dagger + footnote if unverified. Returns '' when hidden.
  ctx.fig = (id, opts = {}) => {
    const f = site.figures[id];
    if (!f) throw new Error('Unknown figure: ' + id);
    if (!f.verified && site.site.hideUnverified) return '';
    let mark = '';
    if (!f.verified) {
      if (!ctx.notes.has(id)) ctx.notes.set(id, f);
      mark = `<sup class="dagger" title="${esc(f.qualifier || 'Pending verification')}">†</sup>`;
    }
    const unit = f.unit && opts.unit !== false ? `<span class="unit">${esc(f.unit)}</span>` : '';
    const count = opts.count ? ` data-count="${esc(f.value)}"` : '';
    return `<span class="fig"><span class="fig-v"${count}>${esc(f.value)}</span>${unit}${mark}</span>`;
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
    <div class="faq-head reveal">${label(kicker)}<h2 id="faq-h" class="h2">${esc(title)}</h2>
      <p class="muted small">Draft answers — pending client approval.</p>
      <div class="faq-art float">${art(ctx, o.art || 'faq', { sizes: '(min-width:960px) 28vw, 70vw' })}</div></div>
    <div class="faq-list reveal">${items.map((q, i) => `
      <details class="faq-item"${i === 0 ? ' open' : ''}><summary><span class="mono faq-n">${String(i + 1).padStart(2, '0')}</span><span class="faq-q">${esc(q.q)}</span><span class="faq-x" aria-hidden="true"></span></summary><div class="faq-a"><p>${q.a}</p></div></details>`).join('')}
    </div>
  </div>
</section>`;
  };
  return ctx;
}

const label = (t, cls = '') => `<p class="label mono ${cls}"><span class="rec" aria-hidden="true"></span>${esc(t)}</p>`;

const btn = (href, text, kind = 'primary', extra = '') =>
  `<a class="btn btn-${kind}" href="${href}"${extra}><span>${esc(text)}</span><svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></a>`;

const playIcon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="play-ico"><circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="2"/><path d="M26 20v24l19-12z" fill="currentColor"/></svg>`;

function videoTile(ctx, v, cls = '') {
  const has = !!v.src;
  const data = `data-cat="${esc(v.category)}"${v.sub ? ` data-sub="${esc(v.sub)}"` : ''}`;
  const poster = v.poster ? ctx.url(v.poster) : '';
  const tag = `<span class="vt-cat mono">${esc(v.category)}${v.sub ? ' / ' + esc(v.sub) : ''}</span>`;
  if (!has) {
    return `<figure class="vt vt-pending ${cls}" ${data}>
  <div class="vt-frame"><span class="vt-tc mono" aria-hidden="true">00:00:00:00</span>${playIcon}<span class="vt-status mono">Video pending</span><span class="vt-bars" aria-hidden="true"><i></i><i></i><i></i></span></div>
  <figcaption>${tag}<span class="vt-t">${esc(v.title)}</span></figcaption></figure>`;
  }
  const src = v.type === 'embed' ? v.src : ctx.url(v.src);
  return `<figure class="vt ${cls}" ${data}>
  <button class="vt-frame" type="button" data-video="${esc(src)}" data-type="${esc(v.type || 'file')}" data-title="${esc(v.title)}" aria-label="Play ${esc(v.title)} full screen">
    ${v.type === 'embed' ? (poster ? `<img src="${poster}" alt="" loading="lazy">` : '') :
      `<video muted loop playsinline preload="none" data-lazy="${esc(src)}"${poster ? ` poster="${poster}"` : ''}></video>`}
    ${playIcon}</button>
  <figcaption>${tag}<span class="vt-t">${esc(v.title)}</span></figcaption></figure>`;
}

function showreel(ctx, title = 'Showreel') {
  const s = ctx.site.showreel;
  if (s.src) {
    const src = s.type === 'embed' ? s.src : ctx.url(s.src);
    return `<div class="reel"><button class="reel-frame" type="button" data-video="${esc(src)}" data-type="${esc(s.type)}" data-title="${esc(s.title)}" aria-label="Play showreel full screen">
      ${s.type === 'embed' ? '' : `<video muted loop playsinline autoplay preload="metadata" src="${esc(src)}"${s.poster ? ` poster="${ctx.url(s.poster)}"` : ''}></video>`}${playIcon}</button></div>`;
  }
  return `<div class="reel reel-pending" role="img" aria-label="Showreel pending — video not yet supplied">
    <div class="reel-frame">
      <img class="reel-bg" src="{{root}}assets/img/illustrations/reel-bg-960.webp" srcset="{{root}}assets/img/illustrations/reel-bg-480.webp 480w, {{root}}assets/img/illustrations/reel-bg-960.webp 960w, {{root}}assets/img/illustrations/reel-bg-1440.webp 1440w" sizes="100vw" width="1280" height="720" alt="" loading="lazy" decoding="async">
      <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
      <span class="reel-hud mono reel-hud-l"><span class="rec"></span> ${esc(title)}</span>
      <span class="reel-hud mono reel-hud-r" data-timecode>00:00:00:00</span>
      ${playIcon}
      <span class="reel-status">Showreel pending</span>
      <span class="reel-sub mono">Placeholder artwork — the real reel (ads · AI · UGC · MicroDrama · editing · the team · the floor) is coming from Blue Minch</span>
    </div></div>`;
}

function photo(ctx, key, cls = '') {
  const p = ctx.site.photos[key];
  if (p && p.src) return `<figure class="ph ${cls}"><img src="${ctx.url(p.src)}" alt="${esc(p.alt)}" loading="lazy"><figcaption class="mono">${esc(p.alt)}</figcaption></figure>`;
  return `<figure class="ph ph-pending ${cls}" role="img" aria-label="Photo pending: ${esc(p ? p.alt : key)}">
    <div class="ph-frame"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="11" width="38" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="24" cy="25" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 11l3-5h10l3 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>
    <span class="mono">Photo pending</span></div><figcaption class="mono">${esc(p ? p.alt : key)}</figcaption></figure>`;
}

function clientWall(ctx) {
  const list = ctx.site.clients.filter((c) => c.permission === 'granted' || ctx.site.showPendingClients);
  const item = (c) => c.logo
    ? `<li class="logo"><img src="${ctx.url(c.logo)}" alt="${esc(c.name)}" loading="lazy"></li>`
    : `<li class="logo logo-text"><span>${esc(c.name)}</span></li>`;
  const row = (arr, rev) => `<div class="marquee${rev ? ' rev' : ''}"><ul class="marquee-track">${arr.map(item).join('')}</ul><ul class="marquee-track" aria-hidden="true">${arr.map(item).join('')}</ul></div>`;
  const half = Math.ceil(list.length / 2);
  return { html: `${row(list.slice(0, half))}${row(list.slice(half), true)}`, list };
}

function timeline(steps, cls = '') {
  return `<ol class="timeline ${cls}" style="--n:${steps.length}">${steps.map((s, i) => `
  <li class="tl-step reveal" style="--i:${i}"><span class="tl-tc mono">${'0' + (i + 1)} / ${'0' + steps.length}</span><span class="tl-dot" aria-hidden="true"></span><h3 class="tl-h">${esc(s.t)}</h3>${s.d ? `<p>${esc(s.d)}</p>` : ''}</li>`).join('')}</ol>`;
}

function ctaBand(ctx, line, opts = {}) {
  const wa = waLink(ctx);
  return `<section class="s-cta L-cta tone-${opts.tone || 'blue'}" aria-labelledby="cta-h">
  <div class="wrap">
    ${label(opts.kicker || 'Your move')}
    <h2 id="cta-h" class="mega">${esc(line)}</h2>
    ${opts.sub ? `<p class="lead">${esc(opts.sub)}</p>` : ''}${opts.art ? `<div class="cta-art float">${art(ctx, opts.art, { alt: '', sizes: '(min-width:960px) 30vw, 60vw' })}</div>` : ''}
    <div class="btns">${btn(ctx.url('enquire/'), opts.primary || 'Get a Free Sample', 'primary')}${btn(ctx.url('enquire/?type=brief'), opts.secondary || 'Discuss Your Requirements', 'ghost')}${wa ? btn(wa, 'WhatsApp us', 'ghost', ' target="_blank" rel="noopener"') : ''}</div>
    ${opts.note ? `<p class="cta-note mono">${esc(opts.note)}</p>` : ''}
  </div></section>`;
}

const waLink = (ctx) => {
  const w = ctx.site.whatsapp;
  return w && w.number ? `https://wa.me/${w.number}?text=${encodeURIComponent(w.message || '')}` : '';
};

const pageHero = (ctx, { kicker, title, sub, ctas = true, explore = 'Explore Our Work', exploreHref, reel = true, reelTitle, heroArt, extra = '' }) => `
<section class="s-hero s-hero-inner L-hero-split tone-paper" aria-labelledby="h1">
  <div class="wrap hero-split"><div>
    ${label(kicker)}
    <h1 id="h1" class="h1 split">${title}</h1>
    ${sub ? `<p class="lead reveal">${sub}</p>` : ''}
    ${ctas ? `<div class="btns reveal">${btn(ctx.url('enquire/'), 'Get a Free Sample')}${btn(exploreHref || ctx.url('work/'), explore, 'ghost')}</div>` : ''}${extra}
  </div>${heroArt ? `<div class="hero-art float">${art(ctx, heroArt, { eager: true, sizes: '(min-width:960px) 42vw, 90vw' })}</div>` : ''}</div>
</section>
${reel ? `<section class="s-reel L-bleed tone-image" aria-label="Showreel"><div class="wrap-wide">${showreel(ctx, reelTitle)}</div></section>` : ''}`;

// ---------- Original illustration set (assets/img/illustrations, see CREDITS.md) ----------
const MAN = require('../assets/img/illustrations/manifest.json');
const ART_ALT = {
  'chip-lens': 'Illustration: glossy blue and orange 3D camera',
  'chip-clapper': 'Illustration: glossy striped 3D clapperboard',
  'band-production': 'Illustration: a cascade of glowing film frames in orange and blue light',
  'svc-ai-ads': 'Illustration: a glossy blue play-button chip with neural filaments',
  'svc-microdrama': 'Illustration: an orange film reel unspooling into a spiral',
  'svc-whitelabel': 'Illustration: a stack of blank video frames with an unbranded tag',
  'svc-ugc': 'Illustration: a vertical phone frame with a glossy play button and hearts',
  'svc-podcast': 'Illustration: a studio microphone emitting a glossy waveform',
  'svc-influencer': 'Illustration: a cluster of glossy blue, orange and black chat bubbles',
  'infra-floor': 'Illustration: a stylised isometric production floor of glowing workstations (not a photo of the Blue Minch office)',
  academy: 'Illustration: a graduation cap resting on an editing timeline',
  timeline: 'Illustration: a glossy editing timeline with an orange playhead',
  careers: 'Illustration: an orange arrow climbing a staircase of blocks',
  contact: 'Illustration: a paper plane, envelope and speech bubble',
  '404': 'Illustration: a film strip snapped in two',
  origin: 'Illustration: two landmasses joined by a narrow glowing neck of land',
  faq: 'Illustration: a glossy blue question mark beside a speech bubble',
  'reel-bg': 'Illustration: an empty cinema screen lit by a projector beam',
  'stats-skyline': 'Illustration: a skyline of glowing progress bars',
  army: 'Illustration: a formation of glossy cubes led by one orange cube',
  residential: 'Illustration: a small blue house with a glowing monitor in the window'
};
// Responsive <img>. o: { sizes, cls, eager, alt (''=decorative), float }
function art(ctx, key, o = {}) {
  const m = MAN[key]; if (!m) throw new Error('Unknown art ' + key);
  const set = m.sizes.map((w) => `${ctx.asset(`img/illustrations/${key}-${w}.webp`)} ${w}w`).join(', ');
  const def = m.sizes.includes(960) ? 960 : m.sizes[m.sizes.length - 1];
  const alt = o.alt === '' ? '' : (o.alt || ART_ALT[key] || '');
  return `<img class="art ${o.cls || ''}" src="${ctx.asset(`img/illustrations/${key}-${def}.webp`)}" srcset="${set}" sizes="${o.sizes || '(min-width: 960px) 50vw, 100vw'}" width="${m.w}" height="${m.h}" alt="${esc(alt)}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

// Inline headline chip. With an art key it shows that illustration (decorative); otherwise a solid colour pill.
const chip = (kind = 'reel', o = {}) => {
  if (o.src) return `<span class="chip-in chip-media" aria-hidden="true"><video muted loop playsinline autoplay preload="none" src="${esc(o.src)}"></video></span>`;
  if (MAN[kind]) return `<span class="chip-in chip-img" aria-hidden="true"><img src="{{root}}assets/img/illustrations/${kind}-chip.webp" alt="" width="400" height="190"${o.eager ? '' : ' loading="lazy"'} decoding="async"></span>`;
  const inner = kind === 'reel' ? `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>` : (o.text ? `<span>${esc(o.text)}</span>` : '');
  return `<span class="chip-in chip-${kind}" aria-hidden="true">${inner}</span>`;
};

module.exports = { chip, art, ART_ALT, esc, slug, makeCtx, label, btn, videoTile, showreel, photo, clientWall, timeline, ctaBand, waLink, pageHero, playIcon };
