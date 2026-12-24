import { icon, btn, wa, links, sectionHead, pageHero, checks, featureGrid, photoStrip, ctaBand } from '../ui.mjs';
import { cutLab } from '../labs.mjs';

const hours = [
  ['6 am', 10, 0, 'grid'], ['8 am', 45, 20, 'solar'], ['10 am', 85, 60, 'solar'], ['Noon', 100, 90, 'solar'], ['2 pm', 90, 100, 'solar'],
  ['4 pm', 55, 100, 'solar'], ['6 pm', 10, 85, 'batt'], ['8 pm', 0, 55, 'batt'], ['10 pm', 0, 30, 'batt'],
];

const aside = `
<figure class="day-card">
  <figcaption><p class="eyebrow">A day with a battery</p><h2>Charge at noon, use at night</h2></figcaption>
  <div class="day-chart" role="img" aria-label="Chart showing solar output peaking at noon while the battery charges, then the battery supplying the home in the evening">
    ${hours.map(([t, s, b]) => `<div><span class="d-solar" style="height:${s}%"></span><span class="d-batt" style="height:${b}%"></span><small>${t}</small></div>`).join('')}
  </div>
  <p class="legend"><span class="k-solar"></span>Solar output<span class="k-batt"></span>Battery charge</p>
</figure>`;

const body = `
${pageHero({
  image: 'home-inverter',
  eyebrow: 'Battery and hybrid',
  title: 'Keep the lights on when the grid goes off',
  lead: 'A MAXMO hybrid inverter and battery store the solar you make by day. Your home runs on it in the evening, and your essential circuits keep going through a power cut.',
  crumbs: [{ label: 'Battery and hybrid' }],
  actions: btn('Get a hybrid quote', wa('Hello Softlogic Energy, I would like a quotation for a MAXMO hybrid solar system with battery.'), 'sun', 'whatsapp') + btn('Calculate my savings', links.calculator, 'ghost-light'),
  aside,
})}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Why add storage', title: 'Three things a battery does for you' })}
    ${featureGrid([
      { icon: 'bolt', title: 'Power through outages', text: 'When the grid fails, the inverter switches your chosen circuits to the battery. Lights, fans, the fridge, the router and the TV stay on.' },
      { icon: 'sun', title: 'Use your own solar at night', text: 'Instead of sending midday surplus to the grid, you store it and use it during the evening, when households use the most.' },
      { icon: 'chart', title: 'Protection from tariff changes', text: 'The more of your own power you use, the less a change in tariffs or export rates affects you.' },
    ])}
    <a class="film" href="https://www.facebook.com/reel/3043063842725046/" target="_blank" rel="noopener">
      <img src="assets/img/fb/maxmo-home.jpg" alt="Illustration from the MAXMO film: a family home with rooftop solar, a MAXMO battery on the wall and an electric car charging" loading="lazy" width="960" height="540">
      <span class="reel-play" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.500v13l11-6.500z"/></svg></span>
      <span class="reel-cap"><strong>Watch the MAXMO film</strong><small>On our Facebook page</small></span>
    </a>
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap split">
    <div>
      ${sectionHead({ eyebrow: 'MAXMO', title: 'The hybrid inverter and battery from Softlogic Energy' })}
      <p class="lead">MAXMO pairs a hybrid inverter with battery storage in one matched system. Your roof makes the power by day, the battery stores it, and your home keeps running at night and through power cuts.</p>
      <div class="actions">${btn('See products', 'products.html', 'outline', 'arrow')}</div>
    </div>
    ${checks([
      'Hybrid inverter and battery designed to work together',
      'Automatic changeover when the grid fails',
      'Backup for the circuits you choose',
      'Charges from solar first, and from the grid if you want',
      'Monitoring of solar, battery and grid in one app',
      'Covered by Softlogic Energy service islandwide',
    ], 'card-list')}
  </div>
</section>

${cutLab()}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Sizing a battery', title: 'How much storage do you need?', lead: 'Storage is sized to what you want to keep running and for how long. Your engineer works this out with you. As a guide:' })}
    <div class="table-wrap">
      <table class="spec">
        <thead><tr><th scope="col">What you want</th><th scope="col">Typical backup load</th><th scope="col">What it keeps running</th></tr></thead>
        <tbody>
          <tr><th scope="row">Essentials through a power cut</th><td>Under 1 kW</td><td>Lights, fans, fridge, router, TV and phone charging</td></tr>
          <tr><th scope="row">Comfortable evenings</th><td>1 to 3 kW</td><td>The essentials plus a bedroom air conditioner or a water pump</td></tr>
          <tr><th scope="row">Most of the home overnight</th><td>3 kW and above</td><td>Several rooms, kitchen appliances and longer running hours</td></tr>
        </tbody>
      </table>
    </div>
    <p class="fine">Running time depends on battery capacity and what is switched on. Heavy loads such as electric ovens and water heaters are usually left off the backup circuits.</p>
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Already have solar?', title: 'Add storage to an existing system' })}
    <div class="compare">
      <article>
        <span class="feature-ic">${icon('plus', 24)}</span>
        <h3>Upgrade an on-grid system</h3>
        <p>In many cases a hybrid inverter and battery can be added to panels you already own. We inspect the existing system and tell you what can be reused.</p>
        ${btn('Ask about an upgrade', wa('Hello Softlogic Energy, I already have solar and would like to add a battery.'), 'outline', 'whatsapp')}
      </article>
      <article>
        <span class="feature-ic">${icon('home', 24)}</span>
        <h3>Start with hybrid</h3>
        <p>Building new or going solar for the first time? Installing hybrid from day one costs less than converting later.</p>
        ${btn('Solar for homes', 'residential.html', 'outline', 'arrow')}
      </article>
    </div>
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Installed', title: 'Inverters on site' })}
    ${photoStrip([['home-inverter','Sunways inverter at a home entrance'],['inverter-bank','Sunways inverters at a business'],['switchgear','Protection and switchgear']])}
  </div>
</section>

${ctaBand({ title: 'Tell us what you want to keep running', text: 'We will size the battery to your home and show you what it adds to the price and to your savings.' })}
`;

export default {
  slug: 'battery-storage.html',
  service: { name: 'Hybrid solar and battery storage installation', description: 'Hybrid inverters and battery storage that store daytime solar and keep essential circuits running through power cuts.' },
  title: 'Hybrid Solar and Battery Storage in Sri Lanka',
  crumb: 'Battery and hybrid',
  description: 'MAXMO hybrid inverters and batteries from Softlogic Energy store daytime solar for the evening and keep essential circuits running through power cuts.',
  body,
};
