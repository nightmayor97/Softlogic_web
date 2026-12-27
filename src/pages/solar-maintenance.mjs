import { guidePage, table, h, p, ul } from '../guide.mjs';

export default guidePage({
  slug: 'solar-maintenance.html',
  image: 'panel-care',
  title: 'Solar Panel Cleaning and Maintenance in Sri Lanka',
  heroTitle: 'Cleaning and looking after your solar system',
  crumb: 'Cleaning and maintenance',
  lead: 'A solar system has no moving parts and needs little attention. The little it needs keeps it producing at its best.',
  description: 'How to clean and maintain solar panels in Sri Lanka: how often to clean, how to do it safely, what to watch for in the monitoring app, and when to call the service team.',
  ask: 'Hello Softlogic Energy, I have a question about cleaning or servicing my solar system.',
  intro: 'Dust, bird droppings, leaves and salt spray block light from reaching the cells. Rain washes much of it away, but not all of it, and a dirty panel makes less power than a clean one.',
  blocks: [
    h('How often to clean'),
    table(['Where you are', 'What settles on the panels', 'A sensible routine'], [
      ['Most homes', 'Dust and pollen', 'Every few months, and after a long dry spell'],
      ['Near the coast', 'Salt spray', 'More often, as salt leaves a film that rain does not fully remove'],
      ['Near busy roads, quarries or factories', 'Heavy dust and soot', 'More often; check monthly'],
      ['Under or near trees', 'Leaves and bird droppings', 'Clear as soon as you notice them'],
    ]),
    p('Your monitoring app is the best guide. If generation on a clear day is lower than on similar days before, the panels may need a clean.'),
    h('How to clean safely'),
    ul([
      'Clean early in the morning or in the evening, when the panels are cool. Cold water on hot glass can crack it.',
      'Use clean water and a soft brush or sponge. A long-handled soft brush lets you reach from a safe position.',
      'Do not use detergents, abrasive pads or a pressure washer.',
      'Do not stand or walk on the panels.',
      'Do not climb onto a roof without proper safety equipment. If the panels cannot be reached safely from the ground or a secure platform, ask us to do it.',
    ]),
    h('What to check now and then'),
    ul([
      'The inverter display or app shows normal operation and no fault code.',
      'Nothing new is shading the panels: a tree that has grown, a new aerial or water tank.',
      'No cables are hanging loose, and nothing has nested under the panels.',
      'The inverter has clear space around it and its vents are not blocked.',
    ]),
    h('What a service visit covers'),
    ul([
      'Panels: glass, frames and fixings.',
      'Structure: bolts, clamps and signs of corrosion.',
      'Cabling and connectors, earthing and surge protection.',
      'Inverter and battery: settings, fault history and firmware.',
    ]),
    h('When to call us'),
    ul([
      'The inverter shows a fault code that does not clear.',
      'Generation has dropped and cleaning has not brought it back.',
      'You see damage, scorch marks or a burning smell. Switch the system off at the isolator and call straight away.',
    ]),
    p('The <a href="support.html">support page</a> has first checks for the common symptoms and the quickest way to reach the service team.'),
  ],
  questions: [
    { q: 'How often should solar panels be cleaned in Sri Lanka?', a: 'For most homes, every few months and after a long dry spell. Panels near the coast, busy roads or factories collect salt and dust faster and need cleaning more often.' },
    { q: 'Can I clean solar panels myself?', a: 'Yes, if you can reach them safely. Use clean water and a soft brush when the panels are cool, in the early morning or evening. Do not climb onto a roof without proper safety equipment.' },
    { q: 'What should I not use to clean solar panels?', a: 'Do not use detergents, abrasive pads or a pressure washer, and do not stand or walk on the panels.' },
    { q: 'How do I know my panels need cleaning?', a: 'Compare generation in the monitoring app with similar clear days. A drop that is not explained by the weather often means the panels are dirty or newly shaded.' },
    { q: 'Does a solar system need regular servicing?', a: 'It needs little. A periodic inspection of panels, fixings, cabling, earthing and the inverter keeps it safe and performing well.' },
  ],
});
