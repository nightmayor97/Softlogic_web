// Interactive "labs": one hands-on tool per page. Markup only; behaviour is in public/assets/js/labs.js.
// Every figure a lab shows is a typical value for illustration and is labelled as such on the page.
import { icon, sectionHead } from './ui.mjs';

const lab = (id, head, body) => `
<section class="sec sec-navy lab-sec" id="${id}">
  <div class="wrap">
    ${sectionHead(head)}
    ${body}
  </div>
</section>`;

// Typical monthly use per appliance, kWh. Editable here.
const appliances = [
  ['Lights and fans', 45, true], ['Fridge', 40, true], ['TV and Wi-Fi', 20, true], ['Rice cooker and kettle', 25, true],
  ['Washing machine', 12, false], ['Water pump', 15, false], ['Iron', 10, false], ['Water heater', 60, false], ['Electric vehicle', 150, false],
];

export const homeLab = () => lab('build-your-home', {
  eyebrow: 'Try it', title: 'Switch on your home and watch the roof fill up',
  lead: 'Tap what your household runs. The roof shows how many panels it takes to cover it.',
}, `
    <div class="lab" data-lab="home">
      <div class="lab-controls">
        <div class="lab-toggles">
          ${appliances.map(([n, k, on]) => `<button type="button" class="lab-tog" data-kwh="${k}" aria-pressed="${on}">${n}<small>${k} units</small></button>`).join('')}
        </div>
        <div class="lab-step"><span>Air conditioners<small>120 units each</small></span>
          <div><button type="button" data-ac="-1" aria-label="Fewer air conditioners">−</button><output data-ac-n>0</output><button type="button" data-ac="1" aria-label="More air conditioners">+</button></div>
        </div>
      </div>
      <div class="lab-out">
        <svg class="lab-roof" viewBox="0 0 400 250" role="img" aria-label="House with solar panels on the roof">
          <path class="roof-sky" d="M0 0h400v250H0z"/>
          <path class="roof-body" d="M60 150h280v90H60z"/>
          <path class="roof-top" d="M30 150 110 40h180l80 110z"/>
          <g data-panels></g>
          <g class="roof-win"><rect x="90" y="175" width="46" height="40" rx="4"/><rect x="177" y="175" width="46" height="65" rx="4"/><rect x="264" y="175" width="46" height="40" rx="4"/></g>
        </svg>
        <dl class="lab-stats">
          <div><dt>Monthly use</dt><dd data-o="units">0 units</dd></div>
          <div><dt>Bill without solar</dt><dd data-o="bill">Rs. 0</dd></div>
          <div class="hot"><dt>Roof to cover it</dt><dd data-o="sys">0 kW</dd></div>
        </dl>
        <a class="btn btn-sun" data-o="wa" target="_blank" rel="noopener" href="#">${icon('whatsapp', 18)}<span>Send this home to an engineer</span></a>
        <p class="lab-note">Typical monthly use per appliance, for illustration. Your bill and a site visit set the real size.</p>
      </div>
    </div>`);

const loads = [
  ['LED lights', 60, true], ['Three fans', 180, true], ['Fridge', 120, true], ['Wi-Fi and TV', 120, true],
  ['Laptop and phones', 100, false], ['Water pump', 200, false], ['One inverter air conditioner', 900, false],
];

export const cutLab = () => lab('power-cut', {
  eyebrow: 'Try it', title: 'Cut the power and see how long the lights stay on',
  lead: 'Choose what stays running and drag the battery size. The clock shows when it would run out if the cut started at 6 pm.',
}, `
    <div class="lab" data-lab="cut">
      <div class="lab-controls">
        <div class="lab-toggles">
          ${loads.map(([n, w, on]) => `<button type="button" class="lab-tog" data-w="${w}" aria-pressed="${on}">${n}<small>${w} W</small></button>`).join('')}
        </div>
        <label class="lab-range"><span>Battery size <output data-o="size">10 kWh</output></span>
          <input type="range" min="5" max="20" step="2.5" value="10" data-size></label>
      </div>
      <div class="lab-out">
        <div class="cut-batt" aria-hidden="true"><i data-fill></i><b data-o="hrs">0 h</b></div>
        <div class="cut-line" aria-hidden="true"><i data-bar></i><span>6 pm</span><span>Midnight</span><span>6 am</span></div>
        <dl class="lab-stats">
          <div><dt>Running load</dt><dd data-o="load">0 W</dd></div>
          <div class="hot"><dt>Backup lasts</dt><dd data-o="hours">0 hours</dd></div>
          <div><dt>Runs until</dt><dd data-o="until">–</dd></div>
        </dl>
        <p class="lab-note">Indicative. Assumes a full battery with 90% usable and steady average loads. Battery sizes offered are confirmed in your proposal.</p>
      </div>
    </div>`);

export const loadLab = () => lab('load-match', {
  eyebrow: 'Try it', title: 'Lay your working day over the sun',
  lead: 'Pick the site closest to yours and size the plant. The chart shows how much of your day the roof would carry directly.',
}, `
    <div class="lab" data-lab="load">
      <div class="lab-controls">
        <div class="lab-toggles lab-radio" role="group" aria-label="Type of site">
          ${[['factory', 'Factory, day shift'], ['office', 'Office'], ['hotel', 'Hotel'], ['cold', 'Cold store or supermarket']].map(([k, n], i) => `<button type="button" class="lab-tog" data-site="${k}" aria-pressed="${i === 0}">${n}</button>`).join('')}
        </div>
        <label class="lab-range"><span>Solar plant size <output data-o="pct">80% of peak load</output></span>
          <input type="range" min="20" max="140" step="5" value="80" data-pct></label>
        <ul class="lab-key"><li class="k-load">Your load</li><li class="k-sun">Solar output</li><li class="k-met">Met directly by solar</li></ul>
      </div>
      <div class="lab-out">
        <svg class="lab-chart" viewBox="0 0 480 240" role="img" aria-label="Load and solar output over 24 hours">
          <g class="ch-grid"><path d="M30 200H470M30 140H470M30 80H470M30 20H470"/></g>
          <path class="ch-met" data-met/><path class="ch-sun" data-sun/><path class="ch-load" data-load/>
          <g class="ch-x"><text x="30" y="225">12 am</text><text x="140" y="225" text-anchor="middle">6 am</text><text x="250" y="225" text-anchor="middle">Noon</text><text x="360" y="225" text-anchor="middle">6 pm</text><text x="470" y="225" text-anchor="end">12 am</text></g>
        </svg>
        <dl class="lab-stats">
          <div class="hot"><dt>Of your day’s energy</dt><dd data-o="met">0%</dd></div>
          <div><dt>Solar used on site</dt><dd data-o="used">0%</dd></div>
          <div><dt>Surplus to export or store</dt><dd data-o="spare">0%</dd></div>
        </dl>
        <p class="lab-note">Illustrative load shapes on a clear day, not your data. The free feasibility study uses your own bills and interval readings.</p>
      </div>
    </div>`);

const faults = [
  ['Generation is lower than usual', ['Look at the weather first. A run of cloudy or rainy days lowers output and it recovers on its own.', 'Check the panels for dust, leaves or bird droppings, and for new shade from a tree or building.', 'Compare with the same month last year in the app, not with last month.']],
  ['The inverter shows a fault or a red light', ['Write down the fault code or take a photo of the screen.', 'Do not open the inverter or touch the wiring.', 'If you smell burning or see damage, switch off the solar isolator and call the hotline straight away.']],
  ['The app shows the system offline', ['Check that your home Wi-Fi is working. The system keeps generating while the app is offline.', 'If the router or its password changed, the data logger needs to be reconnected.', 'Restart the router, wait ten minutes and look again.']],
  ['No power during a power cut', ['An on-grid system switches off during a cut. This is a safety rule that protects people working on the lines.', 'On a hybrid system, check the battery charge level in the app.', 'Only the backup circuits chosen at installation stay on. Other sockets go off as normal.']],
  ['The bill is higher than expected', ['Check whether something new is running, such as an air conditioner or a water heater.', 'Compare the generation in the app with the export units printed on the bill.', 'Look at the number of days in the billing period. A longer period gives a bigger bill.']],
];

export const fixLab = () => lab('diagnose', {
  eyebrow: 'Try it', title: 'Tell us the symptom and get the first checks',
  lead: 'Pick what you are seeing. You get three things to check, then one tap sends the details to the service team.',
}, `
    <div class="lab lab-fix" data-lab="fix">
      <div class="lab-controls">
        <div class="lab-toggles lab-radio lab-col" role="group" aria-label="Symptom">
          ${faults.map(([n], i) => `<button type="button" class="lab-tog" data-fix="${i}" aria-pressed="${i === 0}">${n}</button>`).join('')}
        </div>
      </div>
      <div class="lab-out">
        ${faults.map(([n, steps], i) => `<div class="fix-panel" data-fix-panel="${i}" data-name="${n}"${i ? ' hidden' : ''}><h3>${n}</h3><ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>`).join('')}
        <a class="btn btn-sun" data-o="wa" target="_blank" rel="noopener" href="#">${icon('whatsapp', 18)}<span>Send this to the service team</span></a>
        <p class="lab-note">General first checks. They do not replace an inspection by a technician.</p>
      </div>
    </div>`);
