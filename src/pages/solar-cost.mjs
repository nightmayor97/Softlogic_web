import { site } from '../site.config.mjs';
import { guidePage, table, h, p, ul } from '../guide.mjs';

const e = site.estimator;

export default guidePage({
  slug: 'solar-cost.html',
  image: 'green-roof-home',
  title: 'Solar System Cost in Sri Lanka: price and payback',
  heroTitle: 'What a solar system costs, and when it pays for itself',
  crumb: 'Cost and payback',
  lead: 'The price of a solar system depends on a handful of things you can check before you ask for a quotation. This guide explains each one and shows how to work out your payback.',
  description: 'What decides the cost of a solar system in Sri Lanka, how to estimate the size you need from your electricity bill, and how to work out the payback period.',
  ask: 'Hello Softlogic Energy, I would like a price for a solar system for my home.',
  intro: 'There is no single price for solar, because no two roofs and no two electricity bills are the same. A fixed quotation follows a site visit. What you can do today is understand what the price is made of, so you can compare quotations fairly.',
  blocks: [
    h('What the price is made of'),
    table(['Part of the price', 'What changes it', 'What to ask'], [
      ['System size', 'The number of kilowatts you need, which follows from the units you use each month', 'How many kW, and how many units a month will it generate?'],
      ['System type', 'An on-grid system costs less than a hybrid system with a battery', 'Is a battery included, and what will it keep running?'],
      ['Panels and inverter', 'Brand, efficiency and warranty length', 'Which brands, and what are the warranty terms for each?'],
      ['Roof and structure', 'Tile, sheet or concrete roof, the height of the building, and whether a raised structure is needed', 'Is the mounting structure included in the price?'],
      ['Electrical work', 'Cable distance from the roof to the meter, protection devices and earthing', 'Are cabling, breakers and surge protection included?'],
      ['Grid connection', 'The application, the export meter and the provider fees', 'Who handles the CEB or LECO application, and are the fees included?'],
      ['Service', 'Warranty cover, inspections and how quickly faults are attended to', 'Who do I call, and what is covered after installation?'],
    ]),
    h('Estimating the size you need'),
    p(`A solar system in Sri Lanka generates about ${e.kwhPerKwPerMonth} units a month for each kilowatt installed. Divide the units on your monthly bill by ${e.kwhPerKwPerMonth} to get a first estimate of the size.`),
    ul([
      `200 units a month: about ${Math.ceil((200 / e.kwhPerKwPerMonth) * 10) / 10} kW`,
      `300 units a month: about ${Math.ceil((300 / e.kwhPerKwPerMonth) * 10) / 10} kW`,
      `500 units a month: about ${Math.ceil((500 / e.kwhPerKwPerMonth) * 10) / 10} kW`,
    ]),
    p('The <a href="calculator.html">solar calculator</a> does this from your bill amount and shows the estimated saving.'),
    h('Working out the payback'),
    p('Payback is the system price divided by what it saves you each month. If a system costs the same as 40 months of savings, it has paid for itself in a little over three years, and it keeps generating for decades after that.'),
    p('Two things shorten the payback: a high monthly bill, because the most expensive units are the ones solar replaces first, and using power during the day, when the panels are generating. The payback tool on the <a href="financing.html#payback">financing page</a> lets you try your own bill and quoted price.'),
    h('Comparing quotations'),
    ul([
      'Compare the same system size and the same type. A 5 kW on-grid quotation and a 5 kW hybrid quotation are different products.',
      'Check what is included. A lower price that leaves out the structure, the cabling or the grid connection is not lower.',
      'Read the warranty terms for the panels, the inverter and the installation separately.',
      'Ask who services the system and how you reach them.',
    ]),
  ],
  questions: [
    { q: 'How much does a solar system cost in Sri Lanka?', a: 'The price depends on the system size, whether it includes a battery, the equipment chosen and the roof. We give a fixed quotation after a free site visit, with every item listed, so the figure you see is the figure you pay.' },
    { q: 'How do I know what size system I need?', a: `Divide the units on your monthly electricity bill by ${e.kwhPerKwPerMonth}. A home that uses 300 units a month needs about ${Math.ceil((300 / e.kwhPerKwPerMonth) * 10) / 10} kW. The solar calculator works it out from your bill amount.` },
    { q: 'How long does solar take to pay for itself?', a: 'Divide the system price by your monthly saving. Homes with higher bills recover the cost sooner, because solar replaces their most expensive units first.' },
    { q: 'Can I pay in instalments?', a: 'Yes. You can pay outright, use 0% credit card instalments for up to 60 months on selected cards, or take a bank loan. We prepare the documents your bank needs.' },
    { q: 'Is the cheapest quotation the best one?', a: 'Not always. Check that the quotations are for the same size and type, that the structure, cabling and grid connection are included, and what warranty and service come with each.' },
  ],
});
