import { site } from '../site.config.mjs';
import { icon, btn, wa, links, sectionHead, pageHero } from '../ui.mjs';
import { roofLab } from '../labs.mjs';

const c = site.contact;
const local = c.hotline.replace('+94 ', '0');
const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.address.join(', '));

const body = `
${pageHero({
  image: 'city-rooftop',
  eyebrow: 'Contact',
  title: 'Talk to a solar consultant',
  lead: 'Ask a question, request a quotation or book a free site visit. Message us on WhatsApp for the quickest reply.',
  crumbs: [{ label: 'Contact' }],
})}

<section class="sec">
  <div class="wrap">
    <div class="channels four">
      <a class="channel" href="${wa()}" target="_blank" rel="noopener"><span class="feature-ic">${icon('whatsapp', 24)}</span><h2>WhatsApp</h2><p>${c.whatsappDisplay}</p><span class="more">Start a chat ${icon('arrow', 18)}</span></a>
      <a class="channel" href="tel:${c.hotlineTel}"><span class="feature-ic">${icon('phone', 24)}</span><h2>Hotline</h2><p>${local}</p><span class="more">Call now ${icon('arrow', 18)}</span></a>
      <a class="channel" href="mailto:${c.email}"><span class="feature-ic">${icon('mail', 24)}</span><h2>Email</h2><p>${c.email}</p><span class="more">Write to us ${icon('arrow', 18)}</span></a>
      <a class="channel" href="${site.links.facebook}" target="_blank" rel="noopener"><span class="feature-ic">${icon('facebook', 24)}</span><h2>Facebook</h2><p>@softlogicenergy.lk</p><span class="more">Visit our page ${icon('arrow', 18)}</span></a>
    </div>
  </div>
</section>

${roofLab()}

<section class="sec sec-tint" id="enquiry">
  <div class="wrap contact-grid">
    <form class="form" data-enquiry novalidate>
      <p class="eyebrow">Free site visit</p>
      <h2>Tell us about your property</h2>
      <p class="form-lead">Fill in what you can. Your message opens in WhatsApp or your email app, ready to send. A copy also reaches our sales team by email, so we can call you back.</p>
      <div class="row">
        <div class="f"><label for="f-name">Your name</label><input id="f-name" name="name" type="text" autocomplete="name" required></div>
        <div class="f"><label for="f-phone">Phone number</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="07X XXX XXXX" required></div>
      </div>
      <div class="row">
        <div class="f"><label for="f-city">City or town</label><input id="f-city" name="city" type="text" autocomplete="address-level2" required></div>
        <div class="f"><label for="f-type">Property</label>
          <select id="f-type" name="type"><option>Home</option><option>Business or office</option><option>Factory or warehouse</option><option>Hotel or resort</option><option>Other</option></select></div>
      </div>
      <div class="row">
        <div class="f"><label for="f-bill">Monthly electricity bill (Rs.)</label><input id="f-bill" name="bill" type="number" inputmode="numeric" min="0" step="500" placeholder="25000"></div>
        <div class="f"><label for="f-system">Interested in</label>
          <select id="f-system" name="system"><option>Not sure yet</option><option>On-grid solar</option><option>Hybrid solar with battery</option><option>Adding a battery to existing solar</option><option>Service for an existing system</option><option>Wholesale supply</option></select></div>
      </div>
      <div class="f"><label for="f-msg">Anything else we should know? <span class="opt">Optional</span></label><textarea id="f-msg" name="message" rows="3"></textarea></div>
      <p class="hp" aria-hidden="true"><label>Leave this empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
      <p class="form-error" role="alert" hidden>Please add your name, phone number and city so we can reach you.</p>
      <div class="actions">
        <button type="submit" class="btn btn-primary" data-send="whatsapp">${icon('whatsapp', 18)}<span>Send on WhatsApp</span></button>
        <button type="submit" class="btn btn-outline" data-send="email">${icon('mail', 18)}<span>Send by email</span></button>
      </div>
    </form>

    <aside class="contact-side">
      <div class="side-card">
        <h2>Head office</h2>
        <address>${icon('pin', 20)}<span>${c.address.join('<br>')}</span></address>
        ${btn('Open in Google Maps', map, 'outline', 'arrowUpRight')}
      </div>
      <div class="side-card">
        <h2>Already a customer?</h2>
        <p>Use the customer portal to follow your project, find your documents or request service.</p>
        ${btn(links.portalIsLive ? 'Sign in to the portal' : 'Customer portal', links.portal, 'outline', 'lock')}
      </div>
      <div class="side-card">
        <h2>Installer or dealer?</h2>
        <p>Trade prices and quotations are on the wholesale portal.</p>
        ${btn('Wholesale portal', site.links.wholesale, 'outline', 'arrowUpRight')}
      </div>
    </aside>
  </div>
</section>
`;

export default {
  slug: 'contact.html',
  title: 'Contact Softlogic Energy: free solar site visit',
  crumb: 'Contact',
  description: 'Contact Softlogic Energy for a free solar site visit and quotation. WhatsApp +94 77 888 2452, call +94 11 222 2255, or email info@softlogicenergy.lk.',
  body,
};
