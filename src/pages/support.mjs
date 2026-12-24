import { site } from '../site.config.mjs';
import { allFaq } from '../faq.mjs';
import { icon, btn, wa, links, sectionHead, pageHero, featureGrid, faq, faqSchema, photoStrip, ctaBand } from '../ui.mjs';
import { fixLab } from '../labs.mjs';

const groups = [...new Set(allFaq.map((f) => f.group))];
const local = site.contact.hotline.replace('+94 ', '0');

const body = `
${pageHero({
  image: 'raised-structure-2',
  eyebrow: 'Service and warranty',
  title: 'We look after your system for as long as you own it',
  lead: 'Solar needs little attention, but when something does need a look you should be able to reach someone quickly. Here is how to get help, what your warranty covers and how to keep your system at its best.',
  crumbs: [{ label: 'Support' }],
  actions: btn('Request service on WhatsApp', wa('Hello Softlogic Energy, I need service for my solar system.\nName:\nInstallation address:\nProblem:'), 'sun', 'whatsapp') + btn(`Call ${local}`, `tel:${site.contact.hotlineTel}`, 'ghost-light', 'phone'),
})}

${fixLab()}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Get help', title: 'Three ways to reach the service team' })}
    <div class="channels">
      <a class="channel" href="${links.portal}"${links.portalIsLive ? ' target="_blank" rel="noopener"' : ''}><span class="feature-ic">${icon('lock', 24)}</span><h3>Customer portal</h3><p>Raise a request and follow it until it is closed.</p><span class="more">${links.portalIsLive ? 'Sign in' : 'About the portal'} ${icon('arrow', 18)}</span></a>
      <a class="channel" href="${wa('Hello Softlogic Energy, I need service for my solar system.')}" target="_blank" rel="noopener"><span class="feature-ic">${icon('whatsapp', 24)}</span><h3>WhatsApp</h3><p>Send a message with a photo of the inverter screen.</p><span class="more">Message us ${icon('arrow', 18)}</span></a>
      <a class="channel" href="tel:${site.contact.hotlineTel}"><span class="feature-ic">${icon('phone', 24)}</span><h3>Hotline</h3><p>Speak to our team on ${local}.</p><span class="more">Call now ${icon('arrow', 18)}</span></a>
    </div>
    <p class="fine center">When you contact us, have your name, installation address and a short description of the problem ready.</p>
  </div>
</section>

<section class="sec sec-tint" id="warranty">
  <div class="wrap split">
    <div>
      ${sectionHead({ eyebrow: 'Warranty', title: '30 years of Softlogic cover' })}
      <p class="lead">Softlogic Energy systems carry a 30-year Softlogic warranty. The terms for each part of your system are written into your proposal and your agreement.</p>
      <p>Keep your agreement and invoice safe. You can also find your documents in the customer portal.</p>
    </div>
    <div class="table-wrap">
      <table class="spec">
        <thead><tr><th scope="col">Part of the system</th><th scope="col">What the cover relates to</th></tr></thead>
        <tbody>
          <tr><th scope="row">Solar panels</th><td>The product itself and its power output over time</td></tr>
          <tr><th scope="row">Inverter</th><td>Manufacturing defects in the inverter</td></tr>
          <tr><th scope="row">Battery</th><td>Manufacturing defects and retained capacity</td></tr>
          <tr><th scope="row">Installation</th><td>Workmanship: mounting, wiring and protection</td></tr>
        </tbody>
      </table>
      <p class="fine">The periods and conditions for each item are stated in your own agreement, which is the document that applies.</p>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Looking after your system', title: 'Simple habits that protect your generation' })}
    ${featureGrid([
      { icon: 'app', title: 'Check the app weekly', text: 'A sudden drop on a sunny day is the earliest sign that something needs attention.' },
      { icon: 'sun', title: 'Keep panels clean', text: 'Dust, leaves and bird droppings cut output. Rinse with plain water in the early morning or evening, never at midday.' },
      { icon: 'leaf', title: 'Watch for new shade', text: 'Trees grow and buildings go up. Tell us if part of the array is now shaded for some of the day.' },
      { icon: 'wrench', title: 'Have it inspected', text: 'A periodic inspection checks fixings, cables, connectors and protection devices.' },
      { icon: 'bolt', title: 'Leave the electrics to us', text: 'Never open the inverter or the DC isolators. Solar cables are live whenever the sun is up.' },
      { icon: 'doc', title: 'Keep your records', text: 'Your agreement, invoice and warranty details are needed for any claim. They are also in the portal.' },
    ])}
  </div>
</section>

<section class="sec sec-tint" id="faq">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Questions and answers', title: 'Answers to the questions we hear most' })}
    <div class="faq-groups">
      ${groups.map((g) => `<div class="faq-group"><h3>${g}</h3>${faq(allFaq.filter((f) => f.group === g))}</div>`).join('')}
    </div>
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'In the field', title: 'Systems we look after' })}
    ${photoStrip([['panel-care','Panels on a ridge roof by the coast'],['switchgear','Labelled switchgear and protection'],['inverter-bank','Sunways commercial inverters']])}
  </div>
</section>

${ctaBand({ title: 'Still need help?', text: 'Message or call us. A person from our service team will answer.' })}
`;

export default {
  slug: 'support.html',
  title: 'Solar Service, Warranty and Maintenance',
  crumb: 'Support',
  description: 'How to get service for your Softlogic Energy solar system, what the 30-year Softlogic warranty covers, care tips and answers to common questions.',
  schema: faqSchema(allFaq),
  body,
};
