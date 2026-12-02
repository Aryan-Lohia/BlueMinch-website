// Six Solutions pages (PRD §8.1, §4.3, §5, §10). AI Video Ads hero/portfolio/capabilities follow PRD §10 exactly;
// everything else is built from the PRD tagline repository + figures + the client's previous site (inferred spec).
const servicePage = require('../partials/service');
const { chip, label, btn, esc, pageHero, ctaBand } = require('../lib');
const { btArt } = require('./00-home');
const nav = require('../partials/nav');

const sample = (ctx) => ({ q: 'Can I get a free sample?', a: `Yes. <a href="${ctx.url('enquire/')}">Send us your brief</a> and we’ll agree what the sample covers.` });
const pricing = { q: 'How does pricing work?', a: 'We quote per brief, based on formats, volume and timelines. Share your requirements for a proposal.' };

const pages = [
  servicePage({
    name: 'AI Video Ads', heroVideoId: 'avatar-travel', path: 'solutions/ai-video-ads/', category: 'AI Ads', subFilters: true,
    phones: ['astrotalk-ai-ad', 'dashverse-ai-ad', 'frnd-ai-ugc', 'master-3d-mascot', 'superup', 'learnup-ugc'], phonesH: 'Scroll-stopping. <em class="serif">At volume.</em>',
    bleed: { src: 'assets/media/v/sri-mandir-avatar-band.mp4', srcSm: 'assets/media/v/sri-mandir-avatar-band-sm.mp4', poster: 'assets/media/v/sri-mandir-avatar-1280.webp', open: 'sri-mandir-avatar', kicker: 'Avatar Ads / 16:9', line: 'Vertical for the feed.<br>Widescreen when you need it.', aria: 'Widescreen avatar ad' },
    spec: 'prd-partial',
    title: 'AI Video Ads Agency in Siliguri',
    description: 'AI video ads agency in Siliguri: high-volume AI UGC, avatar ads and creative variations for brands that never stop testing. Send the script, start the clock.',
    hero: `Make more ads. ${chip('sri-mandir-annadaan', { eager: true })} Find more winners.`,
    sub: '“High-volume AI video ad production built for brands that never stop testing. Send us your scripts, references and requirements. We’ll turn them into production-ready creatives at speed.”',
    explore: 'Explore Our Work',
    portfolioH: 'Yes, that’s AI. Look again.',
    capsH: 'If you can script it, we can build it.',
    caps: ['AI UGC', 'AI Avatar Ads', 'Product Demonstrations', 'AI Storytelling', 'Multiple Creative Variations', 'Multilingual Video Ads', 'Editing and Final Delivery'],
    capsNote: 'We prefer client-provided scripts and storyboards. We can support additional creative requirements — but what we sell is execution.',
    stats: ['adTat', 'aiMinutes', 'languages'],
    statement: `Everyone has AI. ${chip('master-ugc')} Not everyone has an army.`,
    statementSub: 'More creatives. Less waiting. AI is the tool — execution is the advantage.',
    processH: 'Give us a script. Start the clock.',
    process: [{ t: 'Send your script', d: 'Scripts, storyboards, references, requirements.' }, { t: 'Unleash the army', d: 'The right team on your volume.' }, { t: 'Perfect every frame', d: 'Human quality checks on every creative.' }, { t: 'Delivered ready to launch', d: 'In the formats and languages you need.' }],
    faq: (ctx) => [
      { q: 'How fast can you deliver AI ads?', a: `Standard briefs are built for ${ctx.fig('adTat')} turnaround. Complex briefs follow timelines agreed up front.` },
      { q: 'Can you create variations for testing?', a: 'Yes — multiple creative variations is a core capability, so you can test hooks, visuals, languages and calls to action.' },
      { q: 'Do I need to supply a script?', a: 'We prefer client-provided scripts and storyboards. We can support additional creative requirements when needed.' },
      sample(ctx), pricing],
    cta: 'Give us a script. Start the clock.'
  }),
  servicePage({
    name: 'AI MicroDrama', heroVideoId: 'kuku-chadravhan', alt: true, path: 'solutions/ai-microdrama/', category: 'MicroDrama',
    phones: ['kuku-chadravhan', 'beast-tamer', 'kuku-commando', 'bullet-talking-head'], phonesH: 'Series, <em class="serif">not scenes.</em>', spec: 'inferred',
    title: 'AI MicroDrama — Episodic AI series production',
    description: 'AI MicroDrama production at breakneck speed: entire episodic series with consistent characters and worlds, from your script.',
    hero: `Fiction. ${chip('kuku-nonlinear', { eager: true })} Without limits.`,
    sub: 'Your script. An entire universe. Binge-worthy content at breakneck speed.',
    portfolioH: 'Anyone can make a scene. We make entire series.',
    capsH: 'More drama. Less production drama.',
    caps: ['Episodic series production', 'Consistent characters and environments', 'Cinematic execution', 'Sound design and finishing', 'Script-to-screen delivery'],
    stats: ['dramaHours', 'dramaTat', 'dramaCapacity'],
    statement: `Binge-worthy content. ${chip('bullet-talking-head')} Breakneck speed.`,
    statementSub: 'Your next cliffhanger starts here.',
    processH: 'Your script. An entire universe.',
    process: [{ t: 'The blueprint', d: 'Script, characters, episode plan.' }, { t: 'World building', d: 'Characters and environments locked for consistency.' }, { t: 'Lights. AI. Action.', d: 'Episodes produced in sequence.' }, { t: 'The finishing touch', d: 'Edit, sound and quality checks.' }, { t: 'Ready for the binge', d: 'Delivered to your platform specs.' }],
    faq: (ctx) => [
      { q: 'How long does a series take?', a: `A standard MicroDrama turnaround is ${ctx.fig('dramaTat')}. Length, complexity and approvals change the schedule.` },
      { q: 'How much can you produce each month?', a: `Our MicroDrama capacity is ${ctx.fig('dramaCapacity')}, and we’ve produced ${ctx.fig('dramaHours')} so far.` },
      sample(ctx), pricing],
    cta: 'Give us a story. We’ll give it a world.'
  }),
  servicePage({
    name: 'White-Label Video Production', heroVideoId: 'superup',
    phones: ['sri-mandir-annadaan', '3d-ad-kitchen', '3d-story', 'learnup-ugc', 'master-ai-ugc-2'], phonesH: 'Finished films. <em class="serif">Ready for your label.</em>', path: 'solutions/white-label-video-production/', spec: 'inferred',
    title: 'White-Label Video Production for agencies',
    description: 'White-label video production for agencies and studios in Siliguri, North Bengal and across India: deliver under your brand and scale without growing payroll.',
    hero: `Your brand. ${chip('academy-row', { eager: true })} Our army.`,
    sub: 'Take on bigger clients. Accept bigger briefs. Deliver more content. We become the invisible production force behind your agency.',
    portfolioH: 'We make it. You own the spotlight.',
    capsH: 'Say yes to bigger briefs.',
    caps: ['Video editing', 'AI video production', 'Performance creatives', 'Motion graphics', 'Podcasts', 'Multilingual content'],
    stats: ['professionals', 'expansion', 'languages'],
    statement: `Scale your agency. ${chip('academy-pair')} Not your payroll.`,
    statementSub: 'Your clients stay yours. Your success. Our best-kept secret.',
    processH: 'You win the client. We handle the rest.',
    process: [{ t: 'Get aligned', d: 'Your standards, formats and workflow.' }, { t: 'Test our execution', d: 'Start with a free sample.' }, { t: 'Plug in our army', d: 'A team sized to your pipeline.' }, { t: 'Deliver under your brand', d: 'Your name on the work.' }, { t: 'Grow together', d: 'Scale up as you win more.' }],
    faq: (ctx) => [
      { q: 'Will you ever contact our clients?', a: 'No — unless you explicitly ask us to. Your clients stay yours.' },
      { q: 'Can you work under an NDA?', a: 'Yes, subject to agreed terms.' },
      { q: 'How quickly can you add capacity?', a: `We can expand the workforce in ${ctx.fig('expansion')}.` },
      sample(ctx), pricing],
    cta: 'Go win bigger clients.'
  }),
  servicePage({
    name: 'UGC Content', heroVideoId: 'sampurna-store-opening', alt: true, path: 'solutions/ugc-content/', category: 'UGC', alsoSub: ['AI UGC'],
    phones: ['sampurna-store-opening', 'sampurna-store-teaser', 'sampurna-location-clue', 'buddy-1', 'master-ugc'], phonesH: 'Made for the feed. <em class="serif">Not the billboard.</em>', spec: 'inferred',
    title: 'UGC Content Agency in Siliguri',
    description: 'UGC video production from Siliguri: real and AI creators, ten languages including Bengali, Hindi and Nepali, and content that looks organic and scales.',
    hero: `Looks organic. ${chip('speakx-ugc', { eager: true })} Built to scale.`,
    sub: 'Real creators. AI creators. Content that feels native to the feed.',
    portfolioH: 'Made for the feed. Not the billboard.',
    split: [{ h: 'Real humans', items: ['Real creators on camera', 'Physical products in hand', 'Regional languages'] }, { h: 'Virtual humans', items: ['Custom AI characters', 'Rapid variations', 'Multilingual production'] }],
    capsH: 'More faces. More creative firepower.',
    caps: ['Creator selection', 'High-volume production', 'Creative variations', 'Ten languages', 'Physical and digital products', 'Agreed usage rights'],
    stats: ['ugcCreators', 'ugcCapacity', 'ugcTat'],
    statement: `Your feed needs feeding. ${chip('buddy-1')} We’ve got the content.`,
    processH: 'Brief to feed. Without the chaos.',
    process: [{ t: 'Drop your brief', d: 'Product, audience, angles.' }, { t: 'Find your faces', d: 'Creators or AI characters.' }, { t: 'Create at scale', d: 'Variations built in.' }, { t: 'Quality check', d: 'Against the agreed brief.' }, { t: 'Ship. Test. Repeat.', d: 'Feed the feed.' }],
    faq: (ctx) => [
      { q: 'What’s the turnaround?', a: `Typically ${ctx.fig('ugcTat')}, subject to creator availability and product logistics.` },
      { q: 'Do creators post the content?', a: `UGC is delivered to you. If you want creators to post, see <a href="${ctx.url('solutions/influencer-marketing/')}">influencer marketing</a>.` },
      sample(ctx), pricing],
    cta: 'Your feed needs feeding. We’ve got the content.'
  }),
  servicePage({
    name: 'Podcast Editing', heroVideoId: 'podcast-jishan', category: 'Podcasts',
    phones: ['podcast-edit-excerpt', 'podcast-jamie', 'podcast-stefanie', 'podcast-john'], phonesH: 'Talking heads, <em class="serif">made watchable.</em>', path: 'solutions/podcast-editing/', spec: 'inferred',
    title: 'Podcast Editing — Episodes and short-form cuts',
    description: 'Podcast post-production: full episodes, multi-camera edits, audio clean-up and short-form clips from every recording.',
    hero: `You do the talking. ${chip('bullet-talking-head', { eager: true })} We make it worth watching.`,
    sub: 'From raw conversations to polished episodes and scroll-stopping short-form content.',
    portfolioH: 'Good conversations. Great execution.',
    capsH: 'One conversation. Endless content.',
    caps: ['Full-length episode editing', 'Multi-camera editing', 'Audio post-production', 'Short-form repurposing', 'Captions and graphics', 'Trailers'],
    stats: [],
    statement: `Record. ${chip('academy-laptop')} Upload. Done.`,
    statementSub: 'Consistent schedules, consistent branding, more content from every recording.',
    processH: 'Record. Upload. Done.',
    process: [{ t: 'Send your recording', d: 'Raw audio and video files.' }, { t: 'Establish your style', d: 'Look, sound, captions, cuts.' }, { t: 'We handle post-production', d: 'Episodes and clips.' }, { t: 'Ready to publish', d: 'On your schedule.' }],
    faq: (ctx) => [
      { q: 'Do you record podcasts?', a: 'This service focuses on post-production — you record, we do the rest.' },
      { q: 'What’s the turnaround?', a: 'It depends on episode length and complexity; we agree a publishing schedule up front.' },
      sample(ctx), pricing],
    cta: 'Keep talking. We’ll keep creating.'
  }),
  servicePage({
    name: 'Influencer Marketing', heroVideoId: 'buddy-2',
    phones: ['master-ugc', 'speakx-ugc', 'master-ugc-2', 'buddy-1'], phonesH: 'Creator-led. <em class="serif">Real faces.</em>', alt: true, path: 'solutions/influencer-marketing/', spec: 'inferred',
    title: 'Influencer Marketing Agency in Siliguri',
    description: 'Influencer marketing from Siliguri: creator discovery, outreach, creative alignment and campaign execution across a 100+ influencer network. Relevance over reach.',
    hero: `Less celebrity. ${chip('master-ugc', { eager: true })} More relevance.`,
    sub: 'The right creators. The right audience. The right execution.',
    intro: { k: '01 — Approach', h: 'Smaller followings. Meaningful connections.', p: 'We match brands with creators whose audiences actually fit — relevance over vanity metrics.' },
    capsH: 'You set the goal. We handle the moving parts.',
    caps: ['Creator discovery', 'Outreach', 'Creative alignment', 'Content review', 'Campaign execution', 'Agreed usage rights'],
    stats: ['influencers'],
    statement: `Find your people. ${chip('speakx-ugc')} We’ll handle the rest.`,
    processH: 'From brief to buzz.',
    process: [{ t: 'Understand your brand', d: 'Goals and audience.' }, { t: 'Find the right creators', d: 'From our network.' }, { t: 'Coordinate the campaign', d: 'Briefs, timelines, reviews.' }, { t: 'Review and go live', d: 'Content checked before posting.' }],
    faq: (ctx) => [{ q: 'How big is your creator network?', a: `Our influencer network is ${ctx.fig('influencers')} creators.` }, sample(ctx), pricing],
    cta: 'Find your people. We’ll handle the rest.', ctaPrimary: 'Discuss Your Campaign'
  })
];

// Solutions hub (added so /solutions/ resolves; not one of the PRD's 15 pages)
pages.push({
  path: 'solutions/', title: 'Video Marketing Solutions from Siliguri', navTitle: 'Solutions', spec: 'added',
  description: 'Video marketing solutions from Siliguri: AI video ads, AI MicroDrama, white-label production, UGC, podcast editing and influencer marketing under one roof.',
  jsonld: (ctx, { abs }) => [{
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Blue Minch video marketing solutions', itemListElement: nav.solutions.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n.name, url: abs(n.path) }))
  }],
  body(ctx) {
    return `${pageHero(ctx, { kicker: 'Solutions', title: `Pick your ${chip('kuku-commando', { eager: true })} firepower.`, sub: `Six video marketing solutions from our ${esc(ctx.site.location.city)} team. One army behind all of them. <a href="${ctx.url('video-marketing-agency-siliguri/')}">About our Siliguri agency</a>.`, reel: true })}
<section class="s-firepower L-bento tone-white" aria-label="All solutions"><div class="wrap"><ol class="bento">${nav.solutions.map((n, i) => `<li class="bt bt-${i + 1} reveal"><a href="${ctx.url(n.path)}">${btArt(ctx, i)}<span class="bt-n mono">0${i + 1}</span><span class="bt-name">${esc(n.name)}</span><span class="bt-d">${esc(n.blurb)}</span><span class="bt-go mono">View service →</span></a></li>`).join('')}</ol></div></section>
${ctaBand(ctx, 'Not sure which one? Give us a brief.', { tone: 'ink', kicker: 'Your move', sub: 'We’ll tell you which mix of solutions fits your volume.' })}`;
  }
});
module.exports = pages;
