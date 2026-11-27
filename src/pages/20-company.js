// Our Work, About, Infrastructure, Academy, Careers — spec missing from the truncated PRD; built from PRD positioning,
// §5 figure mappings and the client's previous site (inferred spec, needs PRD confirmation).
const { esc, label, btn, videoTile, photo, timeline, ctaBand, pageHero, chip } = require('../lib');
const forms = require('../partials/forms');
const { ICONS } = require('./00-home');

const work = {
  path: 'work/', title: 'Our Work — Less talk. More play.', navTitle: 'Our Work', spec: 'inferred',
  description: 'Watch Blue Minch’s work: AI ads, AI MicroDrama, UGC, video editing and podcasts. Filter by category and play full screen.',
  body(ctx) {
    const s = ctx.site;
    return `<section class="s-hero s-hero-inner" aria-labelledby="h1"><div class="wrap">${label('Our work')}
<h1 id="h1" class="h1 split">Less talk. ${chip('reel')} More play.</h1>
<p class="lead reveal">No lengthy presentations. Just the work.</p></div></section>
<section class="s-play s-work" aria-label="Portfolio"><div class="wrap">
  <div class="filters" role="group" aria-label="Filter by category" data-filters="#work-grid" data-url>
    <button type="button" aria-pressed="true" data-filter="all">All <span class="mono">${s.videos.length}</span></button>${s.videoCategories.map((c) => `<button type="button" aria-pressed="false" data-filter="${esc(c)}">${esc(c)} <span class="mono">${s.videos.filter((v) => v.category === c).length}</span></button>`).join('')}
  </div>
  <div class="filters filters-sub" role="group" aria-label="Filter AI ads by type" data-filters="#work-grid" data-key="sub" data-parent="AI Ads" hidden>
    <button type="button" aria-pressed="true" data-filter="all">All AI ads</button>${s.aiAdFilters.map((f) => `<button type="button" aria-pressed="false" data-filter="${esc(f)}">${esc(f)}</button>`).join('')}
  </div>
  <div class="vgrid vgrid-work" id="work-grid">${s.videos.map((v) => videoTile(ctx, v)).join('')}<p class="empty mono" hidden>Nothing in this category yet.</p></div>
  <p class="note mono">Every tile marked “Video pending” is waiting for the client’s files. Videos are lazy-loaded and play full screen on click.</p>
</div></section>
${ctaBand(ctx, 'Like what you see? Give us a brief.')}`;
  }
};

const about = {
  path: 'about/', title: 'About Us — From the Chicken’s Neck of India', navTitle: 'About Us', spec: 'inferred',
  description: 'Founded in 2020, Blue Minch grew from an unconventional origin into a 150+ member, AI-enabled video production company. Speed is our obsession. Scale is our strength.',
  body(ctx) {
    const s = ctx.site;
    return `<section class="s-hero s-hero-inner" aria-labelledby="h1"><div class="wrap">${label('About us')}
<h1 id="h1" class="h1 split">Unconventional origins. ${chip('pop')} Unlimited ambition.</h1>
<p class="lead reveal">Not Mumbai. Not Bangalore. Not Delhi. Born in ${esc(s.brand.founded)} in the Chicken’s Neck of India. Geography should never define ambition.</p></div></section>
<section class="s-statement"><div class="wrap">
  <ul class="credo">${['Speed is our obsession.', 'Scale is our strength.', 'Execution is our identity.'].map((t) => `<li class="statement reveal">${t}</li>`).join('')}</ul>
</div></section>
<section class="s-intro"><div class="wrap split-head">${label('01 — What we are')}<div>
  <h2 class="h2 reveal">A production company. Not an agency.</h2>
  <p class="lead reveal">Blue Minch is an AI-enabled, high-volume video production company built for unbelievable turnaround times and precise execution at scale. Clients send scripts, storyboards and references — we turn them into finished deliverables, quickly and consistently.</p>
</div></div></section>
<section class="s-numbers"><div class="wrap">${label('02 — Built for scale')}<h2 class="h2 reveal">Ambition needs infrastructure.</h2>
  <div class="numbers">${['founded', 'professionals', 'workstations', 'space'].map((id) => ctx.stat(id, 'num-row reveal')).join('')}</div>
  <p>${btn(ctx.url('infrastructure/'), 'See the infrastructure', 'ghost')}</p></div></section>
<section class="s-army"><div class="wrap split-head"><div>${label('03 — The people')}<h2 class="h2 reveal">The army behind the art.</h2></div><p class="lead reveal">150+ creative minds. One mission. Relentless execution.</p></div>
  <div class="army-strip army-3">${['team', 'floor', 'collab'].map((k, i) => photo(ctx, k, 'army-' + i)).join('')}</div></section>
<section class="s-academy"><div class="wrap ac-grid"><div>${label('04 — Talent')}<h2 class="h2 reveal">We don’t just hire talent. We build it.</h2></div>
  <div class="ac-body reveal"><p class="lead">Blue Minch Academy trains aspiring video editors through free practical training.</p>${btn(ctx.url('academy/'), 'Blue Minch Academy', 'ghost')}</div></div></section>
${ctaBand(ctx, 'Let’s build something ridiculous.')}`;
  }
};

const infrastructure = {
  path: 'infrastructure/', title: 'Infrastructure — This isn’t an office. It’s a production engine.', navTitle: 'Infrastructure', spec: 'inferred',
  description: 'Verify the scale: 150+ full-time professionals, 100+ workstations, 6,000 sq. ft. of production space, a residential editor ecosystem and an academy talent pipeline.',
  body(ctx) {
    return `<section class="s-hero s-hero-inner" aria-labelledby="h1"><div class="wrap">${label('Infrastructure')}
<h1 id="h1" class="h1 split">This isn’t an office. ${chip('photo')} It’s a production engine.</h1>
<p class="lead reveal">Built for volume. Engineered for speed. Here’s what’s behind the turnaround.</p></div></section>
<section class="s-numbers"><div class="wrap">${label('01 — The spec sheet')}<h2 class="h2 reveal">The numbers go hard.</h2>
  <div class="numbers">${['professionals', 'workstations', 'space', 'residential', 'aiMinutes', 'aiScale', 'expansion'].map((id) => ctx.stat(id, 'num-row reveal')).join('')}</div></div></section>
<section class="s-army"><div class="wrap split-head"><div>${label('02 — The floor')}<h2 class="h2 reveal">Where briefs become deliverables.</h2></div><p class="lead reveal">In-house production control: our floor, our workstations, our people.</p></div>
  <div class="army-strip">${['floor', 'workstations', 'editors', 'managers', 'team', 'collab'].map((k, i) => photo(ctx, k, 'army-' + i)).join('')}</div></section>
<section class="s-adv"><div class="wrap adv-grid"><div class="adv-head">${label('03 — How it works')}<h2 class="h2 reveal">AI-powered. Human-perfected.</h2></div>
  <ul class="adv-list">
    <li class="reveal"><span class="mono">01</span><h3>AI-enabled workflows</h3><p>AI reduces production time across formats.</p></li>
    <li class="reveal"><span class="mono">02</span><h3>Human quality control</h3><p>Every deliverable checked against agreed requirements.</p></li>
    <li class="reveal"><span class="mono">03</span><h3>Built to grow before you ask</h3><p>Scalable AI capacity of ${ctx.fig('aiScale')} and workforce expansion in ${ctx.fig('expansion')}.</p></li>
  </ul></div></section>
<section class="s-resi"><div class="wrap">${label('04 — Residential ecosystem')}<h2 class="h2 reveal">Talent lives here. Literally.</h2>
  <p class="lead reveal">Our residential editor ecosystem — ${ctx.fig('residential')} residential editors — helps us build, onboard and coordinate production talent at scale.</p>
  <ul class="icons">${[['home', 'Accommodation for editors'], ['build', 'Build talent'], ['onboard', 'Onboard faster'], ['coord', 'Coordinate at scale']].map(([k, t]) => `<li class="reveal">${ICONS[k]}<span>${t}</span></li>`).join('')}</ul></div></section>
<section class="s-academy"><div class="wrap ac-grid"><div>${label('05 — Pipeline')}<h2 class="h2 reveal">Our next army is already in training.</h2></div>
  <div class="ac-body reveal"><p class="lead">Blue Minch Academy builds a continuous talent pipeline — ${ctx.fig('studentsTrained')} students trained so far.</p>${btn(ctx.url('academy/'), 'Blue Minch Academy', 'ghost')}</div></div></section>
${ctaBand(ctx, 'Come see what scale looks like.')}`;
  }
};

const academy = {
  path: 'academy/', title: 'Blue Minch Academy — Free practical video editing training', navTitle: 'Blue Minch Academy', spec: 'inferred',
  description: 'Blue Minch Academy trains aspiring video editors through free, practical training — a continuous talent pipeline for the production industry. Apply now.',
  body(ctx) {
    return `<section class="s-hero s-hero-inner" aria-labelledby="h1"><div class="wrap">${label('Blue Minch Academy')}
<h1 id="h1" class="h1 split">Don’t just learn. ${chip('pop')} Become production-ready.</h1>
<p class="lead reveal">Blue Minch Academy trains aspiring video editors through free practical training, creating a continuous talent pipeline for the production industry.</p>
<div class="btns reveal">${btn('#apply', 'Apply now')}</div></div></section>
<section class="s-numbers"><div class="wrap">${label('01 — At a glance')}<h2 class="h2 reveal">Zero fees. Serious commitment.</h2>
  <div class="numbers"><div class="stat num-row reveal"><span class="fig"><span class="fig-v">Free</span></span><span class="stat-l">practical training</span></div>${ctx.stat('studentsTrained', 'num-row reveal')}${ctx.stat('batchSize', 'num-row reveal')}</div></div></section>
<section class="s-caps"><div class="wrap caps-grid"><div>${label('02 — Training')}<h2 class="h2 reveal">Learn by doing.</h2><p class="reveal">Practical, production-oriented training — built around how a real production floor works.</p></div>
  <ol class="caps"><li class="reveal"><span class="mono">01</span>Practical video editing</li><li class="reveal"><span class="mono">02</span>Production-oriented assignments</li><li class="reveal"><span class="mono">03</span>Working to briefs and deadlines</li><li class="reveal"><span class="mono">04</span>A path toward the production industry</li></ol></div></section>
<section class="s-intro"><div class="wrap split-head">${label('03 — Programme details')}<div><h2 class="h2 reveal">The details.</h2>
  <dl class="specs reveal"><dt class="mono">Duration</dt><dd class="pending mono">Pending from client</dd><dt class="mono">Location / format</dt><dd class="pending mono">Pending from client</dd><dt class="mono">Eligibility</dt><dd class="pending mono">Pending from client</dd><dt class="mono">Next intake</dt><dd class="pending mono">Pending from client</dd><dt class="mono">Fees</dt><dd>Free</dd></dl></div></div></section>
<section class="s-form" id="apply" aria-labelledby="apply-h"><div class="wrap form-grid"><div>${label('04 — Apply')}<h2 id="apply-h" class="h2 reveal">Your creative career starts here.</h2><p class="reveal">Applications are subject to selection.</p></div>${forms.academy()}</div></section>
${ctx.faq([{ q: 'Is the academy free?', a: 'Yes. Blue Minch Academy offers free practical training.' }, { q: 'What will I learn?', a: 'Practical video editing for real production work.' }, { q: 'How do I apply?', a: 'Use the application form on this page. Applications are subject to selection.' }])}`;
  }
};

const careers = {
  path: 'careers/', title: 'Careers — Join the Blue Minch army', navTitle: 'Careers', spec: 'inferred',
  description: 'Careers at Blue Minch: video editing, AI video production, motion graphics, production management and more. Join a 150+ member production army.',
  body(ctx) {
    const v = ctx.site.careers.vacancies;
    const areas = ['Video editing', 'AI video production', 'Motion graphics', 'Creative and scripting', 'Production management', 'Business development', 'Operations', 'Internships'];
    return `<section class="s-hero s-hero-inner" aria-labelledby="h1"><div class="wrap">${label('Careers')}
<h1 id="h1" class="h1 split">Good at what you do? ${chip('blue')} Let’s make you ridiculously good.</h1>
<p class="lead reveal">Join the Blue Minch army. A place for ambition, creativity and execution.</p><div class="btns reveal">${btn('#apply', 'Apply now')}</div></div></section>
<section class="s-caps"><div class="wrap caps-grid"><div>${label('01 — Teams')}<h2 class="h2 reveal">Pick your battlefield.</h2></div>
  <ol class="caps">${areas.map((a, i) => `<li class="reveal"><span class="mono">${String(i + 1).padStart(2, '0')}</span>${a}</li>`).join('')}</ol></div></section>
<section class="s-intro"><div class="wrap split-head">${label('02 — Open roles')}<div><h2 class="h2 reveal">Open roles.</h2>
  ${v.length ? `<ul class="roles">${v.map((r) => `<li><b>${esc(r.title)}</b> <span class="mono">${esc(r.location || '')}</span></li>`).join('')}</ul>` : `<p class="lead reveal">No vacancies are listed right now. Send us your portfolio anyway — we’re always building the army.</p>`}</div></div></section>
<section class="s-army"><div class="wrap split-head"><div>${label('03 — Culture')}<h2 class="h2 reveal">Find your people.</h2></div><p class="lead reveal">Serious about work. Obsessed with growth.</p></div>
  <div class="army-strip army-3">${['team', 'collab', 'editors'].map((k, i) => photo(ctx, k, 'army-' + i)).join('')}</div></section>
<section class="s-academy"><div class="wrap ac-grid"><div>${label('04 — New to editing?')}<h2 class="h2 reveal">Starting from scratch? Start here.</h2></div><div class="ac-body reveal"><p class="lead">Blue Minch Academy offers free practical video editing training.</p>${btn(ctx.url('academy/'), 'Explore the Academy', 'ghost')}</div></div></section>
<section class="s-form" id="apply" aria-labelledby="apply-h"><div class="wrap form-grid"><div>${label('05 — Apply')}<h2 id="apply-h" class="h2 reveal">Show us what you’ve got.</h2></div>${forms.careers()}</div></section>`;
  }
};

module.exports = [work, about, infrastructure, academy, careers];
