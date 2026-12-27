// Area pages. Town lists come from the company's own installation records; no customer details are used.
import { btn, wa, links, sectionHead, pageHero, faq, faqSchema, ctaBand } from './ui.mjs';
import { h, p, ul } from './guide.mjs';

export const areas = [
  {
    key: 'colombo', name: 'Colombo', image: 'city-rooftop',
    lead: 'From Piliyandala to Battaramulla, more of our systems are on roofs in Colombo district than anywhere else.',
    intro: 'Colombo district is where we install most. City plots are tight and neighbours are close, so the work starts with a careful look at how much clear roof you have and what shades it.',
    towns: ['Piliyandala', 'Homagama', 'Battaramulla', 'Pannipitiya', 'Malabe', 'Nugegoda', 'Maharagama', 'Dehiwala', 'Polgasowita', 'Rajagiriya', 'Kotte', 'Kolonnawa', 'Angoda', 'Moratuwa', 'Ratmalana', 'Athurugiriya', 'Boralesgamuwa', 'Kaduwela', 'Hokandara', 'Kottawa', 'Wellampitiya', 'Madiwela', 'Mount Lavinia', 'Kollupitiya', 'Bambalapitiya', 'Wellawatte', 'Kesbewa', 'Kalubowila', 'Avissawella'],
    notes: [
      'Roof space is often the limit. We measure the usable area and design around water tanks, dish antennas and stairwell roofs.',
      'Taller buildings next door can shade part of a roof for some hours. The site visit checks shade across the day before we fix the layout.',
      'Parts of the district are served by LECO and the rest by CEB. We prepare the application for whichever supplies your address.',
    ],
  },
  {
    key: 'gampaha', name: 'Gampaha', image: 'green-roof-home',
    lead: 'Kandana, Kadawatha, Kiribathgoda, Yakkala and the towns around them are among our busiest areas.',
    intro: 'Gampaha district mixes suburban homes, larger garden plots and industrial zones. Roofs here are often bigger than in the city, which gives more freedom in sizing a system.',
    towns: ['Gampaha', 'Kandana', 'Kadawatha', 'Kiribathgoda', 'Yakkala', 'Ja-Ela', 'Ragama', 'Kelaniya', 'Wattala', 'Minuwangoda', 'Divulapitiya', 'Nittambuwa', 'Biyagama', 'Siyambalape', 'Makola', 'Ekala', 'Kotugoda', 'Mirigama', 'Imbulgoda', 'Malwana'],
    notes: [
      'Coconut palms and garden trees are the usual source of shade. We check where their shadows fall before choosing which roof faces to use.',
      'Homes near factories and main roads collect dust faster, so panels there need cleaning more often.',
      'Businesses in the industrial zones use most of their power in daylight, which suits solar well.',
    ],
  },
  {
    key: 'negombo', name: 'Negombo', image: 'coastal-home',
    lead: 'We install along the coast from Ja-Ela through Negombo and north towards Wennappuwa.',
    intro: 'Sea air is the main thing that sets a coastal installation apart. Fixings, structure and cable routes are chosen with salt in mind, and panels need a rinse more often.',
    towns: ['Negombo', 'Katunayake', 'Seeduwa', 'Ja-Ela', 'Ekala', 'Kotugoda', 'Wennappuwa', 'Lunuwila'],
    notes: [
      'Salt spray leaves a film on the glass that rain does not fully remove. Regular rinsing keeps output up.',
      'Mounting structure and fixings near the sea need to resist corrosion. We specify them for the location.',
      'Guest houses, hotels and restaurants in the area run cooling and kitchens through the day, when solar produces most.',
    ],
  },
  {
    key: 'kalutara', name: 'Kalutara', image: 'coastal-home-2',
    lead: 'We install across Kalutara district, from Panadura and Bandaragama to Horana and Matugama.',
    intro: 'Kalutara district runs from the coast to wetter inland towns. The coastal belt needs protection from salt, and inland the heavier rain makes sound roof fixing and sealing the priority.',
    towns: ['Kalutara', 'Panadura', 'Bandaragama', 'Horana', 'Beruwala', 'Agalawatta', 'Matugama'],
    notes: [
      'Near the sea, fixings and structure are chosen to resist corrosion, and panels need rinsing more often.',
      'Inland, heavy rain makes roof sealing important. Every fixing point is sealed and checked.',
      'Tall trees are common around homes here. We check shade across the day before fixing the layout.',
    ],
  },
  {
    key: 'kandy', name: 'Kandy', image: 'hills-array',
    lead: 'We install in Kandy and the towns around it, from Katugastota and Peradeniya to Gampola and Digana.',
    intro: 'Hill-country roofs face many directions and sit at steeper pitches, and nearby slopes and trees can shade them for part of the day. A good design here depends on choosing the right roof faces.',
    towns: ['Kandy', 'Katugastota', 'Peradeniya', 'Gampola', 'Kadugannawa', 'Ampitiya', 'Menikhinna', 'Digana'],
    notes: [
      'A hillside or a line of trees can shade a roof in the morning or evening. We check this on site before recommending a size.',
      'Homes often have several roof faces. We place panels on the faces with the best sun and can split them between two.',
      'Access to hillside homes varies. The site visit also covers how equipment will reach the roof safely.',
    ],
  },
  {
    key: 'matara', name: 'Matara', image: 'tile-roof',
    lead: 'Matara is one of our most active areas in the south.',
    intro: 'The south coast has strong sun for much of the year and sea air to design for. We install for homes and businesses in Matara and the surrounding area.',
    towns: ['Matara'],
    notes: [
      'Sea air means fixings and structure are chosen to resist corrosion.',
      'Panels near the coast need rinsing more often to clear salt.',
      'Clay tile roofs are common. We use fixings made for tile, so tiles are not cracked or left open to leaks.',
    ],
  },
  {
    key: 'galle', name: 'Galle', image: 'village-home',
    lead: 'We install in Galle, Karapitiya, Ambalangoda and nearby towns.',
    intro: 'Galle district combines coastal homes, guest houses and inland villages. As elsewhere on the coast, salt and sound roof fixing are the two things the design has to get right.',
    towns: ['Galle', 'Karapitiya', 'Ambalangoda'],
    notes: [
      'Fixings and structure near the sea are chosen to resist corrosion.',
      'Villas and guest houses use much of their power in the day for cooling and hot water, which suits solar.',
      'Older tiled roofs are checked for condition before panels go on.',
    ],
  },
  {
    key: 'kurunegala', name: 'Kurunegala', image: 'raised-structure',
    lead: 'We install in Kurunegala, Kuliyapitiya, Alawwa, Wariyapola and the towns between.',
    intro: 'Kurunegala district has long sunny spells and larger plots, which often leaves room for a bigger system or a raised structure where the roof is not suitable.',
    towns: ['Kurunegala', 'Kuliyapitiya', 'Alawwa', 'Wariyapola'],
    notes: [
      'Dry spells mean dust settles on the panels. A rinse after a long dry period brings output back.',
      'Where a roof is shaded or not strong enough, a raised structure in the garden or over a car port is an option.',
      'Coconut palms are the usual source of shade. We check where their shadows fall across the day.',
    ],
  },
];

export const areaSlug = (a) => `solar-${a.key}.html`;

// Towns outside the eight area pages where systems are also installed.
export const elsewhere = [
  { region: 'Hill country and Sabaragamuwa', towns: ['Kegalle', 'Warakapola', 'Kotagala', 'Welimada', 'Rattota', 'Ginigathhena', 'Badulla', 'Mahiyanganaya', 'Ratnapura'] },
  { region: 'North Central and North Western', towns: ['Anuradhapura', 'Dambulla', 'Polonnaruwa', 'Puttalam', 'Kalpitiya'] },
  { region: 'East and North', towns: ['Ampara', 'Batticaloa', 'Vavuniya'] },
];

const chips = (towns) => `<ul class="towns">${towns.map((t) => `<li>${t}</li>`).join('')}</ul>`;

export const coverage = () => `
<section class="sec" id="areas">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Where we have installed', title: 'Roofs across the island', lead: 'Towns where Softlogic Energy systems are installed, taken from our installation records. We also serve the areas between them.' })}
    <div class="area-grid">
      ${areas.map((a) => `<article class="area-card"><h3><a href="${areaSlug(a)}">${a.name}</a></h3>${chips(a.towns)}<p><a class="link" href="${areaSlug(a)}">Solar in ${a.name}</a></p></article>`).join('')}
      ${elsewhere.map((e) => `<article class="area-card"><h3>${e.region}</h3>${chips(e.towns)}</article>`).join('')}
    </div>
  </div>
</section>`;

export const areaPage = (a) => {
  const one = a.towns.length === 1;
  const questions = [
    { q: `Does Softlogic Energy install solar in ${a.name}?`, a: one ? `Yes. We install for homes and businesses in ${a.name} and the surrounding area.` : `Yes. We have installed in ${a.towns.slice(0, 5).join(', ')} and other towns in the area, for homes and businesses.` },
    { q: `Is the site visit in ${a.name} free?`, a: 'Yes. An engineer visits, measures the roof and checks shade and wiring. The visit is free and you are not obliged to buy.' },
    { q: `What size system do homes in ${a.name} usually choose?`, a: 'A 5 kW on-grid system is the most common choice among our home customers. The right size for you depends on your monthly bill and the clear roof area, which we confirm at the site visit.' },
    { q: `Who connects my system to the grid in ${a.name}?`, a: 'CEB or LECO, whichever supplies your address. We prepare the application and the technical documents and coordinate the connection.' },
  ];
  return {
    slug: areaSlug(a),
    title: `Solar Panels in ${a.name}, Sri Lanka`,
    crumb: `Solar in ${a.name}`,
    parent: { name: 'Projects', slug: 'projects.html' },
    description: `Solar panel installation in ${a.name} by Softlogic Energy. ${one ? `Homes and businesses in ${a.name} and nearby.` : `Systems installed in ${a.towns.slice(0, 4).join(', ')} and nearby.`} Free site visit, 30-year Softlogic warranty.`,
    schema: faqSchema(questions),
    body: `
${pageHero({
  image: a.image,
  eyebrow: 'Areas we serve',
  title: `Solar for homes and businesses in ${a.name}`,
  lead: a.lead,
  crumbs: [{ label: 'Projects', href: 'projects.html' }, { label: `Solar in ${a.name}` }],
  actions: btn('Book a free site visit', 'contact.html#enquiry', 'sun', 'arrow') + btn('Ask a consultant', wa(`Hello Softlogic Energy, I would like solar for a property in ${a.name}.`), 'ghost-light', 'whatsapp'),
})}

<section class="sec">
  <div class="wrap guide-body">
    <p class="guide-intro">${a.intro}</p>
    ${h(one ? `Where we install in ${a.name}` : `Towns where we have installed in ${a.name}`)}
    ${chips(a.towns)}
    ${p(one ? 'We serve the town and the surrounding area.' : 'These come from our installation records. We also serve the areas between them.')}
    ${h(`What to know about solar in ${a.name}`)}
    ${ul(a.notes)}
    ${h('What we install')}
    ${ul([
      '<a href="residential.html">Solar for homes</a>: on-grid systems sized to your bill. The 5 kW system is our most common home installation.',
      '<a href="commercial.html">Solar for business</a>: shops, offices, factories, hotels and warehouses.',
      '<a href="battery-storage.html">Battery and hybrid systems</a>: power through the night and through power cuts.',
    ])}
    ${h('How it works')}
    ${p('Tell us your monthly bill and where the property is. An engineer visits free of charge, you receive a fixed proposal, we install, and CEB or LECO connects the system. Our guide <a href="installation-steps.html">from enquiry to grid connection</a> covers each step.')}
  </div>
</section>

<section class="sec sec-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Questions', title: `Solar in ${a.name}: what people ask` })}
    ${faq(questions)}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Other areas', title: 'We install across the island' })}
    <ul class="towns towns-links">${areas.filter((x) => x.key !== a.key).map((x) => `<li><a href="${areaSlug(x)}">${x.name}</a></li>`).join('')}<li><a href="projects.html#areas">All areas</a></li></ul>
  </div>
</section>
${ctaBand()}
`,
  };
};
