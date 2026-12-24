import { site } from '../site.config.mjs';
import { icon, btn, wa, links, sectionHead, pageHero, featureGrid, steps, ctaBand } from '../ui.mjs';

const live = links.portalIsLive;
const signIn = live
  ? btn('Sign in to the portal', site.links.customerPortal, 'sun', 'lock')
  : btn('Request portal access', wa('Hello Softlogic Energy, I am a customer and would like access to the customer portal.'), 'sun', 'whatsapp');

const aside = `
<div class="portal-mock" aria-hidden="true">
  <div class="pm-bar"><span></span><span></span><span></span><em>Customer portal</em></div>
  <div class="pm-body">
    <p class="pm-hello">Welcome back</p>
    <div class="pm-status"><span>Your project</span><strong>Installation scheduled</strong><div class="pm-track"><i></i><i></i><i class="now"></i><i></i><i></i></div></div>
    <ul>
      <li>${icon('doc', 18)}<span>Proposal and agreement</span><em>View</em></li>
      <li>${icon('shield', 18)}<span>Warranty certificate</span><em>View</em></li>
      <li>${icon('wrench', 18)}<span>Request service</span><em>Open</em></li>
    </ul>
  </div>
</div>`;

const body = `
${pageHero({
  image: 'village-home',
  eyebrow: 'Customer portal',
  title: 'Your solar system, in one place',
  lead: 'The customer portal is for Softlogic Energy customers. Follow your installation, keep your documents to hand and reach our service team without waiting on the phone.',
  crumbs: [{ label: 'Customer portal' }],
  actions: signIn + btn('Portal help', '#help', 'ghost-light'),
  aside,
})}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'What you can do', title: 'Everything about your system, without the phone calls' })}
    ${featureGrid([
      { icon: 'clock', title: 'Follow your project', text: 'See which stage your installation has reached, from site visit to grid connection, and what happens next.' },
      { icon: 'doc', title: 'Find your documents', text: 'Your proposal, agreement and invoices are kept together, ready when your bank or electricity provider asks for them.' },
      { icon: 'shield', title: 'Check your warranty', text: 'See what is covered and until when, for the panels, the inverter and the battery.' },
      { icon: 'wrench', title: 'Request service', text: 'Report a problem or book an inspection, and follow the request until it is closed.' },
      { icon: 'users', title: 'Keep your details current', text: 'Update your phone number and contact details so we can always reach you about your system.' },
      { icon: 'phone', title: 'Reach the right team', text: 'Your message goes to the people who know your installation, not to a general inbox.' },
    ])}
  </div>
</section>

<section class="sec sec-tint" id="help">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Getting started', title: 'How to sign in for the first time' })}
    ${steps([
      { title: 'Become a customer', text: 'Portal access is set up for you when your order is confirmed.' },
      { title: 'Receive your sign-in details', text: 'We send them to the mobile number on your agreement.' },
      { title: 'Sign in', text: 'Open the portal on your phone or computer and sign in. Keep your details private.' },
      { title: 'Need help?', text: `Call ${site.contact.hotline.replace('+94 ', '0')} or message us on WhatsApp and we will get you in.` },
    ])}
    <div class="actions center">
      ${signIn.replace('btn-sun', 'btn-primary')}
      ${btn('Get help on WhatsApp', wa('Hello Softlogic Energy, I need help signing in to the customer portal.'), 'outline', 'whatsapp')}
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap compare">
    <article>
      <span class="feature-ic">${icon('calculator', 24)}</span>
      <h3>Not a customer yet?</h3>
      <p>Start with the solar calculator. It shows the system size you need and what it could save, in about a minute.</p>
      ${btn('Open the solar calculator', links.calculator, 'outline', 'arrow')}
    </article>
    <article>
      <span class="feature-ic">${icon('truck', 24)}</span>
      <h3>Installer or dealer?</h3>
      <p>Trade customers use the wholesale portal for the price list, quotations and orders.</p>
      ${btn('Open the wholesale portal', site.links.wholesale, 'outline', 'arrowUpRight')}
    </article>
  </div>
</section>

${ctaBand({ title: 'Need something the portal does not cover?', text: 'Our service team is a call or a message away.' })}
`;

export default {
  slug: 'customer-portal.html',
  title: 'Customer portal sign-in',
  crumb: 'Customer portal',
  description: 'The Softlogic Energy customer portal. Follow your solar installation, find your documents and warranty details, and request service.',
  body,
};
