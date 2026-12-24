import { site } from '../site.config.mjs';
import { billFromUnits } from '../calc.mjs';
import { icon, btn, wa, links, sectionHead, pageHero, checks, featureGrid, steps, photoStrip, ctaBand } from '../ui.mjs';
import { homeLab } from '../labs.mjs';

const e = site.estimator;
const rs = (n) => 'Rs. ' + (Math.round(n / 500) * 500).toLocaleString('en-US');
const systems = [
  { panels: 6, name: 'Starter home', who: 'Fans, lights, fridge, TV and a washing machine' },
  { panels: 9, name: 'Family home', who: 'One or two air conditioners and a water heater', popular: true },
  { panels: 18, name: 'Large home', who: 'Several air conditioners, a pool pump or an electric vehicle' },
].map((s) => {
  const kw = (s.panels * e.panelWatts) / 1000;
  const units = Math.round(kw * e.kwhPerKwPerMonth);
  return { ...s, kw, units, bill: rs(billFromUnits(units, e)), roof: s.panels * e.sqftPerPanel };
});

const stair = [
  ['0 to 180 units', e.tariff.high.first180, 32.5],
  ['Above 180 units', e.tariff.high.above, 100],
];

const aside = `
<figure class="tariff-card">
  <figcaption><p class="eyebrow">Why bills jump</p><h2>The price of a unit triples after 180</h2></figcaption>
  <div class="tariff-bars">
    ${stair.map(([label, rate, pct]) => `<div class="tariff-bar"><span class="bar" style="height:${pct}%"><b>Rs. ${rate.toFixed(2)}</b></span><small>${label}</small></div>`).join('')}
  </div>
  <p class="fine">Energy charge per unit for homes using more than 180 units a month, ${e.tariffLabel}. A fixed charge of Rs. ${e.tariff.high.fixed.toLocaleString('en-US')} and a 2.5% levy also apply.</p>
</figure>`;

const body = `
${pageHero({
  image: 'coastal-home',
  eyebrow: 'Solar for homes',
  title: 'Make your own power. Pay far less for the rest.',
  lead: 'A rooftop solar system covers most of what your home uses, so the expensive units never reach your bill. We size it to your household, install it in days and look after it for decades.',
  crumbs: [{ label: 'Solar for homes' }],
  actions: btn('Calculate my savings', links.calculator, 'sun', 'arrow') + btn('Book a free site visit', links.visit, 'ghost-light'),
  aside,
})}

${homeLab()}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Typical systems', title: 'Three sizes most homes choose', lead: 'These are starting points, not packages. Your proposal is sized after an engineer has seen your roof and your bills.' })}
    <div class="sys-grid">
      ${systems.map((s) => `
      <article class="sys${s.popular ? ' is-popular' : ''}">
        ${s.popular ? '<p class="sys-flag">Most common</p>' : ''}
        <p class="tag">${s.name}</p>
        <h3>${s.kw.toFixed(1)} kW <small>${s.panels} panels</small></h3>
        <p>${s.who}</p>
        <dl>
          <div><dt>Generates about</dt><dd>${s.units.toLocaleString('en-US')} units a month</dd></div>
          <div><dt>Suits a bill near</dt><dd>${s.bill}</dd></div>
          <div><dt>Roof space</dt><dd>${s.roof} sq ft</dd></div>
        </dl>
        ${btn('Get this size quoted', wa(`Hello Softlogic Energy, I would like a quotation for a ${s.kw.toFixed(1)} kW home solar system.`), s.popular ? 'primary' : 'outline', 'whatsapp')}
      </article>`).join('')}
    </div>
    <p class="fine center">Generation uses ${e.kwhPerKwPerMonth} units per kW per month, a conservative islandwide average, with ${e.panelWatts} W panels. Bills use the ${e.tariffLabel}.</p>
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'On-grid or hybrid', title: 'Choose how your home uses the sun' })}
    <div class="compare">
      <article>
        <span class="feature-ic">${icon('tower', 24)}</span>
        <h3>On-grid system</h3>
        <p>Panels and an inverter connected to the grid. The lowest cost way to cut your bill.</p>
        ${checks(['Runs your home during the day', 'Spare units go to the grid under your provider’s scheme', 'Fastest return on your money', 'Switches off during a power cut, for safety'])}
      </article>
      <article class="is-featured">
        <span class="feature-ic">${icon('battery', 24)}</span>
        <h3>Hybrid system with battery</h3>
        <p>Adds a MAXMO hybrid inverter and battery, so daytime solar carries into the night.</p>
        ${checks(['Everything an on-grid system does', 'Stored solar for the evening peak', 'Essential circuits stay on in a power cut', 'Less dependence on tariff changes'])}
        ${btn('More about battery and hybrid', 'battery-storage.html', 'outline', 'arrow')}
      </article>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'What you get', title: 'Everything is included, from design to service' })}
    ${featureGrid([
      { icon: 'compass', title: 'Design for your roof', text: 'Panel layout, shading check and generation forecast prepared by an engineer who has stood on your roof.' },
      { icon: 'panel', title: 'AE Solar and ELITE Solar panels', text: `${e.panelWatts} W class modules with high efficiency, so you need fewer panels for the same output.` },
      { icon: 'bolt', title: 'Inverter matched to the load', text: 'Sunways on-grid or MAXMO hybrid inverters, sized to your supply and the appliances you run.' },
      { icon: 'doc', title: 'Grid paperwork handled', text: 'We prepare your application to CEB or LECO and coordinate the inspection and meter change.' },
      { icon: 'app', title: 'Monitoring on your phone', text: 'See what you generate each hour and each month, and know at once if output drops.' },
      { icon: 'shield', title: '30-year Softlogic warranty', text: 'Long-term cover from a group that has served Sri Lankan households since 1991.' },
    ])}
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'How it goes', title: 'From your first call to a smaller bill' })}
    ${steps([
      { title: 'Estimate', text: 'Use the calculator or send us a photo of a recent bill on WhatsApp.' },
      { title: 'Free site visit', text: 'We measure the roof, check shading and your main panel, and talk through your usage.' },
      { title: 'Proposal and payment plan', text: 'A fixed price with the layout, equipment, forecast and instalment options.' },
      { title: 'Installation', text: 'Most homes take a few days on site. We test everything before handover.', time: 'A few days on site' },
      { title: 'Connection and handover', text: 'Your provider changes the meter, we set up your app and show you how to read it.' },
    ])}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="head-row">
      ${sectionHead({ eyebrow: 'Our work', title: 'Homes we have fitted' })}
      ${btn('See all projects', 'projects.html', 'outline', 'arrow')}
    </div>
    ${photoStrip([['c-pinto-2','Mr. Eraj Pinto’s home'],['c-chandrakumari-2','Mrs. K.D.P. Chandrakumari’s home'],['c-wijesinghe-2','M.B.P. Wijesinghe’s home']])}
  </div>
</section>

${ctaBand({ title: 'See what solar would do to your bill', text: 'The calculator takes a minute. A site visit is free and comes with a written proposal.' })}
`;

export default {
  slug: 'residential.html',
  service: { name: 'Home solar system installation', description: 'Design, supply, installation and maintenance of on-grid and hybrid rooftop solar systems for homes in Sri Lanka.' },
  title: 'Home Solar Systems in Sri Lanka',
  crumb: 'Solar for homes',
  description: 'Rooftop solar for Sri Lankan homes from Softlogic Energy. On-grid and hybrid systems, 0% card instalments up to 60 months, 30-year Softlogic warranty and monitoring on your phone.',
  body,
};
