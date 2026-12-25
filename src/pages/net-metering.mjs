import { site } from '../site.config.mjs';
import { btn, wa, links, sectionHead, pageHero, faq, faqSchema, ctaBand } from '../ui.mjs';
import { related } from '../guide.mjs';

const perKw = site.estimator.kwhPerKwPerMonth;

const questions = [
  { q: 'What is net metering in Sri Lanka?', a: 'Net metering lets you offset the electricity you buy with the solar electricity you send to the grid. Your meter records both directions, and you are billed only for the difference. If you export more than you use, the extra units are carried forward as credit. You are not paid money for them.' },
  { q: 'What is Net Accounting?', a: 'Under Net Accounting you are billed for the difference in the same way, but if you export more units than you use, the surplus is paid to you in money at a fixed rate per unit set in your agreement with CEB or LECO.' },
  { q: 'What is Net Plus?', a: 'Under Net Plus, your solar system and your own consumption are metered separately. Every unit your system generates is sold to the grid at the agreed rate, and you continue to pay your normal electricity bill for what you use.' },
  { q: 'Which scheme is best for a home?', a: 'It depends on how much electricity you use and how large a system your roof can hold. Households that mainly want a lower bill usually match the system to their own use. Households with a large roof and low use may earn more by exporting. We compare the options for your bill during the site visit.' },
  { q: 'How big a system do I need?', a: `As a guide, each kilowatt of solar generates about ${perKw} units a month in Sri Lanka. A home that uses 300 units a month needs a system of about ${Math.ceil(300 / perKw)} kW. The solar calculator works this out from your bill.` },
  { q: 'Who approves the grid connection?', a: 'Your electricity provider, CEB or LECO, approves the connection, installs the export meter and signs the agreement with you. We prepare and submit the application and the technical documents on your behalf.' },
  { q: 'What is the rate paid per unit?', a: 'The rate for exported units is set by the government and the electricity providers, and it has changed several times. The rate that applies to you is the one in force when your agreement is signed. We state the current rate in your proposal, so you are not relying on an old figure.' },
];

const body = `
${pageHero({
  image: 'tile-roof',
  eyebrow: 'Solar guide',
  title: 'Net metering, Net Accounting and Net Plus explained',
  lead: 'Sri Lanka has three ways to connect a rooftop solar system to the grid. This guide explains how each one works and how to choose.',
  crumbs: [{ label: 'Solar guides', href: 'guides.html' }, { label: 'Net metering' }],
  actions: btn('Calculate my savings', links.calculator, 'sun', 'arrow') + btn('Ask a consultant', wa('Hello Softlogic Energy, which solar scheme suits my home?'), 'ghost-light', 'whatsapp'),
})}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'The three schemes', title: 'How each scheme treats the power you generate' })}
    <div class="table-scroll">
      <table class="scheme-table">
        <thead><tr><th scope="col">Scheme</th><th scope="col">What happens to your solar units</th><th scope="col">Surplus units</th><th scope="col">Suits</th></tr></thead>
        <tbody>
          <tr><th scope="row">Net metering</th><td>Offset against the units you buy from the grid</td><td>Carried forward as credit, not paid in money</td><td>Homes and businesses that want a lower bill</td></tr>
          <tr><th scope="row">Net Accounting</th><td>Offset against the units you buy from the grid</td><td>Paid to you in money at the agreed rate</td><td>Roofs that can generate more than the building uses</td></tr>
          <tr><th scope="row">Net Plus</th><td>All sold to the grid, metered separately from your use</td><td>Every unit is paid at the agreed rate</td><td>Large roofs used mainly to earn income</td></tr>
        </tbody>
      </table>
    </div>
    <p class="note">Which schemes are open to new connections, and the rate paid per unit, are decided by the government, CEB and LECO. We confirm what applies on the day we prepare your proposal.</p>
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Questions', title: 'What people ask about the schemes' })}
    ${faq(questions)}
  </div>
</section>

${related('net-metering.html')}
${ctaBand()}
`;

export default {
  slug: 'net-metering.html',
  title: 'Net Metering, Net Accounting and Net Plus in Sri Lanka',
  crumb: 'Net metering guide',
  description: 'How net metering, Net Accounting and Net Plus work for rooftop solar in Sri Lanka, how they differ, and how to choose the right scheme for your home or business.',
  schema: faqSchema(questions),
  body,
};
