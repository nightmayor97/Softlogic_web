import { site } from '../site.config.mjs';
import { icon, btn, wa, links, sectionHead, pageHero, featureGrid, ctaBand } from '../ui.mjs';

const e = site.estimator;
const full = links.fullCalculator;

const body = `
${pageHero({
  image: 'coastal-home-2',
  eyebrow: 'Solar calculator',
  title: 'See what solar could save you',
  lead: 'Move the slider to your monthly electricity bill. The calculator works out how many units you use, the system that would cover them and what your bill could fall to.',
  crumbs: [{ label: 'Solar calculator' }],
  actions: full ? `<a class="btn btn-sun" href="${full}" target="_blank" rel="noopener"><span>Open the full solar calculator</span>${icon('arrowUpRight', 18)}</a><a class="btn btn-ghost-light" href="#quick"><span>Quick estimate below</span></a>` : '',
})}

<section class="sec calc-sec" id="quick">
  <div class="wrap">
    <form class="calc" data-estimator="full" onsubmit="return false" aria-label="Solar savings calculator">
      <div class="calc-in">
        <h2>Your home</h2>
        <div class="field">
          <div class="field-top"><label for="calc-bill">Monthly electricity bill</label><output for="calc-bill" data-out="bill">Rs. 25,000</output></div>
          <input id="calc-bill" type="range" min="5000" max="150000" step="1000" value="25000">
          <div class="est-scale" aria-hidden="true"><span>Rs. 5,000</span><span>Rs. 150,000</span></div>
          <p class="hint">Not sure? Use the average of your last three bills. We estimate you use <strong data-out="units">340 units</strong> a month.</p>
        </div>
        <div class="field">
          <div class="field-top"><label for="calc-cover">How much of your usage to cover</label><output for="calc-cover" data-out="cover">80%</output></div>
          <input id="calc-cover" type="range" min="40" max="100" step="5" value="80">
          <div class="est-scale" aria-hidden="true"><span>40%</span><span>100%</span></div>
          <p class="hint">Covering about 80% removes the most expensive units and keeps the system affordable.</p>
        </div>
        <fieldset class="field">
          <legend>Do you want backup during power cuts?</legend>
          <div class="seg">
            <label><input type="radio" name="calc-type" value="On-grid" checked><span>${icon('tower', 18)}No, on-grid</span></label>
            <label><input type="radio" name="calc-type" value="Hybrid with battery"><span>${icon('battery', 18)}Yes, hybrid</span></label>
          </div>
        </fieldset>
        <details class="basis">
          <summary>How this is calculated ${icon('plus', 18)}</summary>
          <ul>
            <li>Your units are worked back from your bill using the ${e.tariffLabel}, including the fixed charge and the 2.5% levy.</li>
            <li>Each kW of panels is taken to generate ${e.kwhPerKwPerMonth} units a month, a conservative islandwide average. Panels are ${e.panelWatts} W and need about ${e.sqftPerPanel} sq ft each.</li>
            <li>The saving assumes your solar units offset the units you would otherwise buy, through net metering or by using the power yourself.</li>
            <li>Under an export scheme that pays you for every unit instead, the income is worked out differently. Your proposal shows the figures for the scheme you join.</li>
          </ul>
        </details>
      </div>

      <div class="calc-out" aria-live="polite">
        <p class="eyebrow on-dark">Your estimate</p>
        <p class="calc-big"><span data-out="save">Rs. 24,800</span><small>estimated saving a month</small></p>
        <div class="bill-compare">
          <div><span>Bill today</span><i class="bc-now" style="width:100%"></i><b data-out="bill2">Rs. 25,000</b></div>
          <div><span>Bill after solar</span><i class="bc-after" data-bar="after" style="width:4%"></i><b data-out="after">Rs. 200</b></div>
        </div>
        <dl class="calc-grid">
          <div><dt>System size</dt><dd data-out="size">2.9 kW</dd></div>
          <div><dt>Panels</dt><dd data-out="panels">5 panels</dd></div>
          <div><dt>Generation</dt><dd data-out="gen">319 units a month</dd></div>
          <div><dt>Roof space</dt><dd data-out="roof">125 sq ft</dd></div>
          <div><dt>Saving a year</dt><dd data-out="year">Rs. 297,700</dd></div>
          <div><dt>Saving in 20 years</dt><dd data-out="twenty">Rs. 5.5 million</dd></div>
        </dl>
        <div class="calc-actions">
          <a class="btn btn-sun btn-block" data-wa-estimate href="${wa()}" target="_blank" rel="noopener">${icon('whatsapp', 18)}<span>Send this estimate and book a site visit</span></a>
          ${full ? `<a class="btn btn-ghost-light btn-block" href="${full}" target="_blank" rel="noopener"><span>Open the full solar calculator</span>${icon('arrowUpRight', 18)}</a>` : ''}
        </div>
        <p class="fine">Indicative only. The 20-year figure keeps today’s tariff and allows for 0.8% lower panel output each year. It does not include the cost of the system.</p>
      </div>
    </form>
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'What happens next', title: 'From an estimate to exact numbers' })}
    ${featureGrid([
      { icon: 'whatsapp', title: 'Send us your estimate', text: 'One tap sends your figures to our team on WhatsApp, so nobody has to ask you for them again.' },
      { icon: 'compass', title: 'Free site visit', text: 'An engineer checks the roof, the shading and your supply, and confirms the size that fits.' },
      { icon: 'doc', title: 'Full proposal', text: 'You get the price, the generation forecast, the 20-year return and your instalment options in writing.' },
    ])}
    <div class="actions center">
      ${btn('Financing options', 'financing.html', 'outline', 'arrow')}
      ${btn('Solar for homes', 'residential.html', 'quiet', 'arrow')}
    </div>
  </div>
</section>

${ctaBand({ title: 'Prefer to talk it through?', text: 'Call or message us with your monthly bill and your location. We will do the sums with you.' })}
`;

export default {
  slug: 'calculator.html',
  title: 'Solar Calculator Sri Lanka',
  crumb: 'Solar calculator',
  description: 'Enter your monthly electricity bill and see the solar system size you need and what you could save, using the current Sri Lankan domestic tariff. From Softlogic Energy.',
  body,
};
