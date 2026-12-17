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

// ---- Products: follow one ray of sunlight through the system ----
const stops = [
  ['sun', 'Sunlight', 'Sri Lanka sits close to the equator, so the sun is strong all year round. That light is the fuel, and it is free.', '', ''],
  ['panel', 'Panels', 'Cells in the panel turn light into direct current electricity. Nothing moves and nothing burns.', '#panels', 'See our panels'],
  ['bolt', 'Inverter', 'The inverter turns direct current into the alternating current your building uses. Our inverter brands are Sunways and MAXMO.', '#inverters', 'See our inverters'],
  ['battery', 'Battery', 'On a hybrid system, power you do not use straight away charges the battery for the evening and for power cuts.', '#batteries', 'See battery storage'],
  ['home', 'Your building', 'Your appliances use the solar power first. Anything extra goes out to the grid, and the grid fills in when you need more.', '#mounting', 'See how it is fixed to the roof'],
  ['app', 'The app', 'The monitoring app shows what the system is generating, so a drop is noticed early.', '#monitoring', 'See monitoring'],
];

export const rayLab = () => lab('follow-the-ray', {
  eyebrow: 'Try it', title: 'Follow one ray of sunlight through the system',
  lead: 'Tap each stop, or press play, to see what every piece of equipment does with the light.',
}, `
    <div class="lab lab-ray" data-lab="ray">
      <div class="ray-track">
        <div class="ray-line" aria-hidden="true"><i data-ray-fill></i><b data-ray-dot></b></div>
        <div class="ray-stops" role="group" aria-label="Stops along the system">
          ${stops.map(([ic, n], i) => `<button type="button" class="ray-stop" data-ray="${i}" aria-pressed="${i === 0}"><span>${icon(ic, 24)}</span>${n}</button>`).join('')}
        </div>
      </div>
      <div class="lab-out">
        ${stops.map(([, n, t, href, label], i) => `<div class="fix-panel" data-ray-panel="${i}"${i ? ' hidden' : ''}><p class="ray-n">Stop ${i + 1} of ${stops.length}</p><h3>${n}</h3><p>${t}</p>${href ? `<p><a class="ray-link" href="${href}">${label} ${icon('arrow', 16)}</a></p>` : ''}</div>`).join('')}
        <div class="ray-ctl"><button type="button" class="btn btn-sun" data-ray-play><span>Play the journey</span></button><button type="button" class="btn btn-quiet" data-ray-next><span>Next stop</span></button></div>
      </div>
    </div>`);

// ---- Financing: watch the system pay itself off ----
export const payLab = () => lab('payback', {
  eyebrow: 'Try it', title: 'Watch the system pay itself off, month by month',
  lead: 'Enter your bill and the price from your quotation. Each dot is one month of the next ten years.',
}, `
    <div class="lab" data-lab="pay">
      <div class="lab-controls">
        <label class="lab-range"><span>Monthly electricity bill <output data-o="bill">Rs. 25,000</output></span>
          <input type="range" min="5000" max="150000" step="1000" value="25000" data-bill></label>
        <label class="lab-field"><span>System price from your quotation (Rs.)</span>
          <input type="number" inputmode="numeric" min="100000" step="50000" value="800000" data-price></label>
        <ul class="lab-key"><li class="k-sun">Months paying the system back</li><li class="k-leaf">Months of saving after that</li></ul>
      </div>
      <div class="lab-out">
        <div class="pay-dots" data-dots aria-hidden="true"></div>
        <dl class="lab-stats">
          <div><dt>Estimated saving</dt><dd data-o="save">Rs. 0 a month</dd></div>
          <div class="hot"><dt>Pays for itself in</dt><dd data-o="back">–</dd></div>
          <div><dt>Ahead after 10 years</dt><dd data-o="ahead">–</dd></div>
        </dl>
        <p class="lab-note">Estimate only. The price shown is an example until you enter your own. Assumes today’s domestic tariff and the same electricity use every month, with no finance cost.</p>
      </div>
    </div>`);

// ---- About: what the installed rooftops are doing right now ----
export const fleetLab = (mw) => lab('right-now', {
  eyebrow: 'Right now', title: 'What our rooftops are doing while you read this',
  lead: `An estimate for the ${mw} MW and more that we have installed, following the sun over Sri Lanka at this moment.`,
}, `
    <div class="lab lab-fleet" data-lab="fleet" data-mw="${mw}">
      <div class="fleet-big"><p data-o="state">Generating now</p><strong data-o="now">0 kW</strong><span>estimated output at this moment</span></div>
      <div class="lab-out">
        <dl class="lab-stats">
          <div class="hot"><dt>Since you opened this page</dt><dd data-o="since">0 units</dd></div>
          <div><dt>Today so far</dt><dd data-o="today">0 units</dd></div>
          <div><dt>Homes that could run for a month on it</dt><dd data-o="homes">0</dd></div>
        </dl>
        <p class="lab-note">Estimate, not meter readings. Based on ${mw} MW installed and an average day of 3.7 units per kW. A home is counted at 150 units a month.</p>
      </div>
    </div>`);

// ---- Contact: describe the roof in a few taps ----
const chipRow = (group, label, items) => `
        <div class="roof-q"><p>${label}</p><div class="lab-toggles lab-radio" data-group="${group}" role="group" aria-label="${label}">
          ${items.map((n) => `<button type="button" class="lab-tog" aria-pressed="false">${n}</button>`).join('')}
        </div></div>`;

export const roofLab = () => lab('describe-your-roof', {
  eyebrow: 'Try it', title: 'Describe your roof in four taps',
  lead: 'No tape measure needed. Tell us what the roof is like and which way it faces, and the engineer arrives prepared.',
}, `
    <div class="lab" data-lab="roof">
      <div class="lab-controls">
        ${chipRow('type', 'What is the roof made of?', ['Clay tile', 'Metal or asbestos sheet', 'Concrete slab', 'Open land, no roof'])}
        ${chipRow('shade', 'How much shade falls on it?', ['None', 'A little, morning or evening', 'A lot'])}
        ${chipRow('floors', 'How many floors?', ['One', 'Two', 'Three or more'])}
      </div>
      <div class="lab-out">
        <p class="roof-ask">Which way does the roof face? Turn the needle.</p>
        <div class="compass" data-group="face" role="group" aria-label="Direction the roof faces">
          <i class="needle" data-needle aria-hidden="true"></i>
          ${['North', 'North-east', 'East', 'South-east', 'South', 'South-west', 'West', 'North-west'].map((d, i) => `<button type="button" class="lab-tog" style="--a:${i * 45}deg" aria-pressed="false" aria-label="${d}" data-dir="${d}">${d.split('-').map((w) => w[0].toUpperCase()).join('')}</button>`).join('')}
        </div>
        <p class="roof-sum" data-o="sum" aria-live="polite">Tap the answers and your roof description builds here.</p>
        <a class="btn btn-sun" data-o="wa" target="_blank" rel="noopener" href="#">${icon('whatsapp', 18)}<span>Send my roof to an engineer</span></a>
        <p class="lab-note">Any direction can work in Sri Lanka. The engineer confirms the layout at the free site visit.</p>
      </div>
    </div>`);
