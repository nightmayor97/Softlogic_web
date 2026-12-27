/**
 * Softlogic Energy website: one place for every fact, link and number.
 * Edit here, then run `node build.mjs` to regenerate the pages in /public.
 */
export const site = {
  name: 'Softlogic Energy',
  // Meta (Facebook) Pixel for ad measurement. Set to '' to switch it off.
  metaPixel: '4154135371385359',
  legalName: 'Softlogic Energy Solutions (Pvt) Ltd',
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
    instagram: 'https://www.instagram.com/softlogic.energy/',
    group: 'https://www.softlogic.lk/',
  },

  contact: {
    hotline: '+94 11 222 2255',
    whatsappDisplay: '+94 77 888 2452',
    hotlineTel: '+94112222255',
    whatsapp: '94778882452',
    email: 'info@softlogicenergy.lk',
    address: ['Zam Gems Building, Levels 07 & 08', 'No. 52, Ananda Coomaraswamy Mawatha', 'Colombo 03, Sri Lanka'],
  },

  // Headline figures shown across the site.
  stats: [
    { value: 1500, suffix: '+', label: 'Solar projects delivered' },
    { value: 10, suffix: ' MW+', label: 'Capacity installed' },
    { value: 30, suffix: ' years', label: 'Softlogic warranty cover' },
    { value: 60, suffix: ' months', label: '0% card instalments, up to' },
  ],

  clients: ["People's Bank", 'Lanka IOC', 'Melwire Rolling', 'Ceytec Packing', 'Softlogic Retail', 'ODEL PLC', 'Asiri Health'],

  // Featured projects. Add `image: 'assets/img/projects/file.jpg'` to show a photo.
  // Videos from the company Facebook page, shown on the home page.
  reels: [
    { title: 'Meet MAXMO', note: 'Hybrid inverter and battery that keep a home running through power cuts.', image: 'assets/img/fb/maxmo-home.jpg', url: 'https://www.facebook.com/reel/3043063842725046/', wide: true },
    { title: 'The right solar partner', note: 'Quality installation, flexible payment and a 30-year Softlogic warranty.', image: 'assets/img/fb/reel-partner.jpg', url: 'https://www.facebook.com/reel/1891944318666877/' },
    { title: 'Solar as a smart investment', note: 'In Sinhala: instalments, bank loans, the monitoring app and the warranty.', image: 'assets/img/fb/reel-investment.jpg', url: 'https://www.facebook.com/reel/1176047361637059/' },
    { title: 'Softlogic Energy Wholesale', note: 'For installers and dealers: price list, quotations and orders by phone.', image: 'assets/img/fb/reel-wholesale.jpg', url: 'https://www.facebook.com/reel/4701381173427021/' },
  ],
  // Installation photos. Captions describe only what the photo shows; add a
  // place or system size to `note` once confirmed. `feature: true` shows it on the home page.
  projects: [
    { image: 'factory-aerial', type: 'Business', name: 'Factory and office rooftop', note: 'Panels across the main roof of a working industrial site.', feature: true },
    { image: 'coastal-home', type: 'Homes', name: 'Home by the sea', note: 'A tile-roof array a short walk from the beach.', feature: true },
    { image: 'hills-array', type: 'Business', name: 'Large rooftop array', note: 'Rows of panels across a wide sheet roof in the hills.', feature: true },
    { image: 'c-pinto', type: 'Homes', name: 'Mr. Eraj Pinto', note: 'A full array on a tile roof among coconut palms.' },
    { image: 'c-chandrakumari', type: 'Homes', name: 'Mrs. K.D.P. Chandrakumari', note: 'Panels across a town-house roof, set on raised rails.' },
    { image: 'c-manamperi', type: 'Homes', name: 'Mr. K. Manamperi', note: 'Two roof faces covered edge to edge.' },
    { image: 'c-wijesinghe', type: 'Homes', name: 'M.B.P. Wijesinghe', note: 'Eight panels on a sheet roof in a garden suburb.' },
    { image: 'green-roof-home', type: 'Homes', name: 'Town house', note: 'A compact array fitted to a sheet roof on a tight plot.' },
    { image: 'inverter-bank', type: 'Equipment', name: 'Sunways commercial inverters', note: 'Three inverters with labelled cabling under a weather cover.' },
    { image: 'raised-structure-2', type: 'Homes', name: 'Raised structure on a flat roof', note: 'A steel frame carries the panels and keeps the slab usable.' },
    { image: 'village-home', type: 'Homes', name: 'Family home', note: 'Panels on two roof faces to catch morning and afternoon sun.' },
    { image: 'campus', type: 'Business', name: 'Campus buildings', note: 'Arrays on the tiled roofs of several buildings on one site.' },
    { image: 'home-inverter', type: 'Equipment', name: 'Sunways home inverter', note: 'Inverter and isolators mounted neatly beside the entrance.' },
    { image: 'city-rooftop', type: 'Business', name: 'City rooftop', note: 'Making use of a small roof between taller buildings.' },
    { image: 'tile-roof', type: 'Homes', name: 'Clay tile roof', note: 'Panels fixed on rails above a clay tile roof.' },
    { image: 'coastal-home-2', type: 'Homes', name: 'Coastal rooftop', note: 'A second view of a seafront installation.' },
    { image: 'raised-structure', type: 'Homes', name: 'Rooftop canopy', note: 'A raised array that also shades the roof terrace.' },
    { image: 'switchgear', type: 'Equipment', name: 'Switchgear', note: 'Breakers and surge protection inside a commercial panel.' },
    { image: 'panel-care', type: 'Homes', name: 'After-sales visit', note: 'A service visit to a seafront roof.' },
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
