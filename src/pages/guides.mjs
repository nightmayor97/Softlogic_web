import { btn, wa, links, pageHero, ctaBand } from '../ui.mjs';
import { guides } from '../guide.mjs';

const body = `
${pageHero({
  image: 'city-rooftop',
  eyebrow: 'Solar guides',
  title: 'Plain answers before you go solar',
  lead: 'Short guides to the questions people ask us most: cost, system type, roofs, the installation steps and the grid schemes.',
  crumbs: [{ label: 'Solar guides' }],
  actions: btn('Calculate my savings', links.calculator, 'sun', 'arrow') + btn('Ask a consultant', wa('Hello Softlogic Energy, I have a question about solar.'), 'ghost-light', 'whatsapp'),
})}
<section class="sec">
  <div class="wrap">
    <ul class="guide-list">
      ${guides.map((g) => `<li><a href="${g.slug}"><strong>${g.label}</strong><span>${g.blurb}</span></a></li>`).join('')}
    </ul>
  </div>
</section>
${ctaBand()}
`;

export default {
  slug: 'guides.html',
  title: 'Solar Guides for Sri Lanka: cost, roofs, hybrid and net metering',
  crumb: 'Solar guides',
  description: 'Plain guides to going solar in Sri Lanka from Softlogic Energy: system cost and payback, on-grid or hybrid, roof suitability, installation steps and net metering.',
  body,
};
