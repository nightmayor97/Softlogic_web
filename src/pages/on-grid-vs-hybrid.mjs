import { guidePage, table, h, p, ul } from '../guide.mjs';

export default guidePage({
  slug: 'on-grid-vs-hybrid.html',
  image: 'home-inverter',
  title: 'On-Grid vs Hybrid Solar Systems in Sri Lanka',
  heroTitle: 'On-grid or hybrid: which solar system suits you?',
  crumb: 'On-grid or hybrid',
  lead: 'Both systems cut your electricity bill. The difference is what happens after sunset and during a power cut.',
  description: 'The difference between on-grid and hybrid solar systems in Sri Lanka: cost, backup during power cuts, batteries, and how to choose the right one for your home or business.',
  ask: 'Hello Softlogic Energy, should I choose an on-grid or a hybrid solar system?',
  intro: 'An on-grid system works with the national grid and has no battery. A hybrid system adds a battery and a hybrid inverter, so it can store solar power and keep chosen circuits running when the grid is down.',
  blocks: [
    h('Side by side'),
    table(['', 'On-grid', 'Hybrid'], [
      ['Battery', 'None', 'Yes'],
      ['During a power cut', 'Switches off, as the safety rules require', 'Keeps your essential circuits running'],
      ['At night', 'You use grid power, offset by what you exported in the day', 'You use stored solar first, then the grid'],
      ['Price', 'Lower', 'Higher, because of the battery and hybrid inverter'],
      ['Best for', 'Lowering the bill where the grid is reliable', 'Homes and businesses that need power through cuts'],
      ['Can a battery be added later?', 'Yes, with a change of inverter in most cases', 'Battery capacity can usually be increased'],
    ]),
    h('Why an on-grid system stops in a power cut'),
    p('When the grid goes down, an on-grid inverter shuts off within moments. This is a safety rule: it stops your system sending power into lines that repair crews are working on. It is how every approved on-grid system behaves, whoever installs it.'),
    h('What a hybrid system keeps running'),
    p('A hybrid system powers a separate set of essential circuits from the battery. What you put on those circuits decides how long the battery lasts.'),
    ul([
      'Lights, fans, the router and phone charging use little power and run for many hours.',
      'A fridge and a television add a moderate load.',
      'Air conditioners, water heaters and ovens drain a battery quickly and are usually left off the backup circuits.',
    ]),
    p('The <a href="battery-storage.html#power-cut">power cut tool</a> on the battery page shows how long different battery sizes last with the appliances you choose.'),
    h('How to choose'),
    ul([
      'Choose on-grid if your main aim is a lower bill and power cuts in your area are rare or short.',
      'Choose hybrid if you work from home, run medical or security equipment, keep stock that must stay cold, or simply do not want to lose power.',
      'If you are unsure, an on-grid system sized for your bill is a sound start, and we can design it so that a battery is straightforward to add.',
    ]),
  ],
  questions: [
    { q: 'What is the difference between on-grid and hybrid solar?', a: 'An on-grid system has no battery and works together with the national grid. A hybrid system adds a battery and a hybrid inverter, so it stores solar power and keeps essential circuits running during a power cut.' },
    { q: 'Does an on-grid solar system work during a power cut?', a: 'No. An on-grid system switches off when the grid goes down. This is a safety rule that protects the people repairing the lines.' },
    { q: 'Is a hybrid system worth the extra cost?', a: 'It is if power cuts cost you money, comfort or safety. If the grid in your area is reliable and you mainly want a lower bill, an on-grid system gives the faster payback.' },
    { q: 'Can I add a battery to my on-grid system later?', a: 'Yes. In most cases the inverter is changed to a hybrid inverter and a battery is added. Tell us at the start if you may want this, and we design the system with it in mind.' },
    { q: 'Which hybrid system does Softlogic Energy install?', a: 'We install MAXMO hybrid inverters and batteries for hybrid systems, and Sunways inverters for on-grid systems.' },
  ],
});
