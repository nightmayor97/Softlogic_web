import { guidePage, table, h, p, ul } from '../guide.mjs';

export default guidePage({
  slug: 'solar-for-factories.html',
  image: 'factory-aerial',
  title: 'Solar for Factories and Warehouses in Sri Lanka',
  heroTitle: 'Solar for factories and warehouses',
  crumb: 'Solar for factories',
  lead: 'A day shift under a large roof is the closest match there is between when power is used and when the sun makes it.',
  description: 'How factories and warehouses in Sri Lanka plan rooftop solar: roof and structural checks, matching the plant to the day shift, three-phase connection, monitoring and maintenance.',
  ask: 'Hello Softlogic Energy, I would like to discuss solar for a factory or warehouse.',
  intro: 'For a factory, solar is an operating decision as much as an energy one. The questions are how much of the working day the roof can carry, whether the roof can take the weight, and how the plant is kept running at full output for decades.',
  blocks: [
    h('Why factories suit solar'),
    ul([
      'Most of the electricity is used in daylight, so it is consumed on site as it is generated.',
      'Roofs are large, simple in shape and usually free of shade.',
      'Demand is steady and predictable, which makes the saving easier to forecast.',
    ]),
    p('The <a href="commercial.html">load tool on our business page</a> shows how a day shift lines up with solar output, and how that changes for an office, a hotel or a cold store.'),
    h('The roof comes first'),
    table(['Check', 'What we look at', 'Why it matters'], [
      ['Structure', 'Purlins, trusses and columns', 'The roof must carry the panels and the wind load for the life of the system'],
      ['Sheeting', 'Type, age and condition', 'Old or brittle sheets are better replaced before panels go on'],
      ['Fixing', 'Clamps or brackets suited to the sheet profile', 'A sound fixing avoids leaks and holds in high wind'],
      ['Access', 'Walkways, ladders and safe routes', 'The plant has to be cleaned and inspected safely'],
      ['Shade', 'Vents, tanks, parapets and neighbouring buildings', 'Shade on one panel lowers the output of the panels wired with it'],
    ]),
    p('Where a roof cannot take the load, part of the plant can go on a raised structure over a yard or car park.'),
    h('Sizing the plant'),
    p('We start from twelve months of bills and, where you have it, your half-hourly demand. The plant is sized so that most of what it makes is used inside the factory, with the surplus exported under the scheme that suits you. Our guide to <a href="net-metering.html">Net Metering, Net Accounting and Net Plus</a> explains the three options.'),
    h('Connection and switchgear'),
    ul([
      'Factories are connected three-phase, and the solar plant feeds the main distribution board.',
      'Protection, isolation and metering follow the utility’s requirements for your connection.',
      'Where you have a generator, the system is set up so that the two never feed each other.',
    ]),
    h('Keeping it performing'),
    ul([
      'Monitoring shows the output of each inverter, so a fault is seen the day it happens.',
      'Panels in dusty or industrial areas need cleaning more often than those on a house.',
      'Periodic inspection covers fixings, cabling, earthing and the inverters.',
    ]),
    p('Our guide to <a href="solar-maintenance.html">cleaning and maintenance</a> covers what the routine looks like.'),
  ],
  questions: [
    { q: 'Why is solar a good fit for a factory?', a: 'A factory uses most of its electricity during the day, when solar panels produce. The power is consumed on site as it is made, and large, unshaded roofs give room for a plant that covers a meaningful share of demand.' },
    { q: 'Can my factory roof carry solar panels?', a: 'It depends on the structure and the condition of the sheeting. We inspect the purlins, trusses and sheets before proposing a layout, and recommend re-sheeting or a raised structure where the roof is not suitable.' },
    { q: 'Will production stop during installation?', a: 'Most of the work is on the roof and does not interrupt production. Connecting the plant to your main board needs a short planned shutdown, which is arranged outside working hours where possible.' },
    { q: 'What happens to solar power the factory does not use?', a: 'It is exported to the grid under the scheme you are connected on. The plant is normally sized so that most of the power is used on site.' },
    { q: 'How is a factory solar plant maintained?', a: 'Through monitoring, regular cleaning and periodic inspection of fixings, cabling, earthing and inverters. Dusty sites need cleaning more often.' },
  ],
});
