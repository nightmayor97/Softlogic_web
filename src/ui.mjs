// Small building blocks shared by every page.
import { site } from './site.config.mjs';

const P = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
  building: '<path d="M4 20V8l7-4v16"/><path d="M11 20V10l9 3v7"/><path d="M2.5 20h19M7 10.5v.01M7 14v.01M15 14.5v.01M15 17.5v.01"/>',
  battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21.5 10.5v3M7 10v4M10.5 10v4M14 10v4"/>',
  bolt: '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3 8 7.5 9.5 4.5-1.500 7.5-4.900 7.500-9.500V6z"/><path d="m9 12 2.200 2.200L15.500 10"/>',
  card: '<rect x="2.500" y="5" width="19" height="14" rx="2.500"/><path d="M2.500 10h19M6.500 15h4"/>',
  phone: '<path d="M6.600 3.500h3l1.500 4-2 1.500a12 12 0 0 0 5.900 5.900l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A17 17 0 0 1 4.600 5.700a2 2 0 0 1 2-2.200z"/>',
  mail: '<rect x="2.500" y="5" width="19" height="14" rx="2.500"/><path d="m3.500 7 8.500 6.500L20.500 7"/>',
  pin: '<path d="M12 21.500s7-6.300 7-11.500a7 7 0 1 0-14 0c0 5.200 7 11.500 7 11.500z"/><circle cx="12" cy="10" r="2.500"/>',
  arrow: '<path d="M4.500 12h15M13.500 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8.500 7H17v8.500"/>',
  check: '<path d="m4.500 12.500 5 5L19.500 7"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="m7.500 15 3.500-4 3 2.500L19 8"/>',
  app: '<rect x="6.500" y="2.500" width="11" height="19" rx="2.500"/><path d="M10.500 18.500h3M9.500 13l1.800-2.500 1.700 1.500 1.500-2.500"/>',
  wrench: '<path d="M14.500 6.500a4 4 0 0 0-5.300 5.300L3.500 17.500l3 3 5.700-5.700a4 4 0 0 0 5.300-5.300L15 12l-3-3z"/>',
  leaf: '<path d="M5 19c0-8 5-13 15-14-.500 9.500-5.500 15-13 14.500"/><path d="M5 19c2-4 5-7 9.500-9"/>',
  users: '<circle cx="9" cy="8.500" r="3.200"/><path d="M3 19.500c.600-3.400 3-5.200 6-5.200s5.400 1.800 6 5.200"/><path d="M15.500 5.700a3.200 3.200 0 0 1 0 5.700M17.500 14.800c1.900.700 3.100 2.300 3.500 4.700"/>',
  calculator: '<rect x="5" y="2.500" width="14" height="19" rx="2.500"/><path d="M8.500 6.500h7v3h-7zM8.500 13.500v.01M12 13.500v.01M15.500 13.500v.01M8.500 17v.01M12 17v.01M15.500 17v.01"/>',
  lock: '<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>',
  clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
  tower: '<path d="M9 21 12 3l3 18M7 9h10M5.500 13h13M9.800 16.500h4.400"/>',
  panel: '<path d="M5.500 5h13l3 13h-19z"/><path d="M12 5v13M4 11.500h16M9 5l-1.500 13M15 5l1.500 13"/>',
  doc: '<path d="M7 3h7l4.500 4.500V21H7z"/><path d="M14 3v5h4.500M9.500 13h6M9.500 16.500h6"/>',
  compass: '<circle cx="12" cy="12" r="8.500"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>',
  truck: '<path d="M2.500 6.500h11v9.500h-11zM13.500 10h4l3 3v3h-7"/><circle cx="7" cy="17.500" r="1.800"/><circle cx="17" cy="17.500" r="1.800"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevron: '<path d="m6.500 9.500 5.500 5.500 5.500-5.500"/>',
  globe: '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c2.500 2.800 2.500 14.200 0 17M12 3.500c-2.500 2.800-2.500 14.200 0 17"/>',
  factory: '<path d="M3 20V10l5 3V10l5 3V5h4l1 15z"/><path d="M2.500 20h19"/>',
  hotel: '<path d="M4 20V5h10v15M14 10h6v10M2.500 20h19M7.500 8.500v.01M10.500 8.500v.01M7.500 12v.01M10.500 12v.01M7.500 15.500v.01M10.500 15.500v.01M17 13.500v.01M17 16.500v.01"/>',
  handshake: '<path d="m3 12 4-4 4 1 2-1 4 0 4 4-3 3"/><path d="m7 16 2.500 2.500 2-1 1.500 1.500 2-1.500 3-2.500M11 9l-2.500 3 2 1.500 2.500-2 3.500 3"/>',
};
const SOLID = {
  whatsapp: '<path d="M12 2.200a9.700 9.700 0 0 0-8.300 14.800L2.300 21.800l4.900-1.300A9.700 9.700 0 1 0 12 2.200zm0 1.800a7.900 7.900 0 1 1-4 14.700l-.300-.200-2.800.700.800-2.700-.200-.300A7.900 7.900 0 0 1 12 4zm-3 3.700c-.200 0-.500 0-.700.300-.300.300-1 1-1 2.400s1 2.800 1.200 3c.100.200 2 3.200 5 4.400 2.500 1 3 .800 3.500.700.600 0 1.700-.700 2-1.400.200-.700.200-1.200.100-1.400l-.500-.300-1.700-.900c-.300-.100-.500-.100-.700.200l-.800 1c-.100.200-.300.200-.500.100-.300-.100-1.100-.400-2.100-1.300-.800-.700-1.300-1.500-1.500-1.800-.100-.300 0-.400.100-.500l.400-.500.300-.400v-.500L10 8.200c-.200-.400-.400-.500-.600-.500z"/>',
  facebook: '<path d="M13.600 21.500v-8h2.700l.400-3.200h-3.100V8.300c0-.900.300-1.500 1.600-1.500h1.700V3.900c-.300 0-1.300-.100-2.400-.100-2.400 0-4.100 1.500-4.100 4.200v2.300H7.700v3.200h2.700v8z"/>',
};

export const icon = (name, size = 22) => {
  if (SOLID[name]) return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SOLID[name]}</svg>`;
  if (!P[name]) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</svg>`;
};

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const isExternal = (href) => /^https?:/.test(href);
const ext = (href) => (isExternal(href) ? ' target="_blank" rel="noopener"' : '');

export const btn = (label, href, variant = 'primary', ic = '', attrs = '') =>
  `<a class="btn btn-${variant}" href="${esc(href)}"${ext(href)}${attrs ? ' ' + attrs : ''}>${ic && ic !== 'arrow' ? icon(ic, 18) : ''}<span>${label}</span>${ic === 'arrow' ? icon('arrow', 18) : ''}</a>`;

export const wa = (text = 'Hello Softlogic Energy, I would like to know more about solar for my property.') =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

// Where the big buttons go. The portal opens the live portal once its address is set.
export const links = {
  portal: site.links.customerPortal || 'customer-portal.html',
  portalIsLive: Boolean(site.links.customerPortal),
  calculator: site.links.solarCalculator || 'calculator.html',
  calculatorIsLive: Boolean(site.links.solarCalculator),
  quickEstimate: 'calculator.html',
  fullCalculator: site.links.solarCalculator,
  visit: 'contact.html#enquiry',
};

export const sectionHead = ({ eyebrow, title, lead = '', align = '', id = '' }) => `
  <header class="sec-head ${align}">
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
    <h2${id ? ` id="${id}"` : ''}>${title}</h2>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </header>`;

export const pageHero = ({ eyebrow, title, lead, actions = '', crumbs = [], aside = '', image = '' }) => `
<section class="page-hero sky${aside ? ' has-aside' : ''}${image ? ' has-photo' : ''}" data-sky>
  <div class="day-orbit" aria-hidden="true"><span class="day-stars"></span><span class="day-sun"></span><span class="day-moon"></span></div>
  ${image ? `<img class="hero-photo sky-ground" src="assets/img/projects/${image}.jpg" alt="">` : ''}
  <div class="sky-track" aria-hidden="true"><i></i></div>
  <div class="wrap page-hero-in">
    <div>
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${crumbs.map((c) => `<span aria-hidden="true">/</span>${c.href ? `<a href="${c.href}">${c.label}</a>` : `<span aria-current="page">${c.label}</span>`}`).join('')}</nav>
      <p class="eyebrow on-dark">${eyebrow}</p>
      <h1>${title}</h1>
      <p class="lead">${lead}</p>
      ${actions ? `<div class="actions">${actions}</div>` : ''}
    </div>
    ${aside ? `<div class="page-hero-aside">${aside}</div>` : ''}
    <p class="chip sky-chip day-live"><i aria-hidden="true"></i><span data-sky-clock>Live sky over Colombo</span></p>
  </div>
</section>`;

export const checks = (items, cls = '') => `<ul class="checks ${cls}">${items.map((i) => `<li>${icon('check', 18)}<span>${i}</span></li>`).join('')}</ul>`;

export const featureGrid = (items, cols = 3) => `
  <div class="features cols-${cols}">
    ${items.map((f) => `<article class="feature"><span class="feature-ic">${icon(f.icon, 24)}</span><h3>${f.title}</h3><p>${f.text}</p></article>`).join('')}
  </div>`;

export const steps = (items) => `
  <ol class="steps">
    ${items.map((s, i) => `<li class="step"><span class="step-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${s.title}</h3><p>${s.text}</p>${s.time ? `<p class="step-time">${icon('clock', 15)}${s.time}</p>` : ''}</div></li>`).join('')}
  </ol>`;

export const faq = (items) => `
  <div class="faq">
    ${items.map((f) => `<details><summary><span>${f.q}</span>${icon('plus', 20)}</summary><div class="faq-a"><p>${f.a}</p></div></details>`).join('')}
  </div>`;

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q.replace(/<[^>]+>/g, ''), acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })),
});

// Abstract "rooftop from above" artwork used where a project photo is not supplied yet.
export const roofArt = (seed = 0) => {
  const layouts = [
    { rows: 5, cols: 9, rot: -8, gaps: [22, 23, 31] },
    { rows: 3, cols: 5, rot: 6, gaps: [7] },
    { rows: 4, cols: 7, rot: -3, gaps: [3, 10, 24] },
  ];
  const L = layouts[seed % layouts.length];
  const cw = 34, ch = 22, g = 4;
  const W = L.cols * (cw + g), H = L.rows * (ch + g);
  let cells = '';
  for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
    const i = r * L.cols + c;
    if (L.gaps.includes(i)) continue;
    cells += `<rect x="${c * (cw + g)}" y="${r * (ch + g)}" width="${cw}" height="${ch}" rx="2" fill="url(#pg${seed})"/><path d="M${c * (cw + g) + cw / 2} ${r * (ch + g)}v${ch}" stroke="#fff" stroke-opacity=".14"/>`;
  }
  return `<svg class="roof-art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a rooftop solar array seen from above">
    <defs><linearGradient id="pg${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b3f8f"/><stop offset="1" stop-color="#16245a"/></linearGradient>
    <radialGradient id="rg${seed}" cx=".8" cy=".1" r=".9"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="260" fill="#e7ebe1"/>
    <rect x="30" y="24" width="340" height="212" rx="6" fill="#d3d9cc"/>
    <rect x="30" y="24" width="340" height="212" rx="6" fill="url(#rg${seed})"/>
    <g transform="translate(${200 - W / 2} ${130 - H / 2}) rotate(${L.rot} ${W / 2} ${H / 2})">${cells}</g>
  </svg>`;
};

export const ctaBand = ({
  title = 'Find out what your roof can save',
  text = 'Tell us about your property and your electricity bill. An engineer visits, measures the roof and gives you a clear proposal. The visit is free.',
} = {}) => `
<section class="cta-band has-photo">
  <img class="hero-photo" src="assets/img/projects/panel-care.jpg" alt="" loading="lazy">
  <div class="wrap cta-in">
    <div>
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
    <div class="cta-actions">
      ${btn('Book a free site visit', links.visit, 'sun', 'arrow')}
      ${btn('WhatsApp ' + site.contact.whatsappDisplay.replace('+94 ', '0'), wa(), 'ghost-light', 'whatsapp')}
    </div>
  </div>
</section>`;

// Project photos live in public/assets/img/projects/<name>.jpg
export const photo = (name) => `assets/img/projects/${name}.jpg`;
export const projCard = (p, h = 'h3') => `
      <article class="proj" data-type="${p.type}">
        <div class="proj-media"><img src="${photo(p.image)}" alt="${p.name}: ${p.note}" loading="lazy"></div>
        <div class="proj-body">
          <p class="tag">${p.type}</p>
          <${h}>${p.name}</${h}>
          <p>${p.note}</p>
        </div>
      </article>`;
export const photoStrip = (items) => `
    <div class="photo-strip">
      ${items.map(([name, cap]) => `<figure><img src="${photo(name)}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('')}
    </div>`;
