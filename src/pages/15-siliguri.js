// Local landing page for "video marketing agency in Siliguri" (and the long-tail around it).
// Written as a genuine page, not a doorway: it answers who we are, what a Siliguri business gets, how to start, and carries
// location facts from content/site.json (location + seo). Nothing here invents clients, awards, reviews or an address.
const { esc, label, btn, chip, pageHero, timeline, ctaBand, answerBlock, addressLine, SILIGURI_PATH, processH2 } = require('../lib');
const nav = require('../partials/nav');

// How each solution helps a business in Siliguri / North Bengal (one honest line each, linked to the full page).
const LOCAL_USE = {
  'AI Video Ads': (ctx) => `Scripts to finished ads fast${ctx.shown('adTat') ? `: standard briefs are built for ${ctx.site.figures.adTat.value}-hour delivery` : ''}, with variations to test hooks and languages.`,
  'AI MicroDrama': () => 'Episodic series with consistent characters, for brands and platforms that want binge-worthy content rather than one-off films.',
  'White-Label Video Production': () => 'Marketing teams and studios in North Bengal can plug our production army in under their own brand and take on bigger briefs.',
  'UGC Content': () => 'Real creators and AI creators on camera, in Bengali, Hindi, Nepali or English, so ads feel native to the people you are selling to.',
  'Podcast Editing': () => 'Full episodes, multi-camera edits and short-form clips from every recording.',
  'Influencer Marketing': (ctx) => `Relevance over reach: creators matched to your audience from a network of ${ctx.figText('influencers')} influencers.`
};

const BRIEFS = ['Hotels & tourism', 'Real estate', 'Education & coaching', 'Healthcare', 'Retail & jewellery', 'D2C & e-commerce', 'Apps & OTT', 'Agencies'];

module.exports = {
  path: SILIGURI_PATH, navTitle: 'Video Marketing Agency in Siliguri', spec: 'added',
  title: 'Video Marketing Agency in Siliguri',
  description: 'Siliguri-based video marketing agency: AI video ads, UGC, influencer campaigns and MicroDrama for brands in North Bengal and across India. Start with a free sample.',
  jsonld: (ctx, { abs, org }) => [{
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': abs(SILIGURI_PATH) + '#page', url: abs(SILIGURI_PATH),
    name: 'Video Marketing Agency in Siliguri', description: ctx.site.seo.summary, inLanguage: 'en-IN',
    about: { '@id': org['@id'] }, isPartOf: { '@id': abs('#website') }
  }],
  body(ctx) {
    const s = ctx.site, l = s.location;
    const faqs = [
      { q: 'What does a video marketing agency in Siliguri do?', a: `A video marketing agency plans, produces and delivers the videos a brand uses to sell: ads, creator content, short-form clips, series and podcasts. Blue Minch does this from ${esc(l.city)}, ${esc(l.region)}, with ${esc(ctx.figText('professionals'))} full-time professionals and AI-enabled workflows checked by people.` },
      { q: 'Is Blue Minch based in Siliguri?', a: `Yes. Blue Minch was founded in ${esc(s.brand.founded)} in ${esc(l.city)}, ${esc(l.region)}, the Chicken’s Neck of India.${l.streetAddress ? ` Our office is at ${esc(addressLine(s))}.` : ''} You can <a href="${ctx.url('contact/')}">contact us here</a>.` },
      { q: 'Do you work with businesses in Siliguri and North Bengal?', a: `Yes. Send a brief through the <a href="${ctx.url('enquire/')}">enquiry form</a> and we’ll agree a free sample first. We also produce for brands across India, so you get a local team with national capacity.` },
      { q: 'Which languages can you make videos in?', a: `We produce in ${esc(ctx.figText('languages'))} languages: ${esc(s.languages.map((x) => x.name).join(', '))}. Production depends on the specific requirements and availability of the right talent.` },
      { q: 'How much does video marketing cost in Siliguri?', a: 'Pricing depends on formats, volume and timelines, so we quote per brief. Start with a free sample, then share your requirements for a proposal.' },
      { q: 'How do I get started?', a: `<a href="${ctx.url('enquire/')}">Request a free sample</a> with your script, references or product details. We agree what the sample covers, show you our execution, and then scale it up.` }
    ];
    return `${pageHero(ctx, {
      kicker: `${l.city}, ${l.region}`,
      title: `Video marketing ${chip('speakx-ugc', { eager: true })} agency in ${esc(l.city)}.`,
      sub: `Blue Minch is a video marketing agency in ${esc(l.city)}, ${esc(l.region)}. We make AI video ads, UGC, influencer campaigns, MicroDrama and podcast edits for businesses in ${esc(l.city)}, North Bengal and across India.`,
      heroVideoId: 'learnup-ugc', reel: false
    })}
${answerBlock(ctx, { tone: 'ink', kicker: 'The short answer', h: `Who is Blue Minch in ${esc(l.city)}?`, cta: `<div class="btns">${btn(ctx.url('about/'), 'About Blue Minch', 'ghost')}${btn(ctx.url('work/'), 'Watch our work', 'ghost')}</div>` })}
<section class="s-caps L-sticky tone-white" aria-labelledby="loc-svc-h">
  <div class="wrap sticky-grid">
    <div class="sticky-col">${label('01 — What you get')}<h2 id="loc-svc-h" class="h2 reveal">Six ways to put a ${esc(l.city)} team to work.</h2>
      <p class="reveal">One agency for the whole video pipeline, from script to finished creative.</p></div>
    <ol class="sticky-list">${nav.solutions.map((n, i) => `<li class="reveal"><span class="mono">0${i + 1}</span><div><h3><a href="${ctx.url(n.path)}">${esc(n.short || n.name)}</a></h3><p>${LOCAL_USE[n.name](ctx)}</p></div></li>`).join('')}</ol>
  </div>
</section>
<section class="s-split L-cols tone-paper" aria-label="Why a ${esc(l.city)} team">
  <div class="wrap split2">
    <div class="col-card col-0 reveal"><span class="mono col-k">A</span><h3 class="h3">Local, in every sense.</h3>
      <ul class="ticks"><li>Based in ${esc(l.city)}, ${esc(l.region)}</li><li>Bengali, Hindi and Nepali alongside English</li><li>Your time zone, your market, your languages</li></ul></div>
    <div class="col-card col-1 reveal"><span class="mono col-k">B</span><h3 class="h3">National in capacity.</h3>
      <ul class="ticks"><li>${esc(ctx.figText('professionals'))} full-time professionals on ${esc(ctx.figText('workstations'))} workstations</li><li>Workforce expansion in ${esc(ctx.figText('expansion'))}</li><li>Briefs delivered for brands across India</li></ul></div>
  </div>
</section>
<section class="s-caps L-tiles tone-ink" aria-labelledby="brief-h"><div class="wrap">${label('02 — Briefs we’re built for')}<h2 id="brief-h" class="h2 reveal">Every kind of ${esc(l.city)} business has a story to sell.</h2>
  <ol class="tiles">${BRIEFS.map((b, i) => `<li class="tile tile-${i % 4} reveal"><span class="mono">${String(i + 1).padStart(2, '0')}</span><h3>${esc(b)}</h3></li>`).join('')}</ol></div></section>
<section class="s-flow L-timeline tone-paper" aria-labelledby="flow-h">
  <div class="wrap"><div class="split-head">${label('03 — How it works')}<h2 id="flow-h" class="h2 reveal">${processH2('Brief. Build. Ship. Repeat.')}</h2></div>
  ${timeline([{ t: 'Drop the brief', d: 'Scripts, storyboards, references, requirements.' }, { t: 'Test the waters', d: 'Start with a free sample.' }, { t: 'Unleash the army', d: 'We put the right team on your volume.' }, { t: 'Ship, scale, repeat', d: 'Deliver, test, go again.' }])}</div>
</section>
${ctx.faq(faqs, `Video marketing in ${l.city}: straight answers.`, 'FAQ', { tone: 'white' })}
${ctaBand(ctx, `Got a ${l.city} brief? Give it to us.`, { tone: 'blue', kicker: 'Your move', sub: 'Send the brief. We’ll show you what our execution looks like.' })}`;
  }
};
