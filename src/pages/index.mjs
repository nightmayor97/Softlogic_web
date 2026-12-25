import { site } from '../site.config.mjs';
import { icon, btn, wa, links, sectionHead, checks, featureGrid, steps, faq, faqSchema, roofArt, projCard, ctaBand } from '../ui.mjs';
import { homeFaq } from '../faq.mjs';

const node = (x, y, ic, label, key) => `
  <g class="fl-node" data-node="${key}" transform="translate(${x} ${y})">
    <circle r="40" class="fl-ring"/><circle r="31" class="fl-disc"/>
    <svg x="-14" y="-14" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icon(ic).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>
    <text y="62" text-anchor="middle">${label}</text>
  </g>`;

const flow = `
<div class="flow" data-flow data-mode="day">
  <div class="flow-tabs" role="tablist" aria-label="Time of day">
    <button type="button" role="tab" aria-selected="true" data-mode="day">${icon('sun', 18)}Sunny day</button>
    <button type="button" role="tab" aria-selected="false" data-mode="night">${icon('clock', 18)}Evening</button>
    <button type="button" role="tab" aria-selected="false" data-mode="cut">${icon('bolt', 18)}Power cut</button>
  </div>
  <svg class="flow-svg" viewBox="56 54 648 322" role="img" aria-label="Diagram of energy moving between solar panels, the inverter, your home, the battery and the grid">
    <g class="fl-links">
      <path class="fl-base" d="M160 110 C250 110 270 200 340 200"/>
      <path class="fl-base" d="M420 200 C490 200 510 110 600 110"/>
      <path class="fl-base" d="M420 200 C490 200 510 300 600 300"/>
      <path class="fl-base" d="M340 200 C270 200 250 300 160 300"/>
      <path class="fl-dot" data-link="solar" d="M160 110 C250 110 270 200 340 200"/>
      <path class="fl-dot" data-link="home" d="M420 200 C490 200 510 110 600 110"/>
      <path class="fl-dot" data-link="batt" d="M420 200 C490 200 510 300 600 300"/>
      <path class="fl-dot" data-link="grid" d="M340 200 C270 200 250 300 160 300"/>
    </g>
    ${node(120, 110, 'panel', 'Solar panels', 'solar')}
    ${node(120, 300, 'tower', 'Grid', 'grid')}
    ${node(380, 200, 'bolt', 'Hybrid inverter', 'inv')}
    ${node(640, 110, 'home', 'Your home', 'home')}
    ${node(640, 300, 'battery', 'Battery', 'batt')}
  </svg>
  <div class="flow-caption" aria-live="polite">
    <h3 data-flow-title>Your roof runs the house and fills the battery</h3>
    <p data-flow-text>Panels power everything that is switched on. Spare energy charges the battery, and anything left over goes to the grid and is credited to your account.</p>
  </div>
</div>`;

const solutions = [
  { href: 'residential.html', icon: 'home', tag: 'Homes', title: 'Solar for homes', text: 'A rooftop system sized to your bill, your roof and the way your family uses power.', points: ['On-grid and hybrid systems', '0% card instalments up to 60 months', 'Monitor from your phone'] },
  { href: 'commercial.html', icon: 'factory', tag: 'Business', title: 'Solar for business', text: 'Engineered rooftop plants for factories, offices, hotels and warehouses that fix a large part of your energy cost.', points: ['Load study and yield report', 'Project finance guidance', 'Planned maintenance'] },
  { href: 'battery-storage.html', icon: 'battery', tag: 'Storage', title: 'Battery and hybrid', text: 'MAXMO hybrid inverters and batteries store daytime solar for the evening and keep you running through power cuts.', points: ['Backup for essential circuits', 'Use more of your own solar', 'Add to an existing system'] },
];

const film = site.reels.find((r) => r.wide);

const body = `
<section class="day" data-day>
  <div class="day-sky" aria-hidden="true">
    <div class="day-orbit">
    <span class="day-stars"></span>
    <svg class="day-arc" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M8.00 78.00 L10.10 72.82 L12.20 67.68 L14.30 62.59 L16.40 57.60 L18.50 52.74 L20.60 48.04 L22.70 43.52 L24.80 39.21 L26.90 35.14 L29.00 31.33 L31.10 27.81 L33.20 24.60 L35.30 21.73 L37.40 19.19 L39.50 17.02 L41.60 15.23 L43.70 13.82 L45.80 12.81 L47.90 12.20 L50.00 12.00 L52.10 12.20 L54.20 12.81 L56.30 13.82 L58.40 15.23 L60.50 17.02 L62.60 19.19 L64.70 21.73 L66.80 24.60 L68.90 27.81 L71.00 31.33 L73.10 35.14 L75.20 39.21 L77.30 43.52 L79.40 48.04 L81.50 52.74 L83.60 57.60 L85.70 62.59 L87.80 67.68 L89.90 72.82 L92.00 78.00"/></svg>
    <span class="day-sun"></span>
    <span class="day-moon"></span>
    </div>
    <img class="day-ground" src="assets/img/projects/hills-array.jpg" alt="" fetchpriority="high">
  </div>
  <div class="wrap hero-in day-in">
    <div class="hero-copy">
      <p class="chip day-live"><i aria-hidden="true"></i><span data-day-clock>Live in Colombo</span></p>
      <p class="hero-kicker">Solar power systems in Sri Lanka</p>
      <h1 data-day-title>The sun is up. Put it to <em>work</em>.</h1>
      <p class="lead">Softlogic Energy designs, installs and looks after solar systems for homes and businesses across Sri Lanka. One team from the first site visit to the thirtieth year.</p>
      <p class="day-now" aria-live="polite"><strong data-day-kw>0.0 kW</strong><span data-day-line>from a typical roof right now</span></p>
      <div class="actions">
        ${btn('Calculate my savings', links.calculator, 'sun', 'arrow')}
        ${btn('Book a free site visit', links.visit, 'ghost-light')}
      </div>
    </div>

    <form class="est-card" data-estimator="mini" action="calculator.html" method="get" aria-labelledby="est-title">
      <p class="eyebrow">Quick estimate</p>
      <h2 id="est-title">What is your monthly electricity bill?</h2>
      <div class="est-bill">
        <output id="est-bill-out" for="est-bill" data-out="bill">Rs. 25,000</output>
        <input id="est-bill" name="bill" type="range" min="5000" max="150000" step="1000" value="25000" aria-label="Monthly electricity bill in rupees">
        <div class="est-scale" aria-hidden="true"><span>Rs. 5,000</span><span>Rs. 150,000</span></div>
      </div>
      <dl class="est-out">
        <div><dt>Suggested system</dt><dd data-out="size">3.5 kW</dd><small data-out="panels">6 panels</small></div>
        <div class="good"><dt>Estimated saving</dt><dd data-out="save">Rs. 23,400</dd><small>every month</small></div>
        <div><dt>Bill after solar</dt><dd data-out="after">Rs. 1,600</dd><small>estimated</small></div>
      </dl>
      <button class="btn btn-primary btn-block" type="submit"><span>See the full calculation</span>${icon('arrow', 18)}</button>
      <p class="fine">Indicative only. Uses the ${site.estimator.tariffLabel} and assumes your solar units offset your grid units. A site visit confirms the figures.</p>
    </form>
  </div>
  <div class="wrap day-scrub">
    <div class="day-scrub-head"><label for="day-time">Drag the sun through the day</label><button type="button" class="day-reset" data-day-reset hidden>Back to live</button></div>
    <input id="day-time" type="range" min="0" max="1439" step="5" value="720" data-day-range aria-label="Time of day in Colombo">
    <div class="day-ticks" aria-hidden="true"><span>Midnight</span><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span></div>
  </div>
</section>

<section class="trust marquee" aria-label="Clients">
  <p class="wrap">Trusted by homes and businesses, including</p>
  <div class="marquee-track">
    <ul>${site.clients.map((c) => `<li>${c}</li>`).join('')}</ul>
    <ul aria-hidden="true">${site.clients.map((c) => `<li>${c}</li>`).join('')}</ul>
  </div>
</section>

<section class="sec sec-tint" id="film">
  <div class="wrap film-split">
    <div>
      ${sectionHead({ eyebrow: 'Watch', title: 'Meet MAXMO, our hybrid system' })}
      <p class="lead">See how a MAXMO hybrid inverter and battery keep a home running on its own solar, day and night and through power cuts.</p>
      <div class="actions">${btn('Battery and hybrid', 'battery-storage.html', 'primary', 'arrow')}${btn('Watch on Facebook', film.url, 'outline', 'facebook')}</div>
    </div>
    <div class="player" data-video="${film.url}">
      <button type="button" class="player-btn" aria-label="Play the MAXMO film">
        <img src="${film.image}" alt="Still from the MAXMO film: a family home with rooftop solar, a MAXMO battery on the wall and an electric car charging" loading="lazy">
        <span class="player-play" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.500v13l11-6.500z"/></svg></span>
      </button>
    </div>
  </div>
</section>

<section class="sec" id="solutions">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'What we do', title: 'One partner for every kind of roof', lead: 'Whether you want a smaller household bill, a lower cost per unit for your factory or power that stays on when the grid goes off, the work starts the same way: with your bill and your roof.' })}
    <div class="sol-grid">
      ${solutions.map((s) => `
      <a class="sol" href="${s.href}">
        <span class="sol-ic">${icon(s.icon, 28)}</span>
        <p class="tag">${s.tag}</p>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
        ${checks(s.points)}
        <span class="more">Learn more ${icon('arrow', 18)}</span>
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="sec sec-tint" id="why">
  <div class="wrap">
    <div class="split">
      ${sectionHead({ eyebrow: 'Why Softlogic Energy', title: 'A solar system lasts decades. So should the company behind it.', lead: 'Panels keep working for 25 years or more. You need an installer who will still answer the phone then. Softlogic Energy is backed by Softlogic Holdings PLC, one of Sri Lanka’s largest groups, in business since 1991.' })}
      <dl class="stats">
        ${site.stats.map((s) => `<div><dt>${s.label}</dt><dd><span data-count="${s.value}">${s.value.toLocaleString('en-US')}</span><small>${s.suffix}</small></dd></div>`).join('')}
      </dl>
    </div>
    ${featureGrid([
      { icon: 'shield', title: '30-year Softlogic warranty', text: 'Your system is covered by a warranty from a group you already know. The cover for each component is written into your proposal.' },
      { icon: 'card', title: 'Payment plans that fit', text: 'Spread the cost with 0% credit card instalments for up to 60 months, or with a bank loan arranged with our help.' },
      { icon: 'compass', title: 'Engineered for your roof', text: 'An engineer measures the roof, checks shading and studies your bills before proposing a size. Nothing is sold from a price list alone.' },
      { icon: 'panel', title: 'Proven equipment', text: 'AE Solar and ELITE Solar panels, Sunways inverters and MAXMO hybrid inverters and batteries, chosen for Sri Lankan heat, humidity and coastal air.' },
      { icon: 'app', title: 'See every unit you generate', text: 'A phone app shows what your panels are producing right now, and how today compares with last week or last year.' },
      { icon: 'wrench', title: 'Service after the sale', text: 'Our own service team handles cleaning advice, inspections and repairs islandwide. Raise a request through the customer portal or by phone.' },
    ])}
  </div>
</section>

<section class="sec sec-dark" id="how-it-works">
  <div class="wrap flow-wrap">
    <div>
      ${sectionHead({ eyebrow: 'How a hybrid system works', title: 'Follow the power through your day', lead: 'Pick a moment and watch where the electricity goes. An on-grid system works the same way without the battery, and switches off during a power cut for the safety of line crews.' })}
      ${btn('Explore battery and hybrid', 'battery-storage.html', 'ghost-light', 'arrow')}
    </div>
    ${flow}
  </div>
</section>

<section class="sec" id="tools">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Online tools', title: 'Plan it, track it and look after it online', lead: 'From your first estimate to your tenth year of generation, you can see where things stand without waiting for a call back.' })}
    <div class="bento">
      <article class="tool tool-calc">
        <div class="tool-copy">
          <span class="feature-ic">${icon('calculator', 24)}</span>
          <h3>Solar calculator</h3>
          <p>Enter your monthly bill and see the system size you need, what it should save each month and what that adds up to over 20 years.</p>
          <div class="actions">${btn('Open the calculator', links.calculator, 'primary', links.calculatorIsLive ? 'arrowUpRight' : 'arrow')}${links.calculatorIsLive ? btn('Quick estimate', links.quickEstimate, 'outline') : ''}</div>
        </div>
        <div class="mock mock-chart" aria-hidden="true">
          <p class="mock-label">Cumulative savings, 20 years</p>
          <svg viewBox="0 0 320 150" preserveAspectRatio="none"><defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f28c0f" stop-opacity=".35"/><stop offset="1" stop-color="#f28c0f" stop-opacity="0"/></linearGradient></defs>
            <path d="M0 37.500h320M0 75h320M0 112.500h320" stroke="#dfe3da" stroke-dasharray="3 5"/>
            <path d="M0 140 C60 132 110 116 160 92 S260 34 320 8 V150 H0z" fill="url(#ar)"/>
            <path d="M0 140 C60 132 110 116 160 92 S260 34 320 8" fill="none" stroke="#f28c0f" stroke-width="3" stroke-linecap="round"/>
            <circle cx="320" cy="8" r="5" fill="#f28c0f" stroke="#fff" stroke-width="2"/>
          </svg>
          <div class="mock-axis"><span>Year 1</span><span>Year 10</span><span>Year 20</span></div>
        </div>
      </article>
      <article class="tool tool-portal">
        <span class="feature-ic">${icon('lock', 24)}</span>
        <h3>Customer portal</h3>
        <p>For Softlogic Energy customers. Follow your installation, find your documents and warranty details, and ask for service.</p>
        <ul class="mock mock-list" aria-hidden="true">
          <li class="done"><span></span>Site visit<em>Done</em></li>
          <li class="done"><span></span>System design<em>Done</em></li>
          <li class="now"><span></span>Installation<em>This week</em></li>
          <li><span></span>Grid connection<em>Next</em></li>
        </ul>
        ${btn(links.portalIsLive ? 'Sign in to the portal' : 'About the portal', links.portal, 'outline', links.portalIsLive ? 'lock' : 'arrow')}
      </article>
      <article class="tool tool-app">
        <span class="feature-ic">${icon('app', 24)}</span>
        <h3>Live monitoring</h3>
        <p>Watch your generation by the hour on your phone and spot a problem the day it starts.</p>
        <div class="mock mock-bars" aria-hidden="true">${[18, 34, 58, 80, 96, 88, 70, 46, 22].map((h) => `<i style="height:${h}%"></i>`).join('')}</div>
        <div class="mock-axis" aria-hidden="true"><span>6 am</span><span>Noon</span><span>6 pm</span></div>
      </article>
    </div>
  </div>
</section>

<section class="sec sec-tint" id="process">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'How it goes', title: 'Five steps from enquiry to your first solar unit', lead: 'You deal with one team the whole way. We handle the design, the installation and the paperwork with your electricity provider.' })}
    ${steps([
      { title: 'Tell us about your bill', text: 'Use the calculator or send us a recent bill. You get a first estimate of size and savings straight away.' },
      { title: 'Free site visit', text: 'An engineer measures your roof, checks shading and the wiring, and listens to how you use power.' },
      { title: 'Fixed proposal', text: 'You receive the panel layout, the expected generation, the equipment list, the price and your payment options.' },
      { title: 'Installation', text: 'Our crews mount the panels, install the inverter and battery, and test the system before handover.' },
      { title: 'Grid connection and care', text: 'We prepare the application for CEB or LECO, set up your monitoring app and stay on call for service.' },
    ])}
  </div>
</section>

<section class="sec" id="projects">
  <div class="wrap">
    <div class="head-row">
      ${sectionHead({ eyebrow: 'Projects', title: 'Systems already at work', lead: 'More than 1,500 projects delivered, from family homes to industrial rooftops.' })}
      ${btn('See all projects', 'projects.html', 'outline', 'arrow')}
    </div>
    <div class="proj-grid">
      ${site.projects.filter((p) => p.feature).map((p) => projCard(p)).join('')}
    </div>
  </div>
</section>

<section class="sec sec-navy" id="financing">
  <div class="wrap fin">
    <div>
      ${sectionHead({ eyebrow: 'Paying for it', title: 'Go solar without paying for it all at once', lead: 'Most customers spread the cost. In many cases the monthly instalment is smaller than the saving on the electricity bill, so the system pays its own way from the first month.' })}
      <div class="actions">
        ${btn('See financing options', 'financing.html', 'sun', 'arrow')}
        ${btn('Ask about a plan', wa('Hello Softlogic Energy, I would like to know about payment plans for a solar system.'), 'ghost-light', 'whatsapp')}
      </div>
    </div>
    <ul class="fin-cards">
      <li><span class="fin-big">0%</span><div><h3>Credit card instalments</h3><p>Interest-free plans for up to 60 months on selected cards.</p></div></li>
      <li><span class="fin-big">${icon('building', 34)}</span><div><h3>Bank loans</h3><p>We prepare the quotation and technical documents your bank asks for.</p></div></li>
      <li><span class="fin-big">${icon('handshake', 34)}</span><div><h3>Business finance</h3><p>Leasing and project finance guidance for commercial rooftops.</p></div></li>
    </ul>
  </div>
</section>

<section class="sec" id="group">
  <div class="wrap group">
    <div class="group-card">
      <p class="eyebrow">Our group</p>
      <h2>The strength of Softlogic behind your system</h2>
      <p>Softlogic Holdings PLC started in 1991 with 12 people and is now one of Sri Lanka’s leading conglomerates, with more than 8,000 employees across healthcare, retail, financial services, ICT, automobiles and leisure.</p>
      <p>Softlogic Energy brings that reach and service culture to solar, so the promise made on the day you sign is still honoured decades later.</p>
      ${btn('About Softlogic Energy', 'about.html', 'outline', 'arrow')}
    </div>
    <ul class="sectors" aria-label="Softlogic Group sectors">
      ${[['Healthcare', 'shield'], ['Retail', 'card'], ['Financial services', 'chart'], ['ICT', 'app'], ['Automobiles', 'truck'], ['Leisure', 'hotel'], ['Energy', 'sun']].map(([n, ic]) => `<li${n === 'Energy' ? ' class="is-us"' : ''}>${icon(ic, 22)}<span>${n}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="sec sec-dark" id="videos">
  <div class="wrap">
    <div class="head-row">
      ${sectionHead({ eyebrow: 'From our Facebook page', title: 'See us at work', lead: 'Short films on how solar, storage and our payment plans work.', dark: true })}
      ${btn('Follow Softlogic Energy', site.links.facebook, 'ghost-light', 'facebook')}
    </div>
    <div class="reels reels-3">
      ${site.reels.filter((r) => !r.wide).map((r) => `<a class="reel${r.wide ? ' reel-wide' : ''}" href="${r.url}" target="_blank" rel="noopener">
        <img src="${r.image}" alt="" loading="lazy">
        <span class="reel-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.500v13l11-6.500z"/></svg></span>
        <span class="reel-cap"><strong>${r.title}</strong><small>${r.note}</small></span>
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="sec sec-tint" id="faq">
  <div class="wrap narrow-split">
    <div>
      ${sectionHead({ eyebrow: 'Questions', title: 'What people ask before they go solar' })}
      <p class="lead">Can’t find your question? Our team answers on WhatsApp.</p>
      <div class="actions">${btn('All questions', 'support.html#faq', 'outline', 'arrow')}${btn('Solar guides', 'guides.html', 'outline')}${btn('Ask on WhatsApp', wa('Hello Softlogic Energy, I have a question about solar.'), 'quiet', 'whatsapp')}</div>
    </div>
    ${faq(homeFaq)}
  </div>
</section>

${ctaBand()}
`;

export default {
  slug: 'index.html',
  title: 'Solar Power Systems in Sri Lanka | Softlogic Energy',
  description: 'Softlogic Energy designs, installs and services solar systems across Sri Lanka. 30-year Softlogic warranty, 0% card instalments up to 60 months, islandwide service. Calculate your savings.',
  schema: faqSchema(homeFaq),
  body,
};
