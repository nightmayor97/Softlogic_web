#!/usr/bin/env node
// Builds the static site into /public. No dependencies: `node build.mjs`.
import { writeFileSync, readFileSync, readdirSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { site } from './src/site.config.mjs';
import { icon, esc, wa, links } from './src/ui.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'public');
mkdirSync(out, { recursive: true });

const nav = [
  { label: 'Solutions', children: [
    { label: 'Solar for homes', href: 'residential.html', icon: 'home', text: 'Rooftop systems that cut the monthly bill' },
    { label: 'Solar for business', href: 'commercial.html', icon: 'factory', text: 'Factories, offices, hotels and warehouses' },
    { label: 'Battery and hybrid', href: 'battery-storage.html', icon: 'battery', text: 'Power through nights and power cuts' },
  ] },
  { label: 'Products', href: 'products.html' },
  { label: 'Projects', href: 'projects.html' },
  { label: 'Financing', href: 'financing.html' },
  { label: 'About', href: 'about.html' },
  { label: 'Support', href: 'support.html' },
];

const tel = `tel:${site.contact.hotlineTel}`;
const local = site.contact.hotline.replace('+94 ', '0');
const calcAttrs = links.calculatorIsLive ? ' target="_blank" rel="noopener"' : '';
const portalAttrs = links.portalIsLive ? ' target="_blank" rel="noopener"' : '';

const header = (slug) => `
<a class="skip" href="#main">Skip to content</a>
<div class="topbar">
  <div class="wrap topbar-in">
    <p><a href="${site.links.group}" target="_blank" rel="noopener">A Softlogic Group company</a></p>
    <ul>
      <li><a href="${tel}">${icon('phone', 14)}Hotline ${local}</a></li>
      <li class="hide-s"><a href="${site.links.wholesale}" target="_blank" rel="noopener">Wholesale for installers</a></li>
      <li class="hide-s"><a href="${site.links.facebook}" target="_blank" rel="noopener" aria-label="Softlogic Energy on Facebook">${icon('facebook', 14)}Facebook</a></li>
    </ul>
  </div>
</div>
<header class="site-header" id="top">
  <div class="wrap header-in">
    <a class="brand" href="index.html" aria-label="Softlogic Energy home"><img src="assets/img/logo.png" width="158" height="50" alt="Softlogic Energy"></a>
    <nav class="main-nav" id="main-nav" aria-label="Main">
      <ul>
        ${nav.map((n) => n.children ? `
        <li class="has-menu">
          <button type="button" class="nav-link${n.children.some((c) => c.href === slug) ? ' is-current' : ''}" aria-expanded="false" aria-controls="menu-solutions">${n.label}${icon('chevron', 16)}</button>
          <div class="menu" id="menu-solutions">
            ${n.children.map((c) => `<a href="${c.href}"${c.href === slug ? ' aria-current="page"' : ''}><span class="menu-ic">${icon(c.icon, 22)}</span><span><strong>${c.label}</strong><small>${c.text}</small></span></a>`).join('')}
          </div>
        </li>` : `<li><a class="nav-link${n.href === slug ? ' is-current' : ''}" href="${n.href}"${n.href === slug ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}
      </ul>
      <div class="nav-cta">
        <a class="btn btn-quiet" href="${links.portal}"${portalAttrs}>${icon('lock', 17)}<span>Customer portal</span></a>
        <a class="btn btn-primary" href="${links.calculator}"${calcAttrs}>${icon('calculator', 17)}<span>Solar calculator</span></a>
      </div>
    </nav>
    <button type="button" class="nav-toggle" aria-controls="main-nav" aria-expanded="false" aria-label="Open menu">${icon('menu', 24)}${icon('close', 24)}</button>
  </div>
</header>`;

const footer = () => `
<footer class="site-footer">
  <div class="wrap footer-top">
    <div class="footer-brand">
      <img src="assets/img/logo-light.png" width="190" height="60" alt="Softlogic Energy">
      <p>Solar design, installation and after-sales care for homes and businesses across Sri Lanka. Part of the Softlogic Group.</p>
      <div class="footer-contact">
        <a href="${tel}">${icon('phone', 18)}${site.contact.hotline}</a>
        <a href="${wa()}" target="_blank" rel="noopener">${icon('whatsapp', 18)}WhatsApp us</a>
        <a href="mailto:${site.contact.email}">${icon('mail', 18)}${site.contact.email}</a>
      </div>
    </div>
    <nav aria-label="Solutions"><h2>Solutions</h2><ul>
      <li><a href="residential.html">Solar for homes</a></li>
      <li><a href="commercial.html">Solar for business</a></li>
      <li><a href="battery-storage.html">Battery and hybrid</a></li>
      <li><a href="products.html">Products</a></li>
      <li><a href="financing.html">Financing</a></li>
    </ul></nav>
    <nav aria-label="Company"><h2>Company</h2><ul>
      <li><a href="about.html">About us</a></li>
      <li><a href="projects.html">Projects</a></li>
      <li><a href="support.html">Service and warranty</a></li>
      <li><a href="contact.html">Contact</a></li>
      <li><a href="${site.links.group}" target="_blank" rel="noopener">Softlogic Holdings PLC</a></li>
    </ul></nav>
    <nav aria-label="Online tools"><h2>Online tools</h2><ul>
      <li><a href="${links.calculator}"${calcAttrs}>Solar calculator</a></li>
      <li><a href="${links.portal}"${portalAttrs}>Customer portal</a></li>
      <li><a href="${site.links.wholesale}" target="_blank" rel="noopener">Wholesale portal</a></li>
      <li><a href="support.html#faq">Questions and answers</a></li>
      <li><a href="${site.links.facebook}" target="_blank" rel="noopener">Facebook</a></li>
    </ul></nav>
  </div>
  <div class="wrap footer-bottom">
    <p>© <span data-year>2026</span> ${site.legalName}. All rights reserved.</p>
    <p><a href="privacy.html">Privacy</a><span aria-hidden="true">·</span><a href="#top">Back to top</a></p>
  </div>
</footer>
<div class="dock" role="group" aria-label="Quick contact">
  <a href="${tel}">${icon('phone', 20)}<span>Call</span></a>
  <a href="${wa()}" target="_blank" rel="noopener" class="dock-wa">${icon('whatsapp', 20)}<span>WhatsApp</span></a>
  <a href="${links.calculator}"${calcAttrs} class="dock-main">${icon('calculator', 20)}<span>Calculate savings</span></a>
</div>
<a class="wa-float" href="${wa()}" target="_blank" rel="noopener" aria-label="Chat with Softlogic Energy on WhatsApp">${icon('whatsapp', 28)}</a>`;

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${site.baseUrl}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.baseUrl,
  logo: `${site.baseUrl}/assets/img/logo.png`,
  image: `${site.baseUrl}/assets/img/og.png`,
  telephone: site.contact.hotlineTel,
  email: site.contact.email,
  areaServed: { '@type': 'Country', name: 'Sri Lanka' },
  address: { '@type': 'PostalAddress', streetAddress: site.contact.address.slice(0, 2).join(', '), addressLocality: 'Colombo 03', addressCountry: 'LK' },
  parentOrganization: { '@type': 'Organization', name: 'Softlogic Holdings PLC', url: site.links.group },
  sameAs: [site.links.facebook],
};

const page = (p) => {
  const url = `${site.baseUrl}/${p.slug === 'index.html' ? '' : p.slug}`;
  const title = p.slug === 'index.html' ? p.title : `${p.title} | ${site.name}`;
  const schemas = [orgSchema, ...(p.schema ? [p.schema] : [])];
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#0b1638">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.baseUrl}/assets/img/og.png">
<meta property="og:locale" content="en_LK">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="assets/img/favicon.png">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<link rel="preload" href="assets/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css">
${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>
<body class="page-${p.slug.replace('.html', '')}">
${header(p.slug)}
<main id="main">
${p.body}
</main>
${footer()}
<script>window.SLE=${JSON.stringify({ whatsapp: site.contact.whatsapp, email: site.contact.email, estimator: site.estimator })};</script>
<script src="assets/js/calc.js" defer></script>
<script src="assets/js/site.js" defer></script>
<script src="assets/js/labs.js" defer></script>
</body>
</html>
`;
};

// One source of truth for the maths: ship src/calc.mjs to the browser as a plain script.
const calcSrc = readFileSync(join(root, 'src', 'calc.mjs'), 'utf8').replace(/^export /gm, '');
writeFileSync(join(out, 'assets', 'js', 'calc.js'), `// Generated from src/calc.mjs by build.mjs. Edit the source, not this file.\nwindow.SLECalc = (function () {\n${calcSrc}\nreturn { billFromUnits, unitsFromBill, estimate, instalment };\n})();\n`);

const dir = join(root, 'src', 'pages');
const built = [];
for (const f of readdirSync(dir).filter((x) => x.endsWith('.mjs')).sort()) {
  const mod = await import(pathToFileURL(join(dir, f)).href);
  const p = mod.default;
  writeFileSync(join(out, p.slug), page(p));
  built.push(p);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${built.filter((p) => !p.noindex).map((p) => `  <url><loc>${site.baseUrl}/${p.slug === 'index.html' ? '' : p.slug}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.baseUrl}/sitemap.xml\n`);
writeFileSync(join(out, 'site.webmanifest'), JSON.stringify({
  name: site.name, short_name: 'SL Energy', start_url: '/', display: 'browser',
  background_color: '#ffffff', theme_color: '#0b1638',
  icons: [{ src: 'assets/img/icon-192.png', sizes: '192x192', type: 'image/png' }],
}, null, 2) + '\n');

console.log(`Built ${built.length} pages into public/: ${built.map((p) => p.slug).join(', ')}`);
