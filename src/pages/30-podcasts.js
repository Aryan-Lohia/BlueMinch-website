// Podcasts — conversations Blue Minch hosts itself (distinct from the "Podcast Editing" service, which is edit work for other creators).
// Episodes are the videos in content/site.json carrying a numeric `pod` key, shown in that order.
const { esc, label, videoTile, ctaBand, pageHero, chip, btn } = require('../lib');

module.exports = {
  path: 'podcasts/', title: 'Podcasts — Conversations from the Blue Minch team', navTitle: 'Podcasts', spec: 'inferred',
  description: 'Blue Minch Podcasts: long-form conversations where our team sits down with founders, creators and experts. Watch highlights from every episode.',
  body(ctx) {
    const s = ctx.site;
    const eps = s.videos.filter((v) => v.pod).sort((a, b) => a.pod - b.pod);
    return `${pageHero(ctx, {
      kicker: 'Podcasts',
      title: `Real talk. ${chip('speakx-news', { eager: true })} Real people.`,
      sub: 'Conversations hosted by the Blue Minch team: we sit down with founders, creators and experts and let the conversation run.',
      heroVideoId: 'podcast-jishan', reel: false, explore: 'Watch the episodes', exploreHref: '#episodes'
    })}
<section id="episodes" class="s-play s-pods L-grid tone-white" aria-labelledby="eps-h">
  <div class="wrap">
    ${label('01 — Episodes')}<h2 id="eps-h" class="h2 reveal">Pull up a chair.</h2>
    <p class="lead reveal pod-note">Each clip is a highlight cut from a full-length episode. Tap any episode to play it with sound.</p>
    <div class="vgrid vgrid-pod" id="pod-grid">${eps.map((v) => videoTile(ctx, v)).join('')}</div>
  </div>
</section>
<section class="s-statement L-statement tone-ink"><div class="wrap">
  ${label('02 — Why we record')}
  <h2 class="h2 reveal">We edit other people’s podcasts. <em class="serif">We also make our own.</em></h2>
  <p class="lead reveal">The team that cuts, captions and ships podcasts for creators also hosts its own conversations, so every episode doubles as an example of our work.</p>
  <p class="reveal">${btn(ctx.url('solutions/podcast-editing/'), 'Podcast editing for your show', 'ghost')}</p>
</div></section>
${ctx.faq([
  { q: 'What are Blue Minch Podcasts?', a: 'Long-form conversations where the Blue Minch team talks with founders, creators and experts. They are recorded, edited and published in-house.' },
  { q: 'Is this the same as your podcast editing service?', a: `No. This page is for podcasts we make ourselves. If you host a show and want it edited, see <a href="${ctx.url('solutions/podcast-editing/')}">Podcast Editing</a>: full episodes, multi-camera edits, audio clean-up and short-form clips.` },
  { q: 'Can I be a guest?', a: `Yes. Tell us about yourself through the <a href="${ctx.url('contact/')}">contact page</a> and we’ll get back to you.` }
], undefined, undefined, { tone: 'paper' })}
${ctaBand(ctx, 'Have a story worth recording?', { tone: 'blue', kicker: 'Your move', sub: 'Talk to us about being a guest, or about editing your own show.' })}`;
  }
};
