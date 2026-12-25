import { site } from '../site.config.mjs';
import { guidePage, table, h, p, ul } from '../guide.mjs';

const e = site.estimator;
const panels = (kw) => Math.ceil((kw * 1000) / e.panelWatts);
const row = (kw) => [`${kw} kW`, `${panels(kw)} panels`, `about ${(panels(kw) * e.sqftPerPanel).toLocaleString('en-LK')} sq ft`];

export default guidePage({
  slug: 'roof-guide.html',
  image: 'tile-roof',
  title: 'Is My Roof Suitable for Solar Panels? Sri Lanka roof guide',
  heroTitle: 'Is my roof right for solar?',
  crumb: 'Roof guide',
  lead: 'Most roofs in Sri Lanka can take solar. Four things decide how well yours will do: space, shade, direction and the roof itself.',
  description: 'How to tell whether your roof suits solar panels in Sri Lanka: the space each system size needs, shade, roof direction, and tile, sheet and concrete roofs.',
  ask: 'Hello Softlogic Energy, can you check whether my roof is suitable for solar?',
  blocks: [
    h('1. Space'),
    p(`A ${e.panelWatts} W panel needs about ${e.sqftPerPanel} square feet of clear roof, including the gaps needed for fixing and access.`),
    table(['System size', 'Panels', 'Clear roof needed'], [row(3), row(5), row(10), row(20)]),
    h('2. Shade'),
    p('Shade matters more than anything else. A tree, a water tank or a neighbouring building that shades part of the array for part of the day reduces the output of the whole string. During the site visit we check where shadows fall across the day and place the panels clear of them.'),
    h('3. Direction'),
    p('Sri Lanka is close to the equator, so the sun is high in the sky all year. That means most roof directions generate well, and a shallow slope is fine. Where there is a choice, we use the faces with the longest clear run of sun.'),
    h('4. The roof itself'),
    table(['Roof type', 'How the panels are fixed', 'What we check'], [
      ['Clay or cement tile', 'Hooks fixed to the rafters under the tiles, with rails on top', 'The condition of the timber and the tiles'],
      ['Metal sheet', 'Clamps or brackets fixed to the purlins, sealed against leaks', 'Sheet thickness, rust and purlin spacing'],
      ['Concrete slab', 'A raised frame, often with space to walk or use the slab below', 'Slab strength and the waterproofing'],
      ['Asbestos sheet', 'Usually a separate structure, because the sheets cannot carry people or load', 'Whether a raised frame or sheet replacement is the better route'],
    ]),
    h('What we do at the site visit'),
    ul([
      'Measure the usable roof and note where shade falls.',
      'Check the roof structure and its condition.',
      'Look at your meter, your main board and the cable route.',
      'Read your recent bills to size the system.',
    ]),
    p('The visit is free, and the proposal that follows shows the panel layout on your own roof. You can also <a href="contact.html#describe-your-roof">describe your roof in four taps</a> to start the conversation.'),
  ],
  questions: [
    { q: 'How much roof space do I need for solar?', a: `About ${e.sqftPerPanel} square feet for each ${e.panelWatts} W panel. A 5 kW system uses ${panels(5)} panels and needs about ${panels(5) * e.sqftPerPanel} square feet of clear roof.` },
    { q: 'Which direction should solar panels face in Sri Lanka?', a: 'Because Sri Lanka is close to the equator, most roof directions generate well. Shade matters much more than direction.' },
    { q: 'Can solar panels be fixed on a tile roof?', a: 'Yes. Hooks are fixed to the rafters under the tiles and the panels sit on rails above them. We check the timber and the tiles first.' },
    { q: 'Will the panels make my roof leak?', a: 'Not when they are installed properly. Fixing points on sheet roofs are sealed, and on tile roofs the hooks pass under the tiles without drilling through them.' },
    { q: 'Can I install solar on an asbestos roof?', a: 'Not directly on the sheets, because they cannot carry load safely. A separate structure is used, or the sheets are replaced first.' },
    { q: 'What if my roof is too small or shaded?', a: 'We size the system to the clear space you have. A smaller system still reduces the bill, and a raised structure over a slab or car porch can add space.' },
  ],
});
