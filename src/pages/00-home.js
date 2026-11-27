// Homepage — PRD §9, sections S01–S14 with the PRD's exact headlines and copy.
const { esc, label, btn, videoTile, showreel, photo, clientWall, timeline, ctaBand, chip } = require('../lib');
const nav = require('../partials/nav');

module.exports = {
  path: '',
  title: 'Blue Minch® — High-volume, AI-enabled video production. Unbelievable TAT.',
  navTitle: 'Home',
  description: 'Blue Minch is a high-volume, AI-enabled video production company: AI video ads, AI MicroDrama, white-label production, UGC, podcast editing and influencer marketing, delivered at unbelievable turnaround times.',
  bodyClass: 'home',
  body(ctx) {
    const s = ctx.site;
    const clients = clientWall(ctx);
    const featured = s.videos.filter((v) => v.featured);
    const svcDesc = {
      'AI Video Ads': 'High-volume AI ad production for brands that never stop testing. Send the script. Start the clock.',
      'AI MicroDrama': 'Episodic AI fiction with consistent characters and worlds — entire series, not single scenes.',
      'White-Label Video Production': 'The invisible production force behind your agency. You win the client. We handle the rest.',
      'UGC Content': 'Real humans and virtual humans. Content made for the feed, not the billboard.',
      'Podcast Editing': 'From raw conversations to polished episodes and short-form cuts.',
      'Influencer Marketing': 'Smaller followings. Meaningful connections.'
    };
    const chipKind = ['reel', 'pop', 'blue', 'photo', 'blue', 'photo'];
    return `
<!-- S01 Hero -->
<section class="s-hero" aria-labelledby="h1">
  <div class="wrap">
    <div class="hero-top mono reveal"><span>Blue Minch® / Video production</span><span>Est. ${esc(s.brand.founded)}</span><span class="hide-sm">${esc(s.brand.origin)}</span></div>
    <h1 id="h1" class="display split">We make ${chip('reel')} videos.<br>A lot ${chip('pop')} of them.</h1>
    <div class="hero-foot">
      <p class="lead reveal">“We’re a high-volume, AI-enabled video production company built for brands that need ridiculous production bandwidth, fast turnaround and precise execution.”</p>
      <div class="btns reveal">${btn(ctx.url('enquire/'), 'Get a Free Sample')}${btn(ctx.url('work/'), 'Watch Our Work', 'ghost')}</div>
    </div>
  </div>
</section>
<section class="s-reel" aria-label="Showreel">
  <div class="wrap-wide">${showreel(ctx, 'Blue Minch showreel')}</div>
</section>

<!-- S02 Client logos -->
<section class="s-clients" aria-labelledby="clients-h">
  <div class="wrap split-head">
    <div>${label('01 — Clients')}<h2 id="clients-h" class="h2 reveal">Good company to be in.</h2></div>
    <p class="reveal">“We work with ambitious brands that don’t have the luxury of waiting. Brands that need content at scale, fast execution and production partners who can keep up.”</p>
  </div>
  <div class="logo-band" aria-label="Clients: ${esc(clients.list.map((c) => c.name).join(', '))}">${clients.html}</div>
  <div class="wrap"><p class="note mono">${esc(s.clientsNote)}</p></div>
</section>

<!-- S03 Production numbers -->
<section class="s-numbers" aria-labelledby="num-h">
  <div class="wrap">
    ${label('02 — Capacity')}
    <h2 id="num-h" class="h2 reveal">The numbers go hard.</h2>
    <div class="numbers">
      ${['professionals', 'workstations', 'space', 'aiMinutes', 'dramaHours', 'aiScale'].map((id) => ctx.stat(id, 'num-row reveal')).join('')}
    </div>
  </div>
</section>

<!-- S04 Product overview -->
<section class="s-firepower" aria-labelledby="fp-h">
  <div class="wrap">
    <div class="split-head">${label('03 — Solutions')}<h2 id="fp-h" class="h2 reveal">Pick your ${chip('blue')} firepower.</h2></div>
    <ol class="svc-list">
      ${nav.solutions.map((n, i) => `<li class="svc ${n.flagship ? 'svc-flag' : i === 5 ? 'svc-minor' : ''} reveal">
        <a href="${ctx.url(n.path)}">
          <span class="svc-n mono">0${i + 1}</span>
          <span class="svc-name">${esc(n.name)}</span>
          <span class="svc-prev">${chip(chipKind[i])}<span class="mono">${s.videos.some((v) => v.src) ? 'Preview' : 'Preview pending'}</span></span>
          <span class="svc-d">${esc(svcDesc[n.name])}</span>
          <span class="svc-go mono">View service →</span>
        </a></li>`).join('')}
    </ol>
  </div>
</section>

<!-- S05 Portfolio preview -->
<section class="s-play" aria-labelledby="play-h">
  <div class="wrap">
    <div class="split-head">${label('04 — The work')}<h2 id="play-h" class="h2 reveal">Less talk. More play.</h2></div>
    <div class="filters" role="group" aria-label="Filter work" data-filters="#home-grid">
      <button type="button" aria-pressed="true" data-filter="all">All</button>${s.videoCategories.map((c) => `<button type="button" aria-pressed="false" data-filter="${esc(c)}">${esc(c)}</button>`).join('')}
    </div>
    <div class="vgrid" id="home-grid">${featured.map((v) => videoTile(ctx, v)).join('')}<p class="empty mono" hidden>Nothing in this category yet.</p></div>
    <p class="more">${btn(ctx.url('work/'), 'See the full portfolio', 'ghost')}</p>
  </div>
</section>

<!-- S06 Production advantage -->
<section class="s-adv" aria-labelledby="adv-h">
  <div class="wrap adv-grid">
    <div class="adv-head">${label('05 — Why us')}<h2 id="adv-h" class="h2 reveal">Your deadline is our <span class="nw">warm-up.</span></h2>
      <p class="reveal">Speed isn’t a slogan here. It comes from how we’re built: ${ctx.fig('professionals')} full-time professionals on ${ctx.fig('workstations')} in-house workstations, a residential editor ecosystem, our own academy feeding new talent, and AI-enabled workflows checked by people.</p></div>
    <ul class="adv-list">
      ${[['Ridiculous bandwidth', 'Capacity most teams can’t build internally.'], ['Unbelievable TAT', 'Turnaround built into the operating structure, not promised in a pitch.'], ['Surgical precision', 'Every deliverable checked against the agreed requirements.'], ['In-house production control', 'Our floor, our people, our process.'], ['Scale without growing pains', `Workforce expansion in ${ctx.fig('expansion')}.`], ['AI-powered, human-perfected', 'AI speeds it up. People make it right.']]
        .map(([t, d], i) => `<li class="reveal"><span class="mono">0${i + 1}</span><h3>${esc(t)}</h3><p>${d}</p></li>`).join('')}
    </ul>
  </div>
</section>

<!-- S07 Meet the Army -->
<section class="s-army" aria-labelledby="army-h">
  <div class="wrap split-head">
    <div>${label('06 — The team')}<h2 id="army-h" class="h2 reveal">Meet the army.</h2></div>
    <p class="lead reveal">“150+ creative minds. One mission. Relentless execution.”</p>
  </div>
  <div class="army-strip">${['team', 'floor', 'editors', 'managers', 'workstations', 'collab'].map((k, i) => photo(ctx, k, 'army-' + i)).join('')}</div>
  <div class="wrap"><p class="note mono">Real Blue Minch photography only — images pending from client. No stock or generated people are used.</p></div>
</section>

<!-- S08 Academy -->
<section class="s-academy" aria-labelledby="ac-h">
  <div class="wrap ac-grid">
    <div>${label('07 — Academy')}<h2 id="ac-h" class="h2 reveal">While others hire, ${chip('pop')} we build.</h2></div>
    <div class="ac-body reveal">
      <p class="lead">“Blue Minch Academy trains aspiring video editors through free practical training, creating a continuous talent pipeline for the production industry.”</p>
      <div class="facts">
        <div class="stat"><span class="fig"><span class="fig-v">Free</span></span><span class="stat-l">practical education</span></div>
        ${ctx.stat('studentsTrained')}${ctx.stat('batchSize')}
      </div>
      <ul class="ticks"><li>Hands-on, practical video editing</li><li>Production-oriented training</li><li>A continuous talent pipeline for the industry</li></ul>
      ${btn(ctx.url('academy/'), 'Explore the Academy', 'ghost')}
    </div>
  </div>
</section>

<!-- S09 Residential ecosystem -->
<section class="s-resi" aria-labelledby="resi-h">
  <div class="wrap">
    ${label('08 — Residential ecosystem')}
    <h2 id="resi-h" class="h2 reveal">Talent lives here. Literally.</h2>
    <p class="lead reveal">“Our residential editor ecosystem helps us build, onboard and coordinate production talent at scale.”</p>
    <ul class="icons">
      ${[['home', 'Accommodation for our editing workforce'], ['build', 'Build talent'], ['onboard', 'Onboard faster'], ['coord', 'Coordinate at scale']].map(([k, t]) => `<li class="reveal">${ICONS[k]}<span>${t}</span></li>`).join('')}
    </ul>
  </div>
</section>

<!-- S10 Production workflow -->
<section class="s-flow" aria-labelledby="flow-h">
  <div class="wrap">
    ${label('09 — Workflow')}
    <h2 id="flow-h" class="h2 reveal">Brief. Build. Ship. Repeat.</h2>
    ${timeline([{ t: 'Drop the brief', d: 'Scripts, storyboards, references, requirements.' }, { t: 'Test the waters', d: 'Start with a free sample.' }, { t: 'Unleash the army', d: 'We put the right team on your volume.' }, { t: 'Ship, scale, repeat', d: 'Deliver, test, go again.' }])}
  </div>
</section>

<!-- S11 Languages -->
<section class="s-lang" aria-labelledby="lang-h">
  <div class="wrap">
    ${label('10 — Languages')}
    <h2 id="lang-h" class="h2 reveal">We speak content. In ten languages.</h2>
    <ul class="langs">${s.languages.map((l, i) => `<li class="reveal${i % 3 === 1 ? ' alt' : ''}"><span class="ln">${esc(l.name)}</span>${l.native !== l.name ? `<span class="lnat" lang="${LANGCODE[l.name]}">${esc(l.native)}</span>` : ''}</li>`).join('')}</ul>
    <p class="note mono">Content is produced in the language selected by the client, subject to the specific production requirements and availability of appropriate talent.</p>
  </div>
</section>

<!-- S12 Company origin -->
<section class="s-origin" aria-labelledby="or-h">
  <div class="wrap or-grid">
    <svg class="corridor" viewBox="0 0 300 300" aria-hidden="true"><path d="M20 70 C 90 60, 120 110, 140 150 S 150 190, 175 205 S 250 230, 285 215" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 120 C 80 110, 115 140, 132 165 S 150 215, 178 228 S 250 260, 285 262" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="152" cy="188" r="6" fill="var(--pop)"/></svg>
    <div>${label('11 — Origin')}
      <h2 id="or-h" class="h2 reveal">From the Chicken’s Neck of India.</h2>
      <p class="lead reveal">“Founded in ${esc(s.brand.founded)}. Geography should never define ambition.”</p>
      <p class="reveal">Not Mumbai. Not Bangalore. Not Delhi. We built a high-volume production company from one of India’s most unconventional addresses — and we’re proud of it.</p>
      ${btn(ctx.url('about/'), 'Our story', 'ghost')}</div>
  </div>
</section>

<!-- S13 FAQs -->
${ctx.faq([
  { q: 'What can Blue Minch produce?', a: 'AI video ads, AI MicroDrama, white-label video production, UGC content, podcast editing and influencer marketing — executed in-house by a team of ' + ctx.figText('professionals') + ' full-time professionals.' },
  { q: 'How fast is your turnaround?', a: `Standard AI ads are built for ${ctx.fig('adTat')} delivery, UGC typically takes ${ctx.fig('ugcTat')}, and a standard MicroDrama turnaround is ${ctx.fig('dramaTat')}. Complex briefs, client approvals and creator availability affect timelines, so every schedule is agreed before production starts.` },
  { q: 'Can I get a free sample?', a: `Yes. <a href="${ctx.url('enquire/')}">Request a free sample</a> with your brief and we’ll agree what the sample covers.` },
  { q: 'How do you use AI in production?', a: 'Our workflows are AI-powered and human-perfected: AI reduces production time, and our team checks every deliverable against the agreed requirements.' },
  { q: 'Do you offer white-label production for agencies?', a: `Yes. We work as the production team behind agencies — you keep the client and the spotlight. <a href="${ctx.url('solutions/white-label-video-production/')}">See white-label production</a>.` },
  { q: 'How much volume can you handle?', a: `High volume is what we’re built for: ${ctx.figText('professionals')} professionals, ${ctx.figText('workstations')} workstations, and the ability to expand the workforce in ${ctx.figText('expansion')}.` },
  { q: 'Which languages do you produce in?', a: s.languages.map((l) => l.name).join(', ') + ' — subject to the specific production requirements and availability of appropriate talent.' },
  { q: 'How does pricing work?', a: 'Pricing depends on formats, volume and timelines, so we quote per brief. Share your requirements and we’ll come back with a proposal.' }
])}

<!-- S14 Final CTA -->
${ctaBand(ctx, s.closingLine.text, { kicker: 'Your move', sub: 'Give us a brief. Experience our execution.', note: 'Closing line ' + s.closingLine.status + '.' })}
`;
  }
};

const ICONS = {
  home: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 22 24 8l18 14v18H30V28H18v12H6z" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  build: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40h32M14 40V24h20v16M18 24V14h12v10" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  onboard: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="20" cy="16" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 40c0-8 6-13 14-13s14 5 14 13M34 18h10M39 13v10" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  coord: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="36" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="24" cy="36" r="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 15l6 16M32 15l-6 16M17 12h14" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
};
const LANGCODE = { Tamil: 'ta', Telugu: 'te', Kannada: 'kn', Malayalam: 'ml', Hindi: 'hi', Bengali: 'bn', Punjabi: 'pa', Marwari: 'mwr', Nepali: 'ne', English: 'en' };
module.exports.ICONS = ICONS;
