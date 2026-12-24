import { site } from '../site.config.mjs';
import { icon, btn, links, sectionHead, pageHero, checks, featureGrid, photoStrip, ctaBand } from '../ui.mjs';
import { fleetLab } from '../labs.mjs';

const body = `
${pageHero({
  image: 'hills-array',
  eyebrow: 'About us',
  title: 'Clean, reliable and affordable energy for Sri Lanka',
  lead: 'Softlogic Energy is the solar and energy company of the Softlogic Group. We design, supply, install and maintain solar systems for homes and businesses across the island.',
  crumbs: [{ label: 'About' }],
  actions: btn('Talk to our team', 'contact.html', 'sun', 'arrow') + btn('See our projects', 'projects.html', 'ghost-light'),
})}

<section class="sec">
  <div class="wrap split">
    <div>
      ${sectionHead({ eyebrow: 'Who we are', title: 'A solar company with a group behind it' })}
      <p class="lead">Backed by the strength and reliability of the Softlogic Group, Softlogic Energy offers a full range of products and services for better, more sustainable energy.</p>
      <p>We are a customer-focused company. We use the group’s infrastructure to put expert teams beside you at every stage of your move to solar: the first estimate, the site visit, the installation, the grid connection and the years of service that follow.</p>
      <p>Our work covers solar photovoltaic systems, hybrid inverters and battery storage, and the wholesale supply of solar equipment to other installers.</p>
    </div>
    <dl class="stats">
      ${site.stats.map((s) => `<div><dt>${s.label}</dt><dd><span data-count="${s.value}">${s.value.toLocaleString('en-US')}</span><small>${s.suffix}</small></dd></div>`).join('')}
    </dl>
  </div>
</section>

<section class="sec sec-navy">
  <div class="wrap group on-navy">
    <div class="group-card">
      <p class="eyebrow on-dark">The Softlogic Group</p>
      <h2>From 12 people in 1991 to one of Sri Lanka’s leading groups</h2>
      <p>Softlogic Holdings PLC began as a software developer in 1991. Today it employs more than 8,000 people and holds leading positions in healthcare, retail, financial services, ICT, automobiles and leisure, working with well-known global brands.</p>
      <p>For a solar customer, that history matters. A system bought today will still be generating in the 2050s, and the company that installed it needs to be there too.</p>
      ${btn('Visit Softlogic Holdings', site.links.group, 'ghost-light', 'arrowUpRight')}
    </div>
    <ul class="sectors" aria-label="Softlogic Group sectors">
      ${[['Healthcare', 'shield'], ['Retail', 'card'], ['Financial services', 'chart'], ['ICT', 'app'], ['Automobiles', 'truck'], ['Leisure', 'hotel'], ['Energy', 'sun']].map(([n, ic]) => `<li${n === 'Energy' ? ' class="is-us"' : ''}>${icon(ic, 22)}<span>${n}</span></li>`).join('')}
    </ul>
  </div>
</section>

${fleetLab(10)}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'How we work', title: 'Four commitments to every customer' })}
    ${featureGrid([
      { icon: 'compass', title: 'Honest sizing', text: 'We recommend the system your bill and roof justify, and we show you the assumptions behind every figure.' },
      { icon: 'panel', title: 'Quality equipment', text: 'AE Solar and ELITE Solar panels, Sunways and MAXMO inverters and MAXMO batteries, installed to one standard.' },
      { icon: 'users', title: 'People who stay with you', text: 'One team from proposal to handover, and a service desk that knows your installation.' },
      { icon: 'leaf', title: 'A cleaner grid', text: 'Every unit generated on a roof is a unit that does not have to be generated from imported fuel.' },
    ], 4)}
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap split">
    <div>
      ${sectionHead({ eyebrow: 'What we do', title: 'The full solar service' })}
      <p class="lead">You can come to us for a complete system or for one part of it.</p>
      <div class="actions">${btn('Solar for homes', 'residential.html', 'outline', 'arrow')}${btn('Solar for business', 'commercial.html', 'outline', 'arrow')}</div>
    </div>
    ${checks([
      'Rooftop solar for homes',
      'Commercial and industrial solar plants',
      'Hybrid systems and battery storage',
      'Off-grid power for remote sites',
      'Service, inspection and maintenance',
      'Wholesale supply to installers and dealers',
      'Help with bank loans and instalment plans',
      'Grid connection applications',
    ], 'two-col card-list')}
  </div>
</section>

<section class="sec">
  <div class="wrap compare">
    <article>
      <span class="feature-ic">${icon('users', 24)}</span>
      <h3>Work with us</h3>
      <p>Engineers, technicians and sales consultants who want to build Sri Lanka’s solar future are welcome to get in touch. Group vacancies are listed on the Softlogic careers page.</p>
      ${btn('Softlogic careers', 'https://www.softlogic.lk/careers', 'outline', 'arrowUpRight')}
    </article>
    <article>
      <span class="feature-ic">${icon('handshake', 24)}</span>
      <h3>Partner with us</h3>
      <p>Installers and dealers can buy panels, inverters and batteries through Softlogic Energy Wholesale.</p>
      ${btn('Wholesale for installers', 'products.html#wholesale', 'outline', 'arrow')}
    </article>
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'On site', title: 'Our installations' })}
    ${photoStrip([['factory-aerial','Factory and office rooftop'],['raised-structure','Raised structure over a flat roof'],['tile-roof','Tile roof with flush rails']])}
  </div>
</section>

${ctaBand()}
`;

export default {
  slug: 'about.html',
  title: 'About Softlogic Energy, the Softlogic Group solar company',
  crumb: 'About',
  description: 'Softlogic Energy is the solar company of the Softlogic Group, designing, installing and maintaining solar systems for homes and businesses across Sri Lanka.',
  body,
};
