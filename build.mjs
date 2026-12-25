#!/usr/bin/env node
// Builds the static site into /public. No dependencies: `node build.mjs`.
import { writeFileSync, readFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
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
      <li><a href="guides.html">Solar guides</a></li>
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
  image: `${site.baseUrl}/assets/img/og.jpg`,
  telephone: site.contact.hotlineTel,
  email: site.contact.email,
  areaServed: { '@type': 'Country', name: 'Sri Lanka' },
  address: { '@type': 'PostalAddress', streetAddress: site.contact.address.slice(0, 2).join(', '), addressLocality: 'Colombo 03', addressCountry: 'LK' },
  parentOrganization: { '@type': 'Organization', name: 'Softlogic Holdings PLC', url: site.links.group },
  sameAs: [site.links.facebook, site.links.instagram],
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'sales', telephone: site.contact.hotlineTel, email: site.contact.email, areaServed: 'LK', availableLanguage: ['en', 'si'] },
    { '@type': 'ContactPoint', contactType: 'customer service', telephone: `+${site.contact.whatsapp}`, url: `https://wa.me/${site.contact.whatsapp}`, areaServed: 'LK' },
  ],
};

// Width and height on every local image stop the page jumping while photos load.
const imgSize = (file) => {
  const b = readFileSync(file);
  if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  for (let i = 2; i < b.length;) {
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
};
const sizeCache = {};
const withSizes = (html) => html.replace(/<img\b[^>]*>/g, (tag) => {
  if (/\swidth=/.test(tag)) return tag;
  const src = (tag.match(/\ssrc="(assets\/img\/[^"]+)"/) || [])[1];
  if (!src) return tag;
  const f = join(out, src);
  if (!(src in sizeCache)) sizeCache[src] = existsSync(f) ? imgSize(f) : null;
  const s = sizeCache[src];
  return s ? tag.replace(/>$/, ` width="${s[0]}" height="${s[1]}">`) : tag;
});

const page = (p) => {
  const url = `${site.baseUrl}/${p.slug === 'index.html' ? '' : p.slug}`;
  const title = p.title.includes(site.name) ? p.title : `${p.title} | ${site.name}`;
  const schemas = [orgSchema, ...(p.schema ? [p.schema] : [])];
  if (p.slug === 'index.html') schemas.push({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site.baseUrl}/#website`, url: `${site.baseUrl}/`, name: site.name, inLanguage: 'en-LK', publisher: { '@id': orgSchema['@id'] } });
  else if (!p.noindex) schemas.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.baseUrl}/` },
    ...(p.schema && p.slug !== 'support.html' ? [{ '@type': 'ListItem', position: 2, name: 'Solar guides', item: `${site.baseUrl}/guides.html` }] : []),
    { '@type': 'ListItem', position: p.schema && p.slug !== 'support.html' ? 3 : 2, name: p.crumb || p.title, item: url },
  ] });
  if (p.service) schemas.push({ '@context': 'https://schema.org', '@type': 'Service', name: p.service.name, description: p.service.description, serviceType: 'Solar energy system installation', url, provider: { '@id': orgSchema['@id'] }, areaServed: { '@type': 'Country', name: 'Sri Lanka' } });
  return withSizes(pageHtml(p, url, title, schemas));
};

const pageHtml = (p, url, title, schemas) => {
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
<meta property="og:image" content="${site.baseUrl}/assets/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Softlogic Energy: solar for homes and businesses in Sri Lanka">
<meta property="og:locale" content="en_LK">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${site.baseUrl}/assets/img/og.jpg">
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
// The staff system under /system/ is not for search results; the public calculator inside it is.
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nAllow: /system/app/calc.php\nDisallow: /system/\n\nSitemap: ${site.baseUrl}/sitemap.xml\n`);

const c = site.contact;
writeFileSync(join(out, 'llms.txt'), `# ${site.name}

> ${site.legalName} is the solar energy company of the Softlogic Group (Softlogic Holdings PLC), Sri Lanka. It designs, supplies, installs and maintains rooftop solar systems for homes and businesses across Sri Lanka.

## Facts

- Legal name: ${site.legalName}
- Office: ${c.address.join(', ')}
- Hotline: ${c.hotline}
- WhatsApp: ${c.whatsappDisplay}
- Email: ${c.email}
- Service area: Sri Lanka, islandwide
- Systems: on-grid solar, hybrid solar with battery storage, commercial and industrial rooftop plants
- Panel brands: AE Solar and ELITE Solar
- Inverter brands: Sunways and MAXMO
- Payment: outright, 0% credit card instalments up to 60 months on selected cards, or bank loan
- Warranty: 30-year Softlogic warranty; panels, inverters and batteries carry their own terms, listed in each proposal

## Pages

${built.filter((p) => !p.noindex).map((p) => `- [${p.crumb || 'Home'}](${site.baseUrl}/${p.slug === 'index.html' ? '' : p.slug}): ${p.description}`).join('\n')}

## Online tools

- [Solar calculator](${site.links.solarCalculator}): system size and savings from a monthly electricity bill
- [Customer portal](${site.links.customerPortal}): sign-in for existing customers
`);

// Apache / LiteSpeed rules. The /system/ folder and other subdomains are left alone.
writeFileSync(join(out, '.htaccess'), `# Softlogic Energy website. Generated by build.mjs.
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
RewriteEngine On
# One address for the site: https, without www. Staff system and other subdomains are not touched.
RewriteCond %{HTTP_HOST} ^www\\.softlogicenergy\\.lk$ [NC]
RewriteCond %{REQUEST_URI} !^/system/
RewriteRule ^ https://softlogicenergy.lk%{REQUEST_URI} [R=301,L]
RewriteCond %{HTTP_HOST} ^softlogicenergy\\.lk$ [NC]
RewriteCond %{REQUEST_URI} !^/system/
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^ https://softlogicenergy.lk%{REQUEST_URI} [R=301,L]
# /index.html is the same page as /
RewriteCond %{THE_REQUEST} \\s/index\\.html[\\s?]
RewriteRule ^index\\.html$ https://softlogicenergy.lk/ [R=301,L]
</IfModule>

<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/jpeg "access plus 1 month"
ExpiresByType image/png "access plus 1 month"
ExpiresByType image/svg+xml "access plus 1 month"
ExpiresByType font/woff2 "access plus 1 year"
ExpiresByType text/css "access plus 1 week"
ExpiresByType application/javascript "access plus 1 week"
ExpiresByType text/javascript "access plus 1 week"
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript text/javascript application/json image/svg+xml text/plain application/xml
</IfModule>
`);
writeFileSync(join(out, 'site.webmanifest'), JSON.stringify({
  name: site.name, short_name: 'SL Energy', start_url: '/', display: 'browser',
  background_color: '#ffffff', theme_color: '#0b1638',
  icons: [{ src: 'assets/img/icon-192.png', sizes: '192x192', type: 'image/png' }],
}, null, 2) + '\n');

console.log(`Built ${built.length} pages into public/: ${built.map((p) => p.slug).join(', ')}`);
