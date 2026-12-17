import { site } from '../site.config.mjs';
import { icon, btn, wa, sectionHead, pageHero, featureGrid, roofArt, ctaBand } from '../ui.mjs';

const body = `
${pageHero({
  eyebrow: 'Projects',
  title: 'More than 1,500 systems generating across Sri Lanka',
  lead: 'Family homes, factories, offices and resorts. Every one started with a site visit and a design made for that roof.',
  crumbs: [{ label: 'Projects' }],
  actions: btn('Start your project', 'contact.html#enquiry', 'sun', 'arrow'),
})}

<section class="sec">
  <div class="wrap">
    <dl class="stats stats-row">
      ${site.stats.slice(0, 2).map((s) => `<div><dt>${s.label}</dt><dd><span data-count="${s.value}">${s.value.toLocaleString('en-US')}</span><small>${s.suffix}</small></dd></div>`).join('')}
      <div><dt>Service coverage</dt><dd>Islandwide</dd></div>
    </dl>
    <div class="filter" role="group" aria-label="Filter projects">
      <button type="button" class="is-on" data-filter="all">All</button>
      ${[...new Set(site.projects.map((p) => p.type))].map((t) => `<button type="button" data-filter="${t}">${t}</button>`).join('')}
    </div>
    <div class="proj-grid" data-projects>
      ${site.projects.map((p, i) => `
      <article class="proj" data-type="${p.type}">
        <div class="proj-media">${p.image ? `<img src="${p.image}" alt="${p.name}, ${p.place}" loading="lazy">` : roofArt(i)}<span class="proj-size">${p.size}</span></div>
        <div class="proj-body">
          <p class="tag">${p.type} · ${p.system}</p>
          <h2>${p.name}</h2>
          <p>${p.note}</p>
          <p class="proj-place">${icon('pin', 16)}${p.place}</p>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="trust" aria-label="Clients">
  <div class="wrap trust-in">
    <p>Organisations we have worked with</p>
    <ul>${site.clients.map((c) => `<li>${c}</li>`).join('')}</ul>
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Every project', title: 'What stays the same, whatever the size' })}
    ${featureGrid([
      { icon: 'compass', title: 'Designed on site', text: 'No system is sized from a photograph. An engineer surveys the roof and the electrical supply first.' },
      { icon: 'users', title: 'Installed by trained crews', text: 'Mounting, wiring, earthing and commissioning follow one standard on every job.' },
      { icon: 'wrench', title: 'Looked after afterwards', text: 'Monitoring from day one, and a service team you can reach through the portal, WhatsApp or the hotline.' },
    ])}
  </div>
</section>

${ctaBand({ title: 'Your roof could be the next one', text: 'Send us your location and a recent bill. We will arrange a free site visit.' })}
`;

export default {
  slug: 'projects.html',
  title: 'Solar projects',
  description: 'Residential, commercial and industrial solar projects delivered by Softlogic Energy across Sri Lanka. More than 1,500 systems installed.',
  body,
};
