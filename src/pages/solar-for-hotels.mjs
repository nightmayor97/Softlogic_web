import { guidePage, table, h, p, ul } from '../guide.mjs';

export default guidePage({
  slug: 'solar-for-hotels.html',
  image: 'coastal-home',
  title: 'Solar for Hotels and Resorts in Sri Lanka',
  heroTitle: 'Solar for hotels, villas and resorts',
  crumb: 'Solar for hotels',
  lead: 'Air conditioning, hot water, kitchens and laundry run all day. Much of that load falls in the hours the sun is up.',
  description: 'How hotels, villas and resorts in Sri Lanka use rooftop solar: where the panels go, what a battery adds, how solar works beside a generator, and how to plan the work around guests.',
  ask: 'Hello Softlogic Energy, I would like to discuss solar for a hotel or resort.',
  intro: 'A hotel uses electricity differently from a home or a factory. It runs seven days a week, the load never drops to zero, and a power cut is a guest complaint. A solar system for a hotel is designed around those three facts.',
  blocks: [
    h('Where a hotel uses its power'),
    table(['Load', 'When it runs', 'How solar helps'], [
      ['Air conditioning', 'Heaviest from late morning to evening', 'Daytime cooling is met directly from the roof'],
      ['Hot water', 'Morning and evening peaks', 'Heat pumps and heaters can be timed to run on midday solar'],
      ['Kitchen and cold rooms', 'All day, cold rooms all night', 'Solar carries the day; a battery can protect cold storage in a cut'],
      ['Laundry and pool pumps', 'Flexible', 'Easy to move into the sunniest hours'],
      ['Lighting and guest rooms', 'Evening and night', 'Offset by daytime export, or served from a battery'],
    ]),
    h('Where the panels go'),
    ul([
      'Main building roofs, where the structure and direction allow.',
      'Back-of-house roofs: kitchens, laundry, stores and staff quarters, which guests do not see.',
      'Raised structures over car parks and walkways, which add shade as well as power.',
    ]),
    p('We survey each roof for strength, shade and the route cables will take, and we show you the layout before any work starts.'),
    h('Power cuts, batteries and generators'),
    p('An on-grid system switches off in a power cut, so a hotel that must stay open normally keeps a generator. A hybrid system with batteries can carry chosen circuits, such as reception, corridors, the network and cold rooms, without the noise and fuel of a generator, and hand over to the generator only for long cuts.'),
    p('Tell us what must never go off. That list, more than anything else, decides whether you need a battery and how large it should be. Our guide to <a href="battery-sizing.html">battery sizing</a> explains the arithmetic.'),
    h('Planning the work around guests'),
    ul([
      'Installation is scheduled by block, so rooms under a working roof can be kept empty.',
      'Noisy work is kept to agreed hours.',
      'The changeover to the new system needs a short planned shutdown, arranged for a quiet time.',
    ]),
    h('What to have ready for a proposal'),
    ul([
      'The last twelve months of electricity bills, for every meter on the property.',
      'A roof plan or drawings if you have them.',
      'Your generator size and how often it runs.',
      'Any plans to add rooms, a spa or a kitchen, so the system is sized for them.',
    ]),
  ],
  questions: [
    { q: 'Is solar worth it for a hotel in Sri Lanka?', a: 'Hotels use a large share of their electricity in daylight, mainly for air conditioning, hot water and kitchens. That is power solar can supply directly, which is why hotels are among the sites that benefit most.' },
    { q: 'Will a solar system keep my hotel running during a power cut?', a: 'An on-grid system will not; it switches off for safety. A hybrid system with batteries keeps the circuits you choose running, and can work beside your generator for long cuts.' },
    { q: 'Where can panels go if the main roof is not suitable?', a: 'Back-of-house buildings, staff quarters and raised structures over car parks or walkways are all used. A site survey shows which areas are strong enough and free of shade.' },
    { q: 'Can the installation be done while the hotel is open?', a: 'Yes. The work is planned block by block with agreed working hours, and the short shutdown for the changeover is arranged for a quiet time.' },
    { q: 'How is a hotel solar system sized?', a: 'From twelve months of bills for every meter, the usable roof area, and the loads you want kept running in a power cut. We size the system after a site visit.' },
  ],
});
