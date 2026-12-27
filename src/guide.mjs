// Shared layout for the solar guides. Each guide page passes its own content.
import { btn, wa, links, sectionHead, pageHero, faq, faqSchema, ctaBand } from './ui.mjs';

export const guides = [
  { slug: 'solar-cost.html', label: 'Solar system cost and payback', blurb: 'What decides the price of a system, and how to work out when it pays for itself.' },
  { slug: 'on-grid-vs-hybrid.html', label: 'On-grid or hybrid solar', blurb: 'The difference between the two system types, and which one suits your home.' },
  { slug: 'roof-guide.html', label: 'Is my roof right for solar?', blurb: 'Roof space, direction, shade and roof type: what matters and what does not.' },
  { slug: 'installation-steps.html', label: 'From enquiry to grid connection', blurb: 'Each step of getting solar installed and connected by CEB or LECO.' },
  { slug: 'net-metering.html', label: 'Net metering, Net Accounting and Net Plus', blurb: 'The three ways to connect rooftop solar to the grid, and how to choose.' },
  { slug: 'battery-sizing.html', label: 'What size battery do I need?', blurb: 'How to work out a battery size from what you want running in a power cut.' },
  { slug: 'solar-maintenance.html', label: 'Cleaning and maintenance', blurb: 'How often to clean the panels, how to do it safely, and when to call us.' },
  { slug: 'solar-for-hotels.html', label: 'Solar for hotels and resorts', blurb: 'Where the panels go, what a battery adds, and planning the work around guests.' },
  { slug: 'solar-for-factories.html', label: 'Solar for factories and warehouses', blurb: 'Roof checks, sizing to the day shift, connection and upkeep.' },
];

export const table = (head, rows) => `
    <div class="table-scroll">
      <table class="scheme-table">
        <thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
        <tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>`;

export const related = (slug) => `
<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'More guides', title: 'Keep reading' })}
    <ul class="guide-list">
      ${guides.filter((g) => g.slug !== slug).map((g) => `<li><a href="${g.slug}"><strong>${g.label}</strong><span>${g.blurb}</span></a></li>`).join('')}
    </ul>
  </div>
</section>`;

export const guidePage = ({ slug, image, title, heroTitle, lead, description, crumb, intro, blocks, questions, ask }) => ({
  slug,
  title,
  crumb,
  description,
  schema: faqSchema(questions),
  body: `
${pageHero({
  image,
  eyebrow: 'Solar guide',
  title: heroTitle,
  lead,
  crumbs: [{ label: 'Solar guides', href: 'guides.html' }, { label: crumb }],
  actions: btn('Calculate my savings', links.calculator, 'sun', 'arrow') + btn('Ask a consultant', wa(ask), 'ghost-light', 'whatsapp'),
})}

<section class="sec">
  <div class="wrap guide-body">
    ${intro ? `<p class="guide-intro">${intro}</p>` : ''}
    ${blocks.join('\n    ')}
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Questions', title: 'What people ask' })}
    ${faq(questions)}
  </div>
</section>
${related(slug)}
${ctaBand()}
`,
});

export const h = (t) => `<h2>${t}</h2>`;
export const p = (t) => `<p>${t}</p>`;
export const ul = (items) => `<ul class="ticks">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
