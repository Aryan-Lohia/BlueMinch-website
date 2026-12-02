const { esc, label, btn, chip, waLink, pageHero, heroVideo, addressLine, SILIGURI_PATH } = require('../lib');
const forms = require('../partials/forms');

const enquire = {
  path: 'enquire/', title: 'Get a Free Sample or Submit a Brief', navTitle: 'Get a Free Sample', spec: 'prd',
  description: 'Request a free sample or submit a brief to Blue Minch, a Siliguri video marketing agency. Tell us the formats, volume, languages and deadline.',
  body(ctx) {
    return `${pageHero(ctx, { kicker: 'Free sample / production brief', title: `Don’t believe us? ${chip('kuku-nonlinear', { eager: true })} Give us a brief.`, sub: 'Send your scripts, references and requirements. We’ll show you what our execution looks like.', ctas: false, reel: false, heroVideoId: 'learnup-ugc' })}
<section class="s-form L-form tone-white" aria-label="Enquiry form"><div class="wrap form-grid"><div class="form-aside">${label('How it works')}
<ol class="steps-mini mono"><li>01 Drop the brief</li><li>02 Test the waters</li><li>03 Unleash the army</li><li>04 Ship, scale, repeat</li></ol></div>${forms.enquiry(ctx.site)}</div></section>`;
  }
};

const contact = {
  path: 'contact/', title: 'Contact Blue Minch — Video Marketing Agency, Siliguri', navTitle: 'Contact Us', spec: 'inferred',
  description: 'Contact Blue Minch, a video marketing agency in Siliguri, West Bengal, about AI video ads, UGC, white-label production or a free sample.',
  jsonld: (ctx, { abs, org }) => [{ '@context': 'https://schema.org', '@type': 'ContactPage', '@id': abs('contact/') + '#page', url: abs('contact/'), name: 'Contact Blue Minch', inLanguage: 'en-IN', about: { '@id': org['@id'] }, isPartOf: { '@id': abs('#website') } }],
  body(ctx) {
    const c = ctx.site.contact; const wa = waLink(ctx);
    return `${pageHero(ctx, { kicker: 'Contact us', title: `Enough scrolling. ${chip('speakx-ugc', { eager: true })} Let’s make something.`, sub: 'A brief. A deadline. A ridiculous production requirement. Whatever you’ve got, we’d love to hear it.', ctas: false, reel: false, heroVideoId: 'bullet-live', extra: `<div class="btns reveal">${btn(ctx.url('enquire/'), 'Get a Free Sample')}${btn(ctx.url('enquire/?type=brief'), 'Discuss Your Requirements', 'ghost')}${wa ? btn(wa, 'WhatsApp us', 'ghost', ' target="_blank" rel="noopener"') : ''}</div>` })}
<section class="s-form L-form tone-ink" aria-label="Contact form"><div class="wrap form-grid"><div class="form-aside">${label('Direct')}
<dl class="specs">${[c.email && `<dt class="mono">Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd>`, c.phone && `<dt class="mono">Phone</dt><dd><a href="tel:${esc(c.phone)}">${esc(c.phone)}</a></dd>`, `<dt class="mono">Office</dt><dd><address>${esc(addressLine(ctx.site))}</address>${c.mapUrl ? `<a href="${esc(c.mapUrl)}" target="_blank" rel="noopener">Open in Google Maps</a>` : ''}</dd>`].filter(Boolean).join('')}</dl>
<p class="small muted">Blue Minch is a video marketing agency in ${esc(ctx.site.location.city)}. <a href="${ctx.url(SILIGURI_PATH)}">About our ${esc(ctx.site.location.city)} agency</a>.</p></div>${forms.contact()}</div></section>`;
  }
};

const legal = (path, title, h, sections, desc) => ({
  path, title, navTitle: title, spec: 'inferred', description: desc,
  body(ctx) {
    return `<section class="s-hero s-hero-inner s-hero-legal L-hero tone-ink" aria-labelledby="h1"><div class="wrap">${label('Legal')}<h1 id="h1" class="h1">${h}</h1>
</div></section>
<section class="s-legal L-doc tone-paper"><div class="wrap legal-grid"><nav class="toc mono" aria-label="On this page"><ol>${sections.map((s, i) => `<li><a href="#s${i + 1}">${esc(s[0])}</a></li>`).join('')}</ol></nav>
<div class="legal-body">${sections.map((s, i) => `<section id="s${i + 1}"><h2 class="h3">${i + 1}. ${esc(s[0])}</h2><p>${s[1]}</p></section>`).join('')}</div></div></section>`;
  }
});

const privacy = legal('privacy-policy/', 'Privacy Policy', 'Privacy policy', [
  ['Who we are', 'This website is operated by Blue Minch, a video production company.'],
  ['Information we collect', 'Details you submit through our forms (for example name, email, phone, company and your brief), and basic technical information such as browser type.'],
  ['How we use it', 'To respond to enquiries, sample requests, academy and job applications, and to operate this website.'],
  ['Form processing', 'Forms are delivered through a third-party form service so we can read and reply to what you send.'],
  ['Cookies and analytics', 'Pages load the assets they need. We do not set advertising cookies on this website.'],
  ['Retention', 'We keep what you send for as long as we need it to respond and to keep a record of the conversation.'],
  ['Your rights', 'To access, correct or delete information you sent us, use the contact form and tell us what you would like us to do.'],
  ['Contact', 'Questions about this policy can be sent through the contact form.']
], 'How Blue Minch handles the information you submit through its website forms, and how to ask us to change or delete it.');

const terms = legal('terms-and-conditions/', 'Terms & Conditions', 'Terms &amp; conditions', [
  ['Website use', 'Use this website to learn about Blue Minch and to send enquiries, briefs and applications. Do not misuse the forms or try to disrupt the site.'],
  ['Intellectual property', 'The Blue Minch name, logo and original graphics on this site belong to Blue Minch. Client work remains the client’s.'],
  ['Free samples', 'A free sample shows how we execute a brief. What the sample includes is agreed when you send it.'],
  ['Confidentiality', 'We treat briefs and materials you share as part of a confidential production conversation.'],
  ['Commercial agreements', 'Paid work is governed by a separate agreement or statement of work.'],
  ['Liability', 'This website is for information. Production work is governed by the agreement we make with you.'],
  ['Governing law and jurisdiction', 'These website terms are meant to be read under the laws of India.']
], 'Terms and conditions for using the Blue Minch website, sending briefs and requesting a free video production sample.');

const notFound = {
  path: '404.html', file: '404.html', title: 'Page not found', navTitle: '404', noindex: true, spec: 'added',
  description: 'This page doesn’t exist.',
  body(ctx) {
    return `<section class="s-hero s-hero-inner s-404 L-hero-split tone-paper"><div class="wrap hero-split"><div>${label('Error 404')}<h1 id="h1" class="display">Cut. ${chip('bullet-review', { eager: true })} Wrong take.</h1>
<p class="lead">This page doesn’t exist — but the work does.</p><div class="btns">${btn(ctx.url(''), 'Back to home')}${btn(ctx.url('work/'), 'Watch our work', 'ghost')}</div></div>${heroVideo(ctx, 'bullet-talking-head')}</div></section>`;
  }
};

module.exports = [enquire, contact, privacy, terms, notFound];
