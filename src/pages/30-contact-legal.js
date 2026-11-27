const { esc, label, btn, chip, waLink, art, pageHero } = require('../lib');
const forms = require('../partials/forms');

const pend = (t) => `<span class="pending mono">${t}</span>`;

const enquire = {
  path: 'enquire/', title: 'Get a Free Sample or Submit a Brief', navTitle: 'Get a Free Sample', spec: 'prd',
  description: 'Request a free sample or submit a production brief to Blue Minch. Tell us the formats, volume, languages and deadline.',
  body(ctx) {
    return `${pageHero(ctx, { kicker: 'Free sample / production brief', title: `Don’t believe us? ${chip('chip-lens', { eager: true })} Give us a brief.`, sub: 'Send your scripts, references and requirements. We’ll show you what our execution looks like.', ctas: false, reel: false, heroArt: 'chip-clapper' })}
<section class="s-form L-form tone-white" aria-label="Enquiry form"><div class="wrap form-grid"><div class="form-aside">${label('How it works')}
<ol class="steps-mini mono"><li>01 Drop the brief</li><li>02 Test the waters</li><li>03 Unleash the army</li><li>04 Ship, scale, repeat</li></ol><div class="aside-art">${art(ctx, 'timeline', { sizes: '(min-width:960px) 30vw, 90vw' })}</div></div>${forms.enquiry(ctx.site)}</div></section>`;
  }
};

const contact = {
  path: 'contact/', title: 'Contact Us — Enough scrolling. Let’s make something.', navTitle: 'Contact Us', spec: 'inferred',
  description: 'Contact Blue Minch about video production, white-label partnerships or anything else. For a free sample, use the enquiry form.',
  body(ctx) {
    const c = ctx.site.contact; const wa = waLink(ctx);
    return `${pageHero(ctx, { kicker: 'Contact us', title: `Enough scrolling. ${chip('chip-clapper', { eager: true })} Let’s make something.`, sub: 'A brief. A deadline. A ridiculous production requirement. Whatever you’ve got, we’d love to hear it.', ctas: false, reel: false, heroArt: 'contact', extra: `<div class="btns reveal">${btn(ctx.url('enquire/'), 'Get a Free Sample')}${btn(ctx.url('enquire/?type=brief'), 'Discuss Your Requirements', 'ghost')}${wa ? btn(wa, 'WhatsApp us', 'ghost', ' target="_blank" rel="noopener"') : ''}</div>` })}
<section class="s-form L-form tone-ink" aria-label="Contact form"><div class="wrap form-grid"><div class="form-aside">${label('Direct')}
<dl class="specs"><dt class="mono">Email</dt><dd>${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : pend('Email pending')}</dd>
<dt class="mono">Phone</dt><dd>${c.phone ? `<a href="tel:${esc(c.phone)}">${esc(c.phone)}</a>` : pend('Phone pending')}</dd>
<dt class="mono">Office</dt><dd>${c.address ? esc(c.address) : pend('Office address pending')}</dd></dl></div>${forms.contact()}</div></section>`;
  }
};

const legal = (path, title, h, sections, desc) => ({
  path, title, navTitle: title, spec: 'inferred', description: desc,
  body(ctx) {
    return `<section class="s-hero s-hero-inner s-hero-legal L-hero tone-ink" aria-labelledby="h1"><div class="wrap">${label('Legal')}<h1 id="h1" class="h1">${h} ${chip('chip-lens', { eager: true })}</h1>
<p class="draft mono" role="note">Draft structure — not final legal copy. Final text pending the client’s legal review.</p></div></section>
<section class="s-legal L-doc tone-paper"><div class="wrap legal-grid"><nav class="toc mono" aria-label="On this page"><ol>${sections.map((s, i) => `<li><a href="#s${i + 1}">${esc(s[0])}</a></li>`).join('')}</ol></nav>
<div class="legal-body">${sections.map((s, i) => `<section id="s${i + 1}"><h2 class="h3">${i + 1}. ${esc(s[0])}</h2><p>${s[1]}</p></section>`).join('')}</div></div></section>`;
  }
});

const privacy = legal('privacy-policy/', 'Privacy Policy', 'Privacy policy', [
  ['Who we are', 'This website is operated by Blue Minch. Legal entity name and registered address: <span class="pending mono">pending</span>.'],
  ['Information we collect', 'Details you submit through our forms (for example name, email, phone, company and your brief), and basic technical information such as browser type.'],
  ['How we use it', 'To respond to enquiries, sample requests, academy and job applications, and to operate this website.'],
  ['Form processing', 'Forms are delivered through a third-party form service. Provider: <span class="pending mono">pending</span>.'],
  ['Cookies and analytics', 'Analytics and cookie use: <span class="pending mono">pending decision</span>.'],
  ['Retention', '<span class="pending mono">Pending legal review</span>.'],
  ['Your rights', 'How to access, correct or delete your data: <span class="pending mono">pending legal review</span>.'],
  ['Contact', 'Privacy contact email: <span class="pending mono">pending</span>.']
], 'How Blue Minch handles information submitted through this website. Draft pending legal review.');

const terms = legal('terms-and-conditions/', 'Terms & Conditions', 'Terms &amp; conditions', [
  ['Website use', 'Terms for using this website: <span class="pending mono">pending legal review</span>.'],
  ['Intellectual property', 'Ownership of website content and showcased work: <span class="pending mono">pending legal review</span>.'],
  ['Free samples', 'Terms that apply to free samples: <span class="pending mono">pending</span>.'],
  ['Confidentiality', 'Treatment of briefs and materials shared with us: <span class="pending mono">pending</span>.'],
  ['Commercial agreements', 'Paid work is governed by a separate agreement or statement of work.'],
  ['Liability', '<span class="pending mono">Pending legal review</span>.'],
  ['Governing law and jurisdiction', '<span class="pending mono">Pending legal review</span>.']
], 'Terms and conditions for using the Blue Minch website. Draft pending legal review.');

const notFound = {
  path: '404.html', file: '404.html', title: 'Page not found', navTitle: '404', noindex: true, spec: 'added',
  description: 'This page doesn’t exist.',
  body(ctx) {
    return `<section class="s-hero s-hero-inner s-404 L-hero-split tone-paper"><div class="wrap hero-split"><div>${label('Error 404')}<h1 id="h1" class="display">Cut. ${chip('chip-clapper', { eager: true })} Wrong take.</h1>
<p class="lead">This page doesn’t exist — but the work does.</p><div class="btns">${btn(ctx.url(''), 'Back to home')}${btn(ctx.url('work/'), 'Watch our work', 'ghost')}</div></div><div class="hero-art float">${art(ctx, '404', { eager: true, sizes: '(min-width:960px) 40vw, 80vw' })}</div></div></section>`;
  }
};

module.exports = [enquire, contact, privacy, terms, notFound];
