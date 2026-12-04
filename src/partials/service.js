// Shared Solutions page template. Each section uses a different layout (L-*) and tone; adjacent sections never match.
// Order: hero split + art → showreel band → portfolio strip → intro asym → split columns → capabilities sticky list →
// proof numerals → manifesto statement → illustrated timeline → FAQ with side art → giant-type CTA.
// `d.alt` swaps the colour pair (caps/proof/CTA) so neighbouring service pages don't look identical either.
const { esc, label, btn, videoTile, timeline, ctaBand, pageHero, phoneRow, bleedVideo, processH2 } = require('../lib');

function ytSrc(id) {
  return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?rel=0';
}
function ytFrame(v, eager) {
  return `<div class="yt-frame"><iframe src="${ytSrc(v.id)}" title="${esc(v.title)}" loading="${eager ? 'eager' : 'lazy'}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
}
function ytCard(v) {
  return `<figure class="yt-card">${ytFrame(v)}<figcaption><span class="vt-cat mono">${esc(v.series || 'Podcasts')}</span><span class="vt-t">${esc(v.title)}</span></figcaption></figure>`;
}
function igSrc(code) {
  if (!/^[A-Za-z0-9_-]+$/.test(code)) throw new Error('Bad Instagram reel id');
  return 'https://www.instagram.com/reel/' + code + '/embed';
}
function igFrame(v, eager) {
  return `<div class="ig-frame"><iframe src="${igSrc(v.id)}" title="${esc(v.title)}" loading="${eager ? 'eager' : 'lazy'}" scrolling="no" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
}
function igCard(v) {
  return `<figure class="ig-card">${igFrame(v)}<figcaption><span class="vt-cat mono">${esc(v.series || 'Instagram')}</span><span class="vt-t">${esc(v.title)}</span></figcaption></figure>`;
}
const ART = {
  'solutions/ai-video-ads/': 'svc-ai-ads', 'solutions/ai-microdrama/': 'svc-microdrama', 'solutions/white-label-video-production/': 'svc-whitelabel',
  'solutions/ugc-content/': 'svc-ugc', 'solutions/podcast-editing/': 'svc-podcast', 'solutions/influencer-marketing/': 'svc-influencer'
};
const NUM = { 'svc-ai-ads': '01', 'svc-microdrama': '02', 'svc-whitelabel': '03', 'svc-ugc': '04', 'svc-podcast': '05', 'svc-influencer': '06' };

module.exports = function servicePage(d) {
  const key = ART[d.path];
  const T = d.alt ? { caps: 'blue', proof: 'ink', cta: 'pop' } : { caps: 'ink', proof: 'pop', cta: 'blue' };
  return {
    path: d.path, title: d.title, navTitle: d.name, description: d.description,
    crumbs: [{ name: 'Solutions', p: 'solutions/' }],
    spec: d.spec,
    jsonld: (ctx, { abs, org }) => [{
      '@context': 'https://schema.org', '@type': 'Service', name: d.name, serviceType: d.name,
      description: d.description, provider: { '@id': org['@id'] }, url: abs(d.path),
      areaServed: [{ '@type': 'City', name: ctx.site.location.city }, { '@type': 'AdministrativeArea', name: ctx.site.location.region }, { '@type': 'Country', name: ctx.site.location.countryName }],
      isPartOf: { '@id': abs('#website') },
      availableLanguage: ctx.site.languages.map((l) => l.name)
    }],
    body(ctx) {
      const s = ctx.site;
      // `d.only`: show just the videos carrying that numeric key in site.json (ordered by it); otherwise the whole category.
      const vids = d.only ? s.videos.filter((v) => v[d.only]).sort((a, b) => a[d.only] - b[d.only]) : d.category ? s.videos.filter((v) => v.category === d.category).concat(d.alsoSub ? s.videos.filter((v) => v.category !== d.category && d.alsoSub.includes(v.sub)) : []) : [];
      const filters = d.subFilters ? s.aiAdFilters : null;
      const hasStats = d.stats && d.stats.some((id) => ctx.shown(id));
      const yt = Array.isArray(d.youtube) ? d.youtube : null;
      const ig = Array.isArray(d.instagram) ? d.instagram : null;
      const embeds = yt || ig;
      const heroEmbed = yt ? ytFrame(yt[0], true) : ig ? igFrame(ig[0], true) : '';
      const embedGrid = yt ? `<div class="yt-grid">${yt.map((v) => ytCard(v)).join('')}</div>` : ig ? `<div class="ig-grid">${ig.map((v) => igCard(v)).join('')}</div>` : '';
      return `
${pageHero(ctx, { kicker: 'Solutions / ' + d.name, title: d.hero, sub: d.sub, heroVideoId: embeds ? undefined : d.heroVideoId, heroEmbed, exploreHref: ctx.url('work/' + (d.category ? '?cat=' + encodeURIComponent(d.category) : '')), explore: d.explore || 'Explore Our Work', reelTitle: 'Showreel', reel: embeds ? false : (d.phones ? 'phones' : true) })}
${d.phones && !embeds ? phoneRow(ctx, d.phones, { tone: !vids.length && T.caps === 'ink' ? 'blue' : 'ink', kicker: 'Now playing — ' + d.name, h: d.phonesH, aria: d.name + ' previews' }) : ''}
${embeds ? `
<section class="s-play L-embeds tone-white" aria-labelledby="pf-h">
  <div class="wrap strip-head">
    <div>${label('01 — Portfolio')}<h2 id="pf-h" class="h2 reveal">${d.portfolioH}</h2></div>
  </div>
  <div class="wrap">${embedGrid}</div>
</section>` : vids.length && d.portfolioStrip !== false ? `
<section class="s-play L-strip tone-white" aria-labelledby="pf-h">
  <div class="wrap strip-head">
    <div>${label('01 — Portfolio')}<h2 id="pf-h" class="h2 reveal">${d.portfolioH}</h2></div>
    ${filters ? `<div class="filters" role="group" aria-label="Filter ${esc(d.name)}" data-filters="#svc-grid" data-key="sub"><button type="button" aria-pressed="true" data-filter="all">All</button>${filters.map((f) => `<button type="button" aria-pressed="false" data-filter="${esc(f)}">${esc(f)}</button>`).join('')}</div>` : ''}
  </div>
  <div class="hstrip vgrid" id="svc-grid" tabindex="0" aria-label="${esc(d.name)} portfolio, scrolls sideways">${vids.map((v) => videoTile(ctx, v)).join('')}<p class="empty mono" hidden>Nothing in this filter yet.</p></div>
</section>` : ''}
${d.intro ? `<section class="s-intro L-asym tone-paper"><div class="wrap asym-grid"><div class="asym-big"><span class="asym-num" aria-hidden="true">${NUM[key]}</span></div><div>${label(d.intro.k)}<h2 class="h2 reveal">${d.intro.h}</h2><p class="lead reveal">${d.intro.p}</p></div></div></section>` : ''}
${d.bleed ? bleedVideo(ctx, d.bleed) : ''}
${d.split ? `<section class="s-split L-cols tone-paper"><div class="wrap split2">${d.split.map((c, i) => `<div class="col-card col-${i} reveal"><span class="mono col-k">${i ? 'B' : 'A'}</span><h3 class="h3">${esc(c.h)}</h3><ul class="ticks">${c.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul></div>`).join('')}</div></section>` : ''}
<section class="s-caps L-sticky tone-${T.caps}" aria-labelledby="cap-h">
  <div class="wrap sticky-grid">
    <div class="sticky-col">${label('02 — Capabilities')}<h2 id="cap-h" class="h2 reveal">${d.capsH}</h2>${d.capsNote ? `<p class="reveal">${d.capsNote}</p>` : ''}</div>
    <ol class="caps sticky-list">${d.caps.map((c, i) => `<li class="reveal"><span class="mono">${String(i + 1).padStart(2, '0')}</span><h3>${esc(c)}</h3></li>`).join('')}</ol>
  </div>
</section>
${hasStats ? (T.proof === 'ink'
  ? `<section class="s-proof L-statsimg tone-ink" aria-label="${esc(d.name)} in numbers"><div class="wrap"><div class="numbers numbers-huge">${d.stats.map((id) => ctx.stat(id, 'num-row reveal')).join('')}</div></div></section>`
  : `<section class="s-proof L-numerals tone-pop" aria-label="${esc(d.name)} in numbers"><div class="wrap"><div class="numbers numbers-row">${d.stats.map((id) => ctx.stat(id, 'num-row reveal')).join('')}</div></div></section>`) : ''}
<section class="s-statement L-quote tone-white"><div class="wrap quote-wrap"><p class="statement reveal">${d.statement}</p>${d.statementSub ? `<p class="lead reveal">${d.statementSub}</p>` : ''}</div></section>
<section class="s-flow L-timeline tone-paper" aria-labelledby="pr-h">
  <div class="wrap"><div class="split-head">${label('03 — Process')}<h2 id="pr-h" class="h2 reveal">${processH2(d.processH, d.processAccent)}</h2></div>${timeline(d.process)}</div>
</section>
${ctx.faq(d.faq(ctx), undefined, undefined, { tone: 'white' })}
${ctaBand(ctx, d.cta, { tone: T.cta, kicker: d.ctaKicker || 'Your move', sub: 'Give us a brief. Experience our execution.', primary: d.ctaPrimary })}
`;
    }
  };
};
