import { icon, btn, wa, links, sectionHead, pageHero, checks, steps, ctaBand } from '../ui.mjs';
import { payLab } from '../labs.mjs';

const aside = `
<form class="est-card loan" data-loan aria-labelledby="loan-title" onsubmit="return false">
  <p class="eyebrow">Instalment calculator</p>
  <h2 id="loan-title">What would the monthly payment be?</h2>
  <label for="loan-amount">Amount to finance (Rs.)</label>
  <input id="loan-amount" type="number" inputmode="numeric" min="50000" step="10000" value="800000">
  <div class="row">
    <div><label for="loan-months">Period</label>
      <select id="loan-months"><option value="12">12 months</option><option value="24">24 months</option><option value="36">36 months</option><option value="48">48 months</option><option value="60" selected>60 months</option><option value="84">84 months</option></select></div>
    <div><label for="loan-rate">Interest a year (%)</label>
      <input id="loan-rate" type="number" inputmode="decimal" min="0" max="40" step="0.25" value="0"></div>
  </div>
  <dl class="est-out two">
    <div class="good"><dt>Monthly instalment</dt><dd data-out="emi">Rs. 13,333</dd></div>
    <div><dt>Total repaid</dt><dd data-out="total">Rs. 800,000</dd></div>
  </dl>
  <p class="fine">Set the interest to 0% for a card instalment plan, or enter your bank’s rate for a loan. Fees and eligibility are set by your bank.</p>
</form>`;

const body = `
${pageHero({
  image: 'green-roof-home',
  eyebrow: 'Financing',
  title: 'Let the savings pay the instalments',
  lead: 'You do not need the full amount in hand to go solar. Spread the cost over months or years, and use what you save on electricity to cover the payments.',
  crumbs: [{ label: 'Financing' }],
  actions: btn('Ask about a payment plan', wa('Hello Softlogic Energy, I would like to know about payment plans for a solar system.'), 'sun', 'whatsapp'),
  aside,
})}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Ways to pay', title: 'Choose what suits your budget' })}
    <div class="pay-grid">
      <article class="pay is-featured">
        <p class="pay-big">0%</p>
        <h3>Credit card instalments</h3>
        <p>Interest-free instalment plans for up to 60 months on selected credit cards. The simplest way to spread the cost.</p>
        ${checks(['No interest for the plan period', 'Up to 60 months', 'Quick to arrange at the time of purchase'])}
      </article>
      <article class="pay">
        <p class="pay-big">${icon('building', 40)}</p>
        <h3>Bank loans</h3>
        <p>Several Sri Lankan banks offer loans for rooftop solar. We give you the quotation, system design and generation forecast they ask for.</p>
        ${checks(['Longer repayment periods', 'Documents prepared for your bank', 'Suits larger home systems'])}
      </article>
      <article class="pay">
        <p class="pay-big">${icon('handshake', 40)}</p>
        <h3>Business finance</h3>
        <p>For commercial rooftops we help you compare outright purchase with leasing and project finance, using your own cash flow.</p>
        ${checks(['Payback and cash flow modelling', 'Support with lender documents', 'Options discussed at feasibility stage'])}
      </article>
    </div>
    <div class="offer">
      <img src="assets/img/fb/hnb-offer.jpg" alt="Softlogic Energy and HNB Credit Cards: 0% interest for up to 24 months" loading="lazy" width="900" height="900">
      <div>
        <p class="eyebrow">Bank partner</p>
        <h3>0% for up to 24 months with HNB credit cards</h3>
        <p>Softlogic Energy has partnered with Hatton National Bank. HNB credit cardholders can pay for a solar system in interest-free instalments for up to 24 months, and HNB also offers dedicated solar financing.</p>
        ${checks(['Interest-free instalments on HNB credit cards', 'Dedicated HNB solar financing', 'Subject to HNB eligibility, terms and conditions'])}
        <div class="actions">${btn('Ask about the HNB plan', wa('Hello Softlogic Energy, I would like to know more about the HNB credit card instalment plan for solar.'), 'primary', 'whatsapp')}</div>
        <p class="fine">The offer period is shown on the notice. Ask us whether it is still running.</p>
      </div>
    </div>
    <p class="fine center">Card plans depend on your card issuer and current offers. Loans are subject to your bank’s approval, rates and fees. Ask us which banks and cards are included at present.</p>
  </div>
</section>

${payLab()}

<section class="sec sec-tint">
  <div class="wrap split">
    <div>
      ${sectionHead({ eyebrow: 'A worked example', title: 'When the saving is bigger than the instalment' })}
      <p class="lead">Take a home paying about Rs. 25,000 a month for electricity. A system of around 3 kW can remove most of that bill. Spread over 60 months, the instalment on a system of this size is commonly smaller than the saving.</p>
      <p>Put your own bill into the calculator, then try the instalment calculator at the top of this page with the price from your proposal.</p>
      <div class="actions">${btn('Open the solar calculator', links.calculator, 'primary', 'arrow')}</div>
    </div>
    <div class="balance" aria-hidden="true">
      <div class="bal-row"><span>Electricity bill today</span><i style="width:100%" class="b-bill"></i></div>
      <div class="bal-row"><span>Instalment on your system</span><i style="width:58%" class="b-emi"></i></div>
      <div class="bal-row"><span>Bill after solar</span><i style="width:8%" class="b-after"></i></div>
      <p class="fine">Illustration only. Your figures depend on your bill, your system and your payment plan.</p>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'How it works', title: 'Arranging finance in four steps' })}
    ${steps([
      { title: 'Get your proposal', text: 'After the free site visit you receive a fixed price for your system.' },
      { title: 'Pick a plan', text: 'Choose a card instalment plan or a bank loan. We explain what each costs in total.' },
      { title: 'We prepare the papers', text: 'Quotation, technical details and forecast, in the form your bank or card issuer needs.' },
      { title: 'Installation goes ahead', text: 'Once the plan is approved we schedule the installation. Your savings start when the system is switched on.' },
    ])}
  </div>
</section>

${ctaBand({ title: 'Find the plan that fits your budget', text: 'Tell us your monthly bill and how you would like to pay. We will come back with a proposal and the instalment figures.' })}
`;

export default {
  slug: 'financing.html',
  title: 'Solar Financing and Loans in Sri Lanka',
  crumb: 'Financing',
  description: 'Pay for solar with 0% credit card instalments for up to 60 months or a bank loan. Softlogic Energy prepares the documents your bank needs. Try the instalment calculator.',
  body,
};
