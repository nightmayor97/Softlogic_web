/**
 * Softlogic Energy website: one place for every fact, link and number.
 * Edit here, then run `node build.mjs` to regenerate the pages in /public.
 */
export const site = {
  name: 'Softlogic Energy',
  legalName: 'Softlogic Energy (Pvt) Ltd',
  tagline: 'Solar for homes and businesses across Sri Lanka',
  baseUrl: 'https://softlogicenergy.lk',

  // ── External tools ─────────────────────────────────────────────────────
  // Paste the live addresses here. While a value is empty, the site falls
  // back to its own page (calculator) or to a WhatsApp request (portal).
  links: {
    customerPortal: 'https://customer.softlogicenergy.lk/#/login',            // e.g. 'https://portal.softlogicenergy.lk'
    solarCalculator: 'https://softlogicenergy.lk/system/app/calc.php',           // e.g. 'https://calculator.softlogicenergy.lk'
    wholesale: 'https://wholesale.softlogicenergy.lk',
    facebook: 'https://www.facebook.com/softlogicenergy.lk',
    group: 'https://www.softlogic.lk/',
  },

  contact: {
    hotline: '+94 77 888 2452',
    hotlineTel: '+94778882452',
    whatsapp: '94778882452',
    email: 'info@softlogicenergy.com',
    address: ['Softlogic Holdings PLC', 'No. 14, De Fonseka Place', 'Colombo 05, Sri Lanka'],
  },

  // Headline figures shown across the site.
  stats: [
    { value: 1500, suffix: '+', label: 'Solar projects delivered' },
    { value: 10, suffix: ' MW+', label: 'Capacity installed' },
    { value: 30, suffix: ' years', label: 'Softlogic warranty cover' },
    { value: 60, suffix: ' months', label: '0% card instalments, up to' },
  ],

  clients: ['Ceytec Packing', 'Lanka Indian Oil', 'Softlogic Retail', 'ODEL PLC', 'Asiri Health'],

  // Featured projects. Add `image: 'assets/img/projects/file.jpg'` to show a photo.
  // Videos from the company Facebook page, shown on the home page.
  reels: [
    { title: 'Meet MAXMO', note: 'Hybrid inverter and battery that keep a home running through power cuts.', image: 'assets/img/fb/maxmo-home.jpg', url: 'https://www.facebook.com/reel/3043063842725046/', wide: true },
    { title: 'The right solar partner', note: 'Quality installation, flexible payment and a 30-year Softlogic warranty.', image: 'assets/img/fb/reel-partner.jpg', url: 'https://www.facebook.com/reel/1891944318666877/' },
    { title: 'Solar as a smart investment', note: 'In Sinhala: instalments, bank loans, the monitoring app and the warranty.', image: 'assets/img/fb/reel-investment.jpg', url: 'https://www.facebook.com/reel/1176047361637059/' },
    { title: 'Softlogic Energy Wholesale', note: 'For installers and dealers: price list, quotations and orders by phone.', image: 'assets/img/fb/reel-wholesale.jpg', url: 'https://www.facebook.com/reel/4701381173427021/' },
  ],
  projects: [
    { name: 'Industrial hub rooftop', type: 'Industrial', size: '300 kW', system: 'On-grid', place: 'Colombo', note: 'A factory rooftop array sized to the daytime machine load, cutting grid draw through working hours.' },
    { name: 'Hill-country residence', type: 'Residential', size: '15 kW', system: 'Hybrid', place: 'Kandy', note: 'Panels, hybrid inverter and battery storage that keep a large home running through evening peaks and power cuts.' },
    { name: 'Eco-resort power system', type: 'Hospitality', size: 'Off-grid', system: 'Off-grid', place: 'Southern Province', note: 'Solar and storage for a resort beyond easy reach of the grid, replacing diesel generation.' },
  ],

  // Quick estimator assumptions (shown to visitors as the basis of the estimate).
  estimator: {
    panelWatts: 580,
    kwhPerKwPerMonth: 110,       // conservative islandwide average
    sqftPerPanel: 25,
    ssclRate: 0.025,
    tariffLabel: 'domestic tariff effective 11 May 2026',
    // Domestic tariff, Rs. per kWh for a 30-day month.
    tariff: {
      low:  { upTo: 60,  blocks: [[30, 5], [60, 9]], fixed: [[30, 80], [60, 210]] },
      mid:  { upTo: 180, blocks: [[60, 14], [90, 20], [120, 28], [180, 44]], fixed: [[90, 400], [120, 1000], [180, 1500]] },
      high: { first180: 32.5, above: 100, fixed: 2500 },
    },
  },
};
