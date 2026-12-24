import { site } from '../site.config.mjs';
import { icon, btn, wa, links, sectionHead, pageHero, checks, ctaBand } from '../ui.mjs';
import { rayLab } from '../labs.mjs';

const e = site.estimator;
const products = [
  { id: 'panels', icon: 'panel', image: 'assets/img/projects/hills-array.jpg', alt: 'Rows of solar panels on a large roof, with forested hills behind', tag: 'Solar panels', title: 'AE Solar and ELITE Solar panels', text: `High-efficiency ${e.panelWatts} W class panels from Tier-1 manufacturers. More power from each panel means fewer panels, less roof and less mounting for the same system size.`,
    specs: [['Power class', `${e.panelWatts} W`], ['Module efficiency', 'About 22%'], ['Space per panel', `About ${e.sqftPerPanel} sq ft`], ['Built for', 'Heat, humidity and coastal air']] },
  { id: 'inverters', icon: 'bolt', image: 'assets/img/projects/home-inverter.jpg', alt: 'A Sunways inverter and isolators mounted on the outside wall of a home', tag: 'Inverters', title: 'Sunways and MAXMO inverters', text: 'The inverter turns the panels’ direct current into the power your home uses, and decides where each unit goes. Our inverter brands are Sunways and MAXMO: Sunways for on-grid systems and MAXMO for hybrid systems with a battery, each matched to your supply.',
    specs: [['Types', 'On-grid string, hybrid'], ['Supply', 'Single-phase and three-phase'], ['Monitoring', 'Built in, by phone app'], ['Brands', 'Sunways, MAXMO']] },
  { id: 'batteries', icon: 'battery', image: 'assets/img/fb/maxmo-home.jpg', alt: 'Illustration from the MAXMO film: a family home with rooftop solar, a MAXMO battery on the wall and an electric car charging', tag: 'Battery storage', title: 'MAXMO battery storage', text: 'Battery storage paired with the MAXMO hybrid inverter. It holds your midday surplus for the evening and supplies your essential circuits when the grid fails.',
    specs: [['Works with', 'MAXMO hybrid inverter'], ['Changeover', 'Automatic on grid failure'], ['Charging', 'Solar first, grid optional'], ['Expandable', 'Ask your engineer']] },
  { id: 'mounting', icon: 'wrench', image: 'assets/img/projects/structure-underside.jpg', alt: 'The steel structure and tidy cabling underneath a raised solar array', tag: 'Mounting and protection', title: 'Structure, cabling and protection', text: 'What you do not see matters as much as the panels. Corrosion-resistant mounting for tile, sheet and concrete roofs, solar-rated DC cable, surge protection, isolators and proper earthing.',
    specs: [['Roof types', 'Tile, sheet, concrete'], ['Mounting', 'Corrosion-resistant rails and clamps'], ['Protection', 'DC and AC surge protection'], ['Safety', 'Isolators and earthing to standard']] },
  { id: 'monitoring', icon: 'app', tag: 'Monitoring', title: 'Monitoring app', text: 'Every system is set up with remote monitoring. See today’s generation, compare months and years, and get told when something needs attention. Our service team can see the same data.',
    specs: [['Access', 'Phone app'], ['Shows', 'Live output and history'], ['Hybrid systems', 'Solar, battery and grid'], ['Set up', 'Included at handover']] },
];

const body = `
${pageHero({
  image: 'inverter-bank',
  eyebrow: 'Products',
  title: 'Equipment chosen to last on a Sri Lankan roof',
  lead: 'A solar system works outdoors every day for decades. We use AE Solar and ELITE Solar panels, Sunways inverters and MAXMO hybrid systems, and we back the whole installation with a 30-year Softlogic warranty.',
  crumbs: [{ label: 'Products' }],
  actions: btn('Ask for a quotation', wa('Hello Softlogic Energy, I would like a quotation for a solar system.'), 'sun', 'whatsapp') + btn('Wholesale for installers', '#wholesale', 'ghost-light'),
})}

${rayLab()}

<nav class="subnav" aria-label="Product categories"><div class="wrap">${products.map((p) => `<a href="#${p.id}">${icon(p.icon, 18)}${p.tag}</a>`).join('')}</div></nav>

<section class="sec">
  <div class="wrap prod-list">
    ${products.map((p, i) => `
    <article class="prod${i % 2 ? ' flip' : ''}" id="${p.id}">
      ${p.image ? `<div class="prod-art has-photo"><img src="${p.image}" alt="${p.alt}" loading="lazy"></div>` : `<div class="prod-art" aria-hidden="true"><span class="prod-ic">${icon(p.icon, 72)}</span></div>`}
      <div class="prod-body">
        <p class="tag">${p.tag}</p>
        <h2>${p.title}</h2>
        <p>${p.text}</p>
        <dl class="spec-list">${p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      </div>
    </article>`).join('')}
    <p class="fine">Exact models, ratings and warranty terms depend on your system and are listed in your proposal.</p>
  </div>
</section>

<section class="sec sec-navy" id="wholesale">
  <div class="wrap fin">
    <div>
      ${sectionHead({ eyebrow: 'For installers and dealers', title: 'Softlogic Energy Wholesale', lead: 'Solar panels, inverters and battery storage at trade prices. See the price list, request a quotation and confirm your order from your phone.' })}
      <div class="actions">
        ${btn('Open the wholesale portal', site.links.wholesale, 'sun', 'arrowUpRight')}
        ${btn('Become a dealer', wa('Hello Softlogic Energy, I am a solar installer and would like a wholesale account.'), 'ghost-light', 'whatsapp')}
      </div>
    </div>
    ${checks(['Panels, inverters and batteries in stock', 'Current price list online', 'Quotations and order confirmation by phone', 'Sign-in details sent by SMS once you are registered'], 'on-dark card-list')}
  </div>
</section>

${ctaBand()}
`;

export default {
  slug: 'products.html',
  title: 'Solar Panels, Inverters and Batteries in Sri Lanka',
  crumb: 'Products',
  description: 'AE Solar and ELITE Solar panels, Sunways and MAXMO inverters, battery storage, mounting and monitoring from Softlogic Energy. Wholesale supply for solar installers.',
  body,
};
