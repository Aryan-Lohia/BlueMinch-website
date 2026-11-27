// Shared Solutions page template. Section order: hero → portfolio → capabilities → proof → statement → process → FAQ → CTA.
const { esc, label, btn, videoTile, timeline, ctaBand, pageHero, chip } = require('../lib');

module.exports = function servicePage(d) {
  return {
    path: d.path, title: d.title, navTitle: d.name, description: d.description,
    crumbs: [{ name: 'Solutions', p: 'solutions/' }],
    spec: d.spec,
    jsonld: (ctx, { abs, org }) => [{
      '@context': 'https://schema.org', '@type': 'Service', name: d.name, serviceType: d.name,
      description: d.description, provider: { '@id': org['@id'] }, areaServed: 'IN', url: abs(d.path),
      availableLanguage: ctx.site.languages.map((l) => l.name)
    }],
    body(ctx) {
      const s = ctx.site;
      const vids = d.category ? s.videos.filter((v) => v.category === d.category) : [];
      const filters = d.subFilters ? s.aiAdFilters : null;
      return `
${pageHero(ctx, { kicker: 'Solutions / ' + d.name, title: d.hero, sub: d.sub, exploreHref: ctx.url('work/' + (d.category ? '?cat=' + encodeURIComponent(d.category) : '')), explore: d.explore || 'Explore Our Work', reelTitle: d.name + ' reel' })}
${d.category ? `
<section class="s-play" aria-labelledby="pf-h">
  <div class="wrap">
    <div class="split-head">${label('01 — Portfolio')}<h2 id="pf-h" class="h2 reveal">${d.portfolioH}</h2></div>
    ${filters ? `<div class="filters" role="group" aria-label="Filter ${esc(d.name)}" data-filters="#svc-grid" data-key="sub"><button type="button" aria-pressed="true" data-filter="all">All</button>${filters.map((f) => `<button type="button" aria-pressed="false" data-filter="${esc(f)}">${esc(f)}</button>`).join('')}</div>` : ''}
    <div class="vgrid" id="svc-grid">${vids.map((v) => videoTile(ctx, v)).join('')}<p class="empty mono" hidden>Nothing in this filter yet.</p></div>
    <p class="note mono">Video-first portfolio — files pending from client.</p>
  </div>
</section>` : ''}
${d.intro ? `<section class="s-intro"><div class="wrap split-head">${label(d.intro.k)}<div><h2 class="h2 reveal">${d.intro.h}</h2><p class="lead reveal">${d.intro.p}</p></div></div></section>` : ''}
${d.split ? `<section class="s-split"><div class="wrap split2">${d.split.map((c) => `<div class="reveal"><h3 class="h3">${esc(c.h)}</h3><ul class="ticks">${c.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div></section>` : ''}
<section class="s-caps" aria-labelledby="cap-h">
  <div class="wrap caps-grid">
    <div>${label('02 — Capabilities')}<h2 id="cap-h" class="h2 reveal">${d.capsH}</h2>${d.capsNote ? `<p class="reveal">${d.capsNote}</p>` : ''}</div>
    <ol class="caps">${d.caps.map((c, i) => `<li class="reveal"><span class="mono">${String(i + 1).padStart(2, '0')}</span>${esc(c)}</li>`).join('')}</ol>
  </div>
</section>
${d.stats && d.stats.some((id) => ctx.shown(id)) ? `<section class="s-proof" aria-label="${esc(d.name)} in numbers"><div class="wrap"><div class="numbers numbers-row">${d.stats.map((id) => ctx.stat(id, 'num-row reveal')).join('')}</div></div></section>` : ''}
<section class="s-statement"><div class="wrap"><p class="statement reveal">${d.statement}</p>${d.statementSub ? `<p class="lead reveal">${d.statementSub}</p>` : ''}</div></section>
<section class="s-flow" aria-labelledby="pr-h">
  <div class="wrap">${label('03 — Process')}<h2 id="pr-h" class="h2 reveal">${d.processH}</h2>${timeline(d.process)}</div>
</section>
${ctx.faq(d.faq(ctx))}
${ctaBand(ctx, d.cta, { kicker: d.ctaKicker || 'Your move', sub: 'Give us a brief. Experience our execution.', primary: d.ctaPrimary })}
`;
    }
  };
};
