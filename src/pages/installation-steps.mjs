import { guidePage, table, h, p, ul } from '../guide.mjs';

export default guidePage({
  slug: 'installation-steps.html',
  image: 'raised-structure',
  title: 'Solar Installation Process in Sri Lanka: step by step',
  heroTitle: 'From your first enquiry to your first solar unit',
  crumb: 'Installation steps',
  lead: 'Getting solar is a short series of steps. Some are ours, one is yours, and the grid connection belongs to CEB or LECO. This guide shows who does what.',
  description: 'The steps to install rooftop solar in Sri Lanka: enquiry, site visit, proposal, installation, CEB or LECO grid connection, and handover. Who does what at each stage.',
  ask: 'Hello Softlogic Energy, I would like to book a free site visit.',
  blocks: [
    h('The steps, and who does each one'),
    table(['Step', 'What happens', 'Who does it'], [
      ['1. Enquiry', 'You tell us your monthly bill, your location and the type of roof.', 'You'],
      ['2. Site visit', 'An engineer measures the roof, checks shade and structure, and looks at your meter and main board.', 'Softlogic Energy'],
      ['3. Proposal', 'You receive the system size, the equipment, the panel layout, the expected generation and a fixed price.', 'Softlogic Energy'],
      ['4. Agreement and payment plan', 'You confirm the order and choose how to pay: outright, card instalments or a bank loan.', 'You, with our help on the bank documents'],
      ['5. Grid application', 'The application and technical documents go to your electricity provider.', 'Softlogic Energy, on your behalf'],
      ['6. Installation', 'Structure, panels, inverter, cabling and protection are installed and tested.', 'Softlogic Energy'],
      ['7. Inspection and meter', 'Your provider inspects the system and installs the export meter.', 'CEB or LECO'],
      ['8. Switch-on and handover', 'The system is commissioned, the monitoring app is set up and you receive your documents.', 'Softlogic Energy'],
    ]),
    h('How long it takes'),
    p('Most home systems take a few days on site once the design is agreed. Larger commercial systems take longer and are planned around your operations. The inspection and the export meter are scheduled by CEB or LECO, so that part of the timeline is theirs. We keep you informed while it is in progress.'),
    h('What to have ready'),
    ul([
      'Your recent electricity bills, which show your account number and the units you use.',
      'Access to the roof, the meter and the main board on the day of the visit.',
      'Any plans to extend the building or add large appliances, so the system is sized for them.',
    ]),
    p('Your provider asks for certain documents with the grid application. We tell you exactly which ones apply to your connection and prepare the technical ones ourselves.'),
    h('After handover'),
    p('You can follow your generation on the monitoring app, and existing customers can follow their project and request service through the <a href="customer-portal.html">customer portal</a>. Service and warranty are explained on the <a href="support.html">support page</a>.'),
  ],
  questions: [
    { q: 'How long does it take to install solar in Sri Lanka?', a: 'Most home systems take a few days on site once the design is agreed. The grid connection is approved and scheduled by CEB or LECO, so that part of the timeline is theirs.' },
    { q: 'Who applies to CEB or LECO for the connection?', a: 'We prepare and submit the application and the technical documents on your behalf. Your provider then inspects the system and installs the export meter.' },
    { q: 'Is the site visit free?', a: 'Yes. An engineer visits, measures the roof and gives you a clear proposal. There is no charge and no obligation.' },
    { q: 'Do I need to be at home during installation?', a: 'Someone needs to give access to the roof, the meter and the main board. The power is switched off only for short periods while connections are made.' },
    { q: 'What do I receive at handover?', a: 'Your system documents and warranty details, the monitoring app set up on your phone, and the contact for service.' },
  ],
});
