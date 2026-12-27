import { site } from '../site.config.mjs';
import { pageHero } from '../ui.mjs';

const body = `
${pageHero({
  eyebrow: 'Privacy',
  title: 'Privacy notice',
  lead: 'What this website does with your information, in plain words.',
  crumbs: [{ label: 'Privacy' }],
})}
<section class="sec">
  <div class="wrap prose">
    <h2>Information you send us</h2>
    <p>When you press send on the enquiry form, two things happen. Your details are put into a WhatsApp message or an email for you to send, and a copy is emailed to the ${site.legalName} sales team so that we can call you back if that message is not sent. The website itself keeps no copy. We use what you send to answer your enquiry, prepare a quotation and arrange a site visit.</p>
    <h2>The solar calculator</h2>
    <p>The calculator runs entirely in your browser. The bill amount you enter is not sent to us unless you choose to send your estimate by WhatsApp.</p>
    <h2>Cookies and tracking</h2>
    <p>This website uses the Meta Pixel, a tool from Meta (Facebook and Instagram). It sets cookies and tells Meta which pages were viewed and when an enquiry was sent, so that we can measure our advertising and show our adverts to people who have visited. It does not receive what you type into the enquiry form. You can limit this in your Facebook ad settings or by blocking third-party cookies in your browser.</p>
    <h2>The customer portal and the wholesale portal</h2>
    <p>The customer portal and the wholesale portal are separate services with their own sign-in. Information you give there is handled under the terms shown on those services.</p>
    <h2>Links to other websites</h2>
    <p>This website links to WhatsApp, Facebook, Google Maps and the Softlogic Holdings website. Those services have their own privacy policies.</p>
    <h2>Contact</h2>
    <p>If you have a question about your information, or want us to correct or remove details you have sent us, email <a href="mailto:${site.contact.email}">${site.contact.email}</a> or call ${site.contact.hotline}.</p>
  </div>
</section>
`;

export default {
  slug: 'privacy.html',
  crumb: 'Privacy',
  title: 'Privacy notice',
  description: 'How the Softlogic Energy website handles the information you send through the enquiry form and the solar calculator, and the advertising cookies it uses.',
  body,
};
