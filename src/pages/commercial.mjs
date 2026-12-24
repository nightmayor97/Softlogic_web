import { icon, btn, wa, links, sectionHead, pageHero, checks, featureGrid, steps, photoStrip, ctaBand } from '../ui.mjs';
import { loadLab } from '../labs.mjs';

const sectors = [
  { icon: 'factory', title: 'Factories and plants', text: 'Large roofs and steady daytime loads make manufacturing the strongest case for solar. We design around your machine schedule and maximum demand.' },
  { icon: 'building', title: 'Offices and retail', text: 'Air conditioning and lighting peak when the sun does. Rooftop and car park arrays take the edge off the day rate.' },
  { icon: 'hotel', title: 'Hotels and resorts', text: 'Around-the-clock loads suit solar with storage. Off-grid and hybrid designs replace diesel at remote properties.' },
  { icon: 'truck', title: 'Warehouses and cold stores', text: 'Wide sheet roofs with little shading. Lightweight mounting protects the roof and keeps the warranty on the sheeting.' },
];

const aside = `
<div class="kpi-card">
  <p class="eyebrow">What a study covers</p>
  <ul>
    <li>${icon('chart', 20)}<span><strong>Load profile</strong>12 months of bills and interval data where you have it</span></li>
    <li>${icon('compass', 20)}<span><strong>Roof survey</strong>Structure, orientation, shading and usable area</span></li>
    <li>${icon('sun', 20)}<span><strong>Yield forecast</strong>Month-by-month generation for your location</span></li>
    <li>${icon('doc', 20)}<span><strong>Financial case</strong>Cost, savings, payback and cash flow under each finance option</span></li>
  </ul>
</div>`;

const body = `
${pageHero({
  image: 'factory-aerial',
  eyebrow: 'Solar for business',
  title: 'Fix a large part of your energy cost for 25 years',
  lead: 'Daytime tariffs are the biggest line on most industrial and commercial electricity bills. A rooftop plant generates through exactly those hours. We engineer, build and maintain it, and your finance team sees the numbers before you commit.',
  crumbs: [{ label: 'Solar for business' }],
  actions: btn('Request a feasibility study', wa('Hello Softlogic Energy, we would like a solar feasibility study for our business premises.'), 'sun', 'arrow') + btn('Talk to our team', 'contact.html', 'ghost-light'),
  aside,
})}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Who we work with', title: 'Built around how your site uses power' })}
    ${featureGrid(sectors, 4)}
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap split">
    <div>
      ${sectionHead({ eyebrow: 'Why companies choose us', title: 'An engineering contractor with a group balance sheet' })}
      <p class="lead">A commercial plant is a 25-year asset. Your board will ask who stands behind it. Softlogic Energy is part of Softlogic Holdings PLC, a listed Sri Lankan group with more than 8,000 employees.</p>
      ${btn('About Softlogic Energy', 'about.html', 'outline', 'arrow')}
    </div>
    ${checks([
      'Design, supply, installation and commissioning under one contract',
      'Structural review of the roof before any panel goes up',
      'AE Solar and ELITE Solar panels and Sunways inverters with manufacturer warranties',
      'Protection, earthing and metering to utility standards',
      'Work planned around your shifts, with site safety plans',
      'Remote monitoring with generation reports for your finance team',
      'Planned maintenance and cleaning contracts',
      'Guidance on leasing and project finance',
    ], 'two-col card-list')}
  </div>
</section>

${loadLab()}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'System types', title: 'The right arrangement for the site' })}
    ${featureGrid([
      { icon: 'tower', title: 'On-grid rooftop', text: 'The standard for factories and offices. Solar meets the daytime load first and the grid supplies the balance.' },
      { icon: 'battery', title: 'Hybrid with storage', text: 'Batteries shift solar into the evening peak, trim maximum demand and carry critical loads through outages.' },
      { icon: 'leaf', title: 'Off-grid and diesel offset', text: 'For remote sites and resorts. Solar and storage cut generator hours, fuel deliveries and noise.' },
    ])}
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Delivery', title: 'How a commercial project runs' })}
    ${steps([
      { title: 'Feasibility study', text: 'We review your bills and roof and give you a sizing, yield and payback report. There is no charge.' },
      { title: 'Detailed design', text: 'Structural checks, single-line diagram, equipment schedule and a fixed commercial offer.' },
      { title: 'Approvals', text: 'We prepare the utility application and the documents your lender or lessor needs.' },
      { title: 'Construction', text: 'Phased installation around your operations, with a named project engineer on site.' },
      { title: 'Commissioning and O&M', text: 'Testing, handover, staff training and a maintenance plan with monitored performance.' },
    ])}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="head-row">
      ${sectionHead({ eyebrow: 'Our work', title: 'Business rooftops we have built' })}
      ${btn('See all projects', 'projects.html', 'outline', 'arrow')}
    </div>
    ${photoStrip([['factory-aerial','Factory and office rooftop'],['inverter-bank','Commercial inverters'],['hills-array','Large sheet-roof array']])}
  </div>
</section>

${ctaBand({ title: 'Send us a recent bill and we will size your plant', text: 'A feasibility study costs nothing and gives your management a clear payback figure to decide on.' })}
`;

export default {
  slug: 'commercial.html',
  service: { name: 'Commercial and industrial solar installation', description: 'Feasibility study, engineering, installation and maintenance of rooftop solar plants for factories, offices, hotels and warehouses in Sri Lanka.' },
  title: 'Commercial and Industrial Solar in Sri Lanka',
  crumb: 'Solar for business',
  description: 'Rooftop solar plants for factories, offices, hotels and warehouses in Sri Lanka. Feasibility study, engineering, installation and maintenance from Softlogic Energy, part of Softlogic Holdings PLC.',
  body,
};
