// Questions and answers, shared by the home page and the support page.
export const allFaq = [
  { group: 'Savings and cost', q: 'How much can solar save me?', a: 'It depends on how many units you use. Under the domestic tariff effective 11 May 2026, every unit above 180 a month costs Rs. 100, so households above that level save the most. Enter your monthly bill in the <a href="calculator.html">solar calculator</a> for an estimate, and we confirm it after a site visit.' },
  { group: 'Savings and cost', q: 'How can I pay for a system?', a: 'You can pay outright, use 0% credit card instalments for up to 60 months on selected cards, or take a bank loan. We prepare the quotation and technical documents your bank needs. See <a href="financing.html">financing</a>.' },
  { group: 'Savings and cost', q: 'What size system do I need?', a: 'As a rough guide, each kilowatt of panels produces about 110 units a month in Sri Lanka. A home using 300 units a month usually needs around 3 kW. Roof space, shading and your daytime usage change the answer, which is why an engineer visits before we quote.' },
  { group: 'Savings and cost', q: 'Is the site visit really free?', a: 'Yes. An engineer measures the roof, checks shading and your electrical supply, and gives you a written proposal. There is no charge and no obligation to buy.' },

  { group: 'How it works', q: 'Will I still have power during a power cut?', a: 'With a hybrid system and battery, yes: your essential circuits keep running. A standard on-grid system switches off during a power cut. That is a safety rule that protects the people repairing the lines.' },
  { group: 'How it works', q: 'What is the difference between on-grid, hybrid and off-grid?', a: 'An on-grid system feeds your home and sends spare power to the grid. A hybrid system adds a battery, so you can store daytime solar for the evening and for power cuts. An off-grid system runs without any grid connection and suits sites the grid does not reach.' },
  { group: 'How it works', q: 'What happens to the power I do not use?', a: 'Spare units go to the grid through your electricity provider’s rooftop solar scheme and are credited or paid for under that scheme. The schemes open to new customers and their rates are set by the regulator and change from time to time. We explain the current options in your proposal and handle the application.' },
  { group: 'How it works', q: 'Is my roof suitable?', a: 'Most tile, sheet and concrete roofs are. We look at the direction and slope of the roof, its condition, the space free of shade and how the panels will be fixed. If the roof needs work first, we tell you before you spend anything.' },

  { group: 'Installation and service', q: 'How long does installation take?', a: 'Most home systems take a few days on site once the design is agreed. Larger commercial systems take longer and are planned around your operations. The grid connection is approved and scheduled by CEB or LECO, so that part of the timeline is theirs.' },
  { group: 'Installation and service', q: 'What does the warranty cover?', a: 'Softlogic Energy systems come with a 30-year Softlogic warranty. Panels, inverters and batteries each carry their own terms, and all of them are listed in your proposal and your agreement so you know exactly what is covered and for how long.' },
  { group: 'Installation and service', q: 'How much maintenance do panels need?', a: 'Very little. Panels have no moving parts. Keeping them clean and having the system inspected from time to time keeps generation high. Your monitoring app shows a drop in output early, and our service team can inspect and clean on request.' },
  { group: 'Installation and service', q: 'How do I get help after installation?', a: 'Sign in to the <a href="customer-portal.html">customer portal</a>, message us on WhatsApp or call the hotline on 077 888 2452. Have your name and installation address ready so we can find your system quickly.' },

  { group: 'For installers', q: 'Do you supply equipment to other installers?', a: 'Yes. Softlogic Energy Wholesale supplies panels, inverters and batteries to solar installers and dealers. Registered dealers can see the price list and request quotations at <a href="https://wholesale.softlogicenergy.lk" target="_blank" rel="noopener">wholesale.softlogicenergy.lk</a>.' },
];

const pick = (qs) => qs.map((q) => allFaq.find((f) => f.q === q));
export const homeFaq = pick([
  'How much can solar save me?',
  'How can I pay for a system?',
  'Will I still have power during a power cut?',
  'How long does installation take?',
  'What does the warranty cover?',
]);
