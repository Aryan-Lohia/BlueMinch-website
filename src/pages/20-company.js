// Our Work, About, Infrastructure, Academy, Careers — spec missing from the truncated PRD; built from PRD positioning,
// §5 figure mappings and the client's previous site (inferred spec, needs PRD confirmation).
const { esc, label, btn, videoTile, photo, pic, photoStrip, bleedVideo, phoneRow, timeline, ctaBand, pageHero, chip, heroVideo, slideshow, ACADEMY_SLIDES } = require('../lib');
const rotate = (list, first) => { const i = Math.max(0, list.indexOf(first)); return list.slice(i).concat(list.slice(0, i)); };
const forms = require('../partials/forms');
const { ICONS } = require('./00-home');


// Shared section builders (layout + tone are set per call so each page can alternate).
const academySplit = (ctx, k, h, p, tone, rev = false, ph = 'academy-door') => `<section class="s-academy L-split tone-${tone}"><div class="wrap split-5050${rev ? ' rev' : ''}">
  <div class="split-media split-photo">${slideshow(ctx, rotate(ACADEMY_SLIDES, ph), { aria: 'Photos from Blue Minch Academy' })}</div>
  <div class="ac-body">${label(k)}<h2 class="h2 reveal">${h}</h2><p class="lead">${p}</p>${btn(ctx.url('academy/'), 'Blue Minch Academy', tone === 'paper' || tone === 'white' ? 'ghost' : 'dark')}</div></div></section>`;
const collage = (ctx, k, h, q, keys, tone, wide = false) => `<section class="s-army L-collage tone-${tone}"><div class="wrap collage-grid">
  <div class="collage-text">${label(k)}<h2 class="h2 reveal">${h}</h2><p class="quote-serif reveal">${q}</p></div>
  <div class="collage${wide ? ' wide' : ''}">${photo(ctx, keys[0], 'cl cl-a')}${photo(ctx, keys[1], 'cl cl-b')}${photo(ctx, keys[2], 'cl cl-c')}</div></div></section>`;

const work = {
  path: 'work/', title: 'Our Work — Less talk. More play.', navTitle: 'Our Work', spec: 'inferred',
  description: 'Watch work from Blue Minch, a Siliguri video marketing agency: AI ads, AI MicroDrama and UGC. Filter by category and play every piece full screen.',
  body(ctx) {
    const s = ctx.site;
    return `<section class="s-hero s-hero-inner L-hero tone-paper" aria-labelledby="h1"><div class="wrap">${label('Our work')}
<h1 id="h1" class="display split">Less talk. ${chip('bullet-review', { eager: true })} More play.</h1>
<p class="lead reveal">No lengthy presentations. Just the work.</p></div></section>
${bleedVideo(ctx, { src: s.showreel.src, srcSm: s.showreel.srcSm, poster: s.showreel.poster, cls: 'band-short', kicker: 'Showreel', line: 'Ads. AI. UGC.<br>MicroDrama.', aria: 'Showreel', play: s.showreel, cta: 'Play the reel' })}
<section class="s-play s-work L-grid tone-white" aria-label="Portfolio"><div class="wrap">
  <div class="filters" role="group" aria-label="Filter by category" data-filters="#work-grid" data-url>
    <button type="button" aria-pressed="true" data-filter="all">All <span class="mono">${s.videos.length}</span></button>${s.videoCategories.map((c) => `<button type="button" aria-pressed="false" data-filter="${esc(c)}">${esc(c)} <span class="mono">${s.videos.filter((v) => v.category === c).length}</span></button>`).join('')}
  </div>
  <div class="filters filters-sub" role="group" aria-label="Filter AI ads by type" data-filters="#work-grid" data-key="sub" data-parent="AI Ads" hidden>
    <button type="button" aria-pressed="true" data-filter="all">All AI ads</button>${s.aiAdFilters.map((f) => `<button type="button" aria-pressed="false" data-filter="${esc(f)}">${esc(f)}</button>`).join('')}
  </div>
  <div class="vgrid vgrid-work" id="work-grid">${s.videos.map((v, i) => videoTile(ctx, v, 'mz-' + (i % 7))).join('')}<p class="empty mono" hidden>Nothing in this category yet.</p></div>
</div></section>
${ctaBand(ctx, 'Like what you see? Give us a brief.', { tone: 'pop' })}`;
  }
};

const about = {
  path: 'about/', title: 'About Blue Minch — A Siliguri Video Marketing Agency', navTitle: 'About Us', spec: 'inferred',
  description: 'Founded in 2020 in Siliguri, Blue Minch grew from an unconventional origin into a 150+ member, AI-enabled video marketing and production agency.',
  jsonld: (ctx, { abs, org }) => [{ '@context': 'https://schema.org', '@type': 'AboutPage', '@id': abs('about/') + '#page', url: abs('about/'), name: 'About Blue Minch', inLanguage: 'en-IN', about: { '@id': org['@id'] }, isPartOf: { '@id': abs('#website') } }],
  body(ctx) {
    const s = ctx.site;
    return `${pageHero(ctx, { kicker: 'About us', title: `Unconventional origins. ${chip('team-office', { eager: true })} Unlimited ambition.`, sub: `Not Mumbai. Not Bangalore. Not Delhi. Born in ${esc(s.brand.founded)} in ${esc(s.location.city)}, the Chicken’s Neck of India. Geography should never define ambition.`, ctas: false, reel: false, heroPhoto: 'team-lawn', heroWide: true })}
<section class="s-statement L-manifesto tone-ink"><div class="wrap">
  <ul class="credo">${['Speed is our obsession.', 'Scale is our strength.', 'Execution is our <em class="serif">identity.</em>'].map((t) => `<li class="statement reveal">${t}</li>`).join('')}</ul>
</div></section>
<section class="s-intro L-split tone-white"><div class="wrap split-5050">
  <div>${label('01 — What we are')}<h2 class="h2 reveal">An agency that actually makes the work.</h2>
  <p class="lead reveal">Blue Minch is an AI-enabled, high-volume video marketing and production agency based in ${esc(s.location.city)}, ${esc(s.location.region)}, built for unbelievable turnaround times and precise execution at scale. Clients send scripts, storyboards and references — we turn them into finished deliverables, quickly and consistently.</p>
  <p class="reveal">${btn(ctx.url('video-marketing-agency-siliguri/'), `Our ${esc(s.location.city)} agency`, 'ghost')}</p></div>
  <div class="split-media">${heroVideo(ctx, 'speakx-news')}</div></div></section>
<section class="s-numbers L-numerals tone-blue"><div class="wrap">${label('02 — Built for scale')}<h2 class="h2 reveal">Ambition needs infrastructure.</h2>
  <div class="numbers numbers-row">${['founded', 'professionals', 'workstations', 'space'].map((id) => ctx.stat(id, 'num-row reveal')).join('')}</div>
  <p>${btn(ctx.url('infrastructure/'), 'See the infrastructure', 'dark')}</p></div></section>
${collage(ctx, '03 — The people', 'The army behind the art.', '“150+ creative minds. One mission. <em class="serif">Relentless execution.”</em>', ['team-night', 'team-cabins', 'team-office'], 'paper', true)}
${academySplit(ctx, '04 — Talent', 'We don’t just hire talent. We build it.', 'Blue Minch Academy trains aspiring video editors through free practical training.', 'pop', true, 'academy-door')}
${ctaBand(ctx, 'Let’s build something ridiculous.', { tone: 'ink' })}`;
  }
};

const infrastructure = {
  path: 'infrastructure/', title: 'Infrastructure — A production engine, not an office', navTitle: 'Infrastructure', spec: 'inferred',
  description: 'Verify the scale behind Blue Minch: 150+ full-time professionals, 100+ workstations, 6,000 sq. ft. of production space and an academy talent pipeline.',
  body(ctx) {
    return `<section class="s-hero s-hero-inner L-hero tone-paper" aria-labelledby="h1"><div class="wrap">${label('Infrastructure')}
<h1 id="h1" class="display split">This isn’t an office. ${chip('academy-pair', { eager: true })} It’s a production engine.</h1>
<p class="lead reveal">Built for volume. Engineered for speed. Here’s what’s behind the turnaround.</p></div></section>
${bleedVideo(ctx, { src: ctx.site.showreel.src, srcSm: ctx.site.showreel.srcSm, poster: ctx.site.showreel.poster, cls: 'band-short', line: `${ctx.figText('workstations')} workstations.<br>One floor.`, aria: 'Showreel', play: ctx.site.showreel, cta: 'Play the reel' })}
<section class="s-numbers L-specs tone-white"><div class="wrap">${label('01 — The spec sheet')}<h2 class="h2 reveal">The numbers go hard.</h2>
  <div class="numbers spec-list">${['professionals', 'workstations', 'space', 'residential', 'aiMinutes', 'aiScale', 'expansion'].map((id) => ctx.stat(id, 'num-row reveal')).join('')}</div></div></section>
<section class="s-army L-strip tone-paper"><div class="wrap strip-head"><div>${label('02 — Inside')}<h2 class="h2 reveal">Where editors are made.</h2></div><p class="lead reveal">In-house production control: our workstations, our people, our process — photographed at Blue Minch Academy.</p></div>
  ${photoStrip(ctx, ['academy-room', 'academy-editor', 'academy-pair', 'academy-row', 'academy-laptop', 'academy-door'], { aria: 'Photos from Blue Minch Academy, scrolls sideways' })}</section>
<section class="s-adv L-sticky tone-blue"><div class="wrap sticky-grid"><div class="sticky-col">${label('03 — How it works')}<h2 class="h2 reveal">AI-powered. Human-perfected.</h2></div>
  <ul class="sticky-list">
    <li class="reveal"><span class="mono">01</span><h3>AI-enabled workflows</h3><p>AI reduces production time across formats.</p></li>
    <li class="reveal"><span class="mono">02</span><h3>Human quality control</h3><p>Every deliverable checked against agreed requirements.</p></li>
    <li class="reveal"><span class="mono">03</span><h3>Built to grow before you ask</h3><p>Scalable AI capacity of ${ctx.fig('aiScale')} and workforce expansion in ${ctx.fig('expansion')}.</p></li>
  </ul></div></section>
<section class="s-resi L-split tone-white"><div class="wrap split-5050 rev">
  <div class="split-media split-photo">${pic(ctx, 'academy-laptop', { sizes: '(min-width:960px) 45vw, 100vw' })}</div>
  <div>${label('04 — Residential ecosystem')}<h2 class="h2 reveal">Talent lives here. Literally.</h2>
  <p class="lead reveal">Our residential editor ecosystem — ${ctx.fig('residential')} residential editors — helps us build, onboard and coordinate production talent at scale.</p>
  <ul class="icons">${[['home', 'Accommodation for editors'], ['build', 'Build talent'], ['onboard', 'Onboard faster'], ['coord', 'Coordinate at scale']].map(([k, t]) => `<li class="reveal">${ICONS[k]}<span>${t}</span></li>`).join('')}</ul></div></div></section>
<section class="s-academy L-statement tone-pop"><div class="wrap">${label('05 — Pipeline')}<h2 class="statement reveal">Our next army is <em class="serif">already in training.</em></h2>
  <p class="lead reveal">Blue Minch Academy builds a continuous talent pipeline — ${ctx.fig('studentsTrained')} students trained so far.</p>${btn(ctx.url('academy/'), 'Blue Minch Academy', 'dark')}</div></section>
${ctaBand(ctx, 'Come see what scale looks like.', { tone: 'ink' })}`;
  }
};

const academy = {
  path: 'academy/', title: 'Blue Minch Academy — Free video editing training', navTitle: 'Blue Minch Academy', spec: 'inferred',
  description: 'Blue Minch Academy trains aspiring video editors through free, practical training — a continuous talent pipeline for the production industry. Apply now.',
  body(ctx) {
    return `${pageHero(ctx, { kicker: 'Blue Minch Academy', title: `Don’t just learn. ${chip('academy-editor', { eager: true })} Become production-ready.`, sub: 'Blue Minch Academy trains aspiring video editors through free practical training, creating a continuous talent pipeline for the production industry.', ctas: false, reel: false, heroPhoto: 'academy-door', extra: `<div class="btns reveal">${btn('#apply', 'Apply now')}</div>` })}
<section class="s-numbers L-numerals tone-pop"><div class="wrap">${label('01 — At a glance')}<h2 class="h2 reveal">Zero fees. Serious commitment.</h2>
  <div class="numbers numbers-row"><div class="stat num-row reveal"><span class="fig"><span class="fig-v">Free</span></span><span class="stat-l">practical training</span></div>${ctx.stat('studentsTrained', 'num-row reveal')}${ctx.stat('batchSize', 'num-row reveal')}</div></div></section>
<section class="s-caps L-sticky tone-white"><div class="wrap sticky-grid"><div class="sticky-col">${label('02 — Training')}<h2 class="h2 reveal">Learn by doing.</h2><p class="reveal">Practical, production-oriented training — built around how a real production floor works.</p></div>
  <ol class="caps sticky-list"><li class="reveal"><span class="mono">01</span><h3>Practical video editing</h3></li><li class="reveal"><span class="mono">02</span><h3>Production-oriented assignments</h3></li><li class="reveal"><span class="mono">03</span><h3>Working to briefs and deadlines</h3></li><li class="reveal"><span class="mono">04</span><h3>A path toward the production industry</h3></li></ol></div></section>
<section class="s-bts L-strip tone-paper" aria-labelledby="bts-h"><div class="wrap strip-head"><div>${label('03 — Inside the Academy')}<h2 id="bts-h" class="h2 reveal">Real desks. <em class="serif">Real timelines.</em></h2></div><p class="lead reveal">A look inside Blue Minch Academy.</p></div>
  ${photoStrip(ctx, ['academy-room', 'academy-pair', 'academy-row', 'academy-laptop'], { aria: 'Photos from Blue Minch Academy, scrolls sideways' })}</section>
<section class="s-intro L-split tone-ink"><div class="wrap split-5050">
  <div class="split-media split-photo">${pic(ctx, 'academy-editor', { sizes: '(min-width:960px) 45vw, 100vw' })}</div>
  <div>${label('04 — Programme details')}<h2 class="h2 reveal">The details.</h2>
  <dl class="specs reveal"><dt class="mono">Fees</dt><dd>Free</dd><dt class="mono">Training</dt><dd>Practical and production-oriented</dd><dt class="mono">Selection</dt><dd>Applications are reviewed before a place is offered</dd></dl></div></div></section>
<section class="s-form L-form tone-paper" id="apply" aria-labelledby="apply-h"><div class="wrap form-grid"><div>${label('05 — Apply')}<h2 id="apply-h" class="h2 reveal">Your creative career starts here.</h2><p class="reveal">Applications are subject to selection.</p></div>${forms.academy()}</div></section>
${ctx.faq([{ q: 'Is the academy free?', a: 'Yes. Blue Minch Academy offers free practical training.' }, { q: 'What will I learn?', a: 'Practical video editing for real production work.' }, { q: 'How do I apply?', a: 'Use the application form on this page. Applications are subject to selection.' }], undefined, undefined, { tone: 'white' })}`;
  }
};

const careers = {
  path: 'careers/', title: 'Careers — Join the Blue Minch army', navTitle: 'Careers', spec: 'inferred',
  description: 'Careers at Blue Minch: video editing, AI video production, motion graphics, production management and more. Join a 150+ member production army.',
  body(ctx) {
    const v = ctx.site.careers.vacancies;
    const areas = ['Video editing', 'AI video production', 'Motion graphics', 'Creative and scripting', 'Production management', 'Business development', 'Operations', 'Internships'];
    return `${pageHero(ctx, { kicker: 'Careers', title: `Good at what you do? ${chip('academy-laptop', { eager: true })} Let’s make you ridiculously good.`, sub: 'Join the Blue Minch army. A place for ambition, creativity and execution.', ctas: false, reel: false, heroPhoto: 'academy-pair', extra: `<div class="btns reveal">${btn('#apply', 'Apply now')}</div>` })}
<section class="s-caps L-tiles tone-ink"><div class="wrap">${label('01 — Teams')}<h2 class="h2 reveal">Pick your battlefield.</h2>
  <ol class="tiles">${areas.map((a, i) => `<li class="tile tile-${i % 4} reveal"><span class="mono">${String(i + 1).padStart(2, '0')}</span><h3>${a}</h3></li>`).join('')}</ol></div></section>
<section class="s-intro L-statement tone-white"><div class="wrap">${label('02 — Open roles')}<h2 class="statement reveal">Open roles.</h2>
  ${v.length ? `<ul class="roles">${v.map((r) => `<li><b>${esc(r.title)}</b> <span class="mono">${esc(r.location || '')}</span></li>`).join('')}</ul>` : `<p class="lead reveal">No vacancies are listed right now. Send us your portfolio anyway — <em class="serif">we’re always building the army.</em></p>`}</div></section>
${collage(ctx, '03 — Culture', 'Find your people.', 'Serious about work. <em class="serif">Obsessed with growth.</em>', ['academy-row', 'academy-editor', 'academy-door'], 'paper')}
${academySplit(ctx, '04 — New to editing?', 'Starting from scratch? Start here.', 'Blue Minch Academy offers free practical video editing training.', 'blue', false, 'academy-room')}
<section class="s-form L-form tone-white" id="apply" aria-labelledby="apply-h"><div class="wrap form-grid"><div>${label('05 — Apply')}<h2 id="apply-h" class="h2 reveal">Show us what you’ve got.</h2></div>${forms.careers()}</div></section>`;
  }
};

module.exports = [work, about, infrastructure, academy, careers];
