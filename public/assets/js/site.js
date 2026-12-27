/* Softlogic Energy: site behaviour. No dependencies. */
/* T(text) returns the text in the page's language; the build fills window.SLE.t. */
var T = function (s, v) { var d = window.SLE && window.SLE.t, o = (d && d[s]) || s; return v ? o.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : o; };
(function () {
  'use strict';
  var doc = document;
  var ROOT = ((doc.currentScript && doc.currentScript.src) || '').replace(/assets\/js\/site\.js.*$/, '');
  var root = doc.documentElement;
  root.classList.add('js');
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cfg = (window.SLE && window.SLE.estimator) || null;
  var calc = window.SLECalc;

  var num = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var rs = function (n, step) { step = step || 100; return T('Rs.') + ' ' + num(Math.round(n / step) * step); };
  var rsBig = function (n) { return n >= 1e6 ? T('Rs.') + ' ' + T('{n} million', { n: (n / 1e6).toFixed(1) }) : rs(n, 1000); };
  var set = function (scope, key, text) { $$('[data-out="' + key + '"]', scope).forEach(function (el) { el.textContent = text; }); };

  /* Year in footer */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Navigation */
  var toggle = $('.nav-toggle');
  var nav = $('#main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? T('Close menu') : T('Open menu'));
    });
  }
  $$('.has-menu').forEach(function (item) {
    var button = $('button', item);
    var desktop = window.matchMedia('(min-width: 1121px)');
    var setOpen = function (open) { item.classList.toggle('open', open); button.setAttribute('aria-expanded', String(open)); };
    button.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!item.classList.contains('open')); });
    item.addEventListener('mouseenter', function () { if (desktop.matches) setOpen(true); });
    item.addEventListener('mouseleave', function () { if (desktop.matches) setOpen(false); });
    doc.addEventListener('click', function (e) { if (!item.contains(e.target)) setOpen(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && item.classList.contains('open')) { setOpen(false); button.focus(); } });
  });

  /* Range sliders: paint the filled part of the track */
  var paint = function (input) {
    var min = +input.min || 0, max = +input.max || 100;
    input.style.setProperty('--p', ((input.value - min) / (max - min)) * 100 + '%');
  };
  $$('input[type=range]').forEach(function (input) { paint(input); input.addEventListener('input', function () { paint(input); }); });

  /* Solar estimator: hero card ("mini") and calculator page ("full") */
  $$('[data-estimator]').forEach(function (form) {
    if (!cfg || !calc) return;
    var full = form.getAttribute('data-estimator') === 'full';
    var bill = $('input[type=range]', form);
    var cover = $('#calc-cover', form);
    var waLink = $('[data-wa-estimate]', form);

    if (full) {
      var q = parseInt(new URLSearchParams(location.search).get('bill'), 10);
      if (q >= +bill.min && q <= +bill.max) { bill.value = q; paint(bill); }
    }

    var update = function () {
      var b = +bill.value;
      var share = cover ? +cover.value / 100 : 0.8;
      var r = calc.estimate(b, share, cfg);
      set(form, 'bill', rs(b, 1000));
      set(form, 'bill2', rs(b, 1000));
      set(form, 'size', r.kw.toFixed(1) + ' kW');
      set(form, 'panels', T('{n} panels', { n: r.panels }));
      set(form, 'save', rs(r.saving));
      set(form, 'after', rs(r.after));
      if (!full) return;

      var twenty = 0;
      for (var y = 0; y < 20; y++) {
        var gen = r.generation * Math.pow(0.992, y);
        twenty += Math.max(0, b - calc.billFromUnits(Math.max(0, r.units - gen), cfg)) * 12;
      }
      set(form, 'units', T('{n} units', { n: num(r.units) }));
      set(form, 'cover', cover.value + '%');
      set(form, 'gen', T('{n} units a month', { n: num(r.generation) }));
      set(form, 'roof', T('{n} sq ft', { n: num(r.roof) }));
      set(form, 'year', rs(r.yearly, 1000));
      set(form, 'twenty', rsBig(twenty));
      var bar = $('[data-bar="after"]', form);
      if (bar) bar.style.width = Math.max(2, (r.after / b) * 100) + '%';
      if (waLink) {
        var type = ($('input[name="calc-type"]:checked', form) || {}).value || 'On-grid';
        var text = [
          'Hello Softlogic Energy, I used the solar calculator on your website.',
          'Monthly bill: ' + rs(b, 1000) + ' (about ' + num(r.units) + ' units)',
          'Suggested system: ' + r.kw.toFixed(1) + ' kW, ' + r.panels + ' panels, ' + type,
          'Estimated saving: ' + rs(r.saving) + ' a month',
          'Please arrange a free site visit and a proposal.',
          'My name:',
          'My location:'
        ].join('\n');
        waLink.href = 'https://wa.me/' + window.SLE.whatsapp + '?text=' + encodeURIComponent(text);
      }
    };
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    update();
  });

  /* Instalment calculator */
  $$('[data-loan]').forEach(function (form) {
    if (!calc) return;
    var update = function () {
      var amount = Math.max(0, +$('#loan-amount', form).value || 0);
      var months = +$('#loan-months', form).value;
      var rate = Math.max(0, +$('#loan-rate', form).value || 0);
      var emi = calc.instalment(amount, months, rate);
      set(form, 'emi', rs(emi, 1));
      set(form, 'total', rs(emi * months, 1));
    };
    form.addEventListener('input', update);
    update();
  });

  /* Energy flow diagram */
  var modes = {
    day: {
      links: { solar: 'fwd', home: 'fwd', batt: 'fwd', grid: 'fwd' }, on: ['solar', 'home', 'batt', 'grid'], off: [],
      title: T('Your roof runs the house and fills the battery'),
      text: T('Panels power everything that is switched on. Spare energy charges the battery, and anything left over goes to the grid and is credited to your account.')
    },
    night: {
      links: { solar: 'off', home: 'fwd', batt: 'rev', grid: 'rev' }, on: ['home', 'batt'], off: ['solar'],
      title: T('The battery takes over after sunset'),
      text: T('The solar you stored at midday now runs the evening: lights, fans, the TV and the fridge. The grid only tops up if the battery runs low.')
    },
    cut: {
      links: { solar: 'off', home: 'fwd', batt: 'rev', grid: 'off' }, on: ['home', 'batt'], off: ['grid', 'solar'],
      title: T('The grid is down. Your home is not.'),
      text: T('The inverter disconnects from the grid in a moment and feeds your essential circuits from the battery. In daylight the panels keep charging it.')
    }
  };
  $$('[data-flow]').forEach(function (flow) {
    var apply = function (name) {
      var m = modes[name];
      flow.setAttribute('data-mode', name);
      $$('[role=tab]', flow).forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-mode') === name)); });
      $$('.fl-dot', flow).forEach(function (p) { p.setAttribute('data-state', m.links[p.getAttribute('data-link')]); });
      $$('.fl-node', flow).forEach(function (n) {
        var k = n.getAttribute('data-node');
        n.toggleAttribute('data-on', m.on.indexOf(k) > -1);
        n.toggleAttribute('data-off', m.off.indexOf(k) > -1);
      });
      $('[data-flow-title]', flow).textContent = m.title;
      $('[data-flow-text]', flow).textContent = m.text;
    };
    $$('[role=tab]', flow).forEach(function (t) { t.addEventListener('click', function () { apply(t.getAttribute('data-mode')); }); });
    apply('day');
  });

  /* Project filter */
  $$('.filter').forEach(function (bar) {
    var cards = $$('[data-projects] .proj');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      $$('button', bar).forEach(function (x) { x.classList.toggle('is-on', x === b); });
      var f = b.getAttribute('data-filter');
      cards.forEach(function (c) { c.hidden = f !== 'all' && c.getAttribute('data-type') !== f; });
    });
  });

  /* Enquiry form: opens WhatsApp or the visitor's email app with the message ready */
  $$('[data-enquiry]').forEach(function (form) {
    var error = $('.form-error', form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var channel = (e.submitter && e.submitter.getAttribute('data-send')) || 'whatsapp';
      var ok = true;
      $$('[required]', form).forEach(function (input) {
        var bad = !input.value.trim();
        input.setAttribute('aria-invalid', String(bad));
        if (bad && ok) input.focus();
        if (bad) ok = false;
      });
      error.hidden = ok;
      if (!ok) return;
      var v = function (name) { return (form.elements[name].value || '').trim(); };
      var lines = [
        'Hello Softlogic Energy, I would like a free site visit and a solar proposal.',
        'Name: ' + v('name'),
        'Phone: ' + v('phone'),
        'City: ' + v('city'),
        'Property: ' + v('type'),
        'Interested in: ' + v('system')
      ];
      if (v('bill')) lines.push('Monthly bill: Rs. ' + num(+v('bill')));
      if (v('message')) lines.push('Note: ' + v('message'));
      var text = lines.join('\n');
      /* A copy goes to the sales inbox, so the enquiry is not lost if the visitor does not press send in WhatsApp or email. */
      try {
        var data = new FormData(form);
        data.append('page', location.pathname); data.append('lang', doc.documentElement.lang || 'en');
        fetch(ROOT + 'lead.php', { method: 'POST', body: data, keepalive: true }).catch(function () {});
      } catch (err) {}
      if (window.fbq) window.fbq('track', 'Lead');
      if (channel === 'email') {
        location.href = 'mailto:' + window.SLE.email + '?subject=' + encodeURIComponent('Solar enquiry from ' + v('name')) + '&body=' + encodeURIComponent(text);
      } else {
        window.open('https://wa.me/' + window.SLE.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      }
    });
  });

  /* Count-up numbers and scroll reveal */
  if (!('IntersectionObserver' in window) || reduced) return;

  var counted = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      counted.unobserve(en.target);
      var el = en.target, end = +el.getAttribute('data-count'), t0 = performance.now(), dur = 1100;
      var tick = function (t) {
        var p = Math.min(1, (t - t0) / dur);
        el.textContent = num(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(function (el) { counted.observe(el); });

  var targets = $$('.sec-head, .sol, .feature, .step, .proj, .tool, .sys, .pay, .channel, .prod, .compare article, .fin-cards li, .stats > div, .faq details, .flow, .group-card, .sectors li, .side-card, .form');
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      seen.unobserve(en.target);
      en.target.classList.add('in');
      en.target.addEventListener('transitionend', function () { en.target.style.transitionDelay = ''; }, { once: true });
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  targets.forEach(function (el) {
    var r = el.getBoundingClientRect();
    if (r.top < window.innerHeight) return;           // already on screen: leave as is
    var sibs = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = Math.min(sibs, 5) * 70 + 'ms';
    el.classList.add('rv');
    seen.observe(el);
  });
})();

/* featured film: load the Facebook player only when asked */
(function () {
  document.querySelectorAll('.player[data-video]').forEach(function (box) {
    var b = box.querySelector('.player-btn');
    if (!b) return;
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent(box.dataset.video) + '&show_text=false&autoplay=true&mute=0';
      f.title = T('Softlogic Energy film');
      f.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';
      f.allowFullscreen = true;
      box.replaceChildren(f);
    });
  });
})();

/* living sky: sky colour, sun position and output follow the time in Colombo on every page */
(function () {
  var home = document.querySelector('[data-day]');
  var skies = [].slice.call(document.querySelectorAll('[data-sky]'));
  if (!home && !skies.length) return;
  var RISE = 6.0, SET = 18.25;
  var KEYS = [
    [0, '#040818', '#0b1640', 0.3], [5.2, '#0a1030', '#2a2350', 0.34], [6.1, '#2b3a7a', '#f08a4b', 0.6],
    [7.6, '#2f6fd6', '#a9cff7', 0.95], [12, '#1b5fd0', '#8fc4ff', 1.05], [16.2, '#2a6ad2', '#a8cdf5', 0.98],
    [17.7, '#3a4690', '#f59a3c', 0.72], [18.5, '#1b1d4d', '#b5486a', 0.45], [19.4, '#070c26', '#111c4d', 0.32], [24, '#040818', '#0b1640', 0.3]
  ];
  var PHASE = { dawn: T('sunrise'), day: T('sun is up'), dusk: T('last light'), night: T('sun is down') };
  function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function mix(a, b, k) { a = hex(a); b = hex(b); return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }
  function colomboNow() {
    try {
      var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var h = 0, m = 0;
      p.forEach(function (x) { if (x.type === 'hour') h = +x.value % 24; if (x.type === 'minute') m = +x.value; });
      return h * 60 + m;
    } catch (e) { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  }
  function label(min) {
    var h = Math.floor(min / 60), m = min % 60, ap = h < 12 ? T('am') : T('pm'), h12 = h % 12 || 12;
    return h12 + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
  }
  /* sets the sky variables on one element; returns what the sun is doing */
  function sky(el, min) {
    var t = min / 60, i = 0;
    while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++;
    var a = KEYS[i], b = KEYS[i + 1], k = (t - a[0]) / (b[0] - a[0]);
    var lum = a[3] + (b[3] - a[3]) * k;
    var s = el.style;
    s.setProperty('--sky-a', mix(a[1], b[1], k));
    s.setProperty('--sky-b', mix(a[2], b[2], k));
    s.setProperty('--lum', lum.toFixed(3));
    s.setProperty('--stars', Math.max(0, Math.min(1, (0.6 - lum) * 4)).toFixed(2));
    s.setProperty('--scrim', (0.46 - lum * 0.3).toFixed(2));
    s.setProperty('--tp', (min / 1440 * 100).toFixed(2) + '%');
    var up = t >= RISE && t <= SET, p, f = 0;
    if (up) {
      p = (t - RISE) / (SET - RISE);
      f = Math.sin(Math.PI * p);
      s.setProperty('--sx', (8 + 84 * p).toFixed(2) + '%');
      s.setProperty('--sy', (78 - 66 * f).toFixed(2) + '%');
      s.setProperty('--sun-o', '1');
      s.setProperty('--moon-o', '0');
    } else {
      var n = t > SET ? t - SET : t + 24 - SET;
      p = n / (24 - SET + RISE);
      s.setProperty('--sun-o', '0');
      s.setProperty('--moon-o', '1');
      s.setProperty('--mx', (45 + 50 * p).toFixed(2) + '%');
      s.setProperty('--my', (70 - 52 * Math.sin(Math.PI * p)).toFixed(2) + '%');
    }
    return { up: up, f: f, phase: !up ? 'night' : t < 7.5 ? 'dawn' : t > 17 ? 'dusk' : 'day' };
  }
  function paintSkies() {
    var m = colomboNow();
    skies.forEach(function (el) {
      var r = sky(el, m), c = el.querySelector('[data-sky-clock]');
      if (c) c.textContent = T('Colombo {time} · {phase}', { time: label(m), phase: PHASE[r.phase] });
    });
  }
  if (skies.length) { paintSkies(); setInterval(paintSkies, 30000); }
  if (!home) return;

  var el = home;
  var range = el.querySelector('[data-day-range]'), reset = el.querySelector('[data-day-reset]');
  var clock = el.querySelector('[data-day-clock]'), title = el.querySelector('[data-day-title]');
  var kwEl = el.querySelector('[data-day-kw]'), line = el.querySelector('[data-day-line]');
  var chip = el.querySelector('.day-live'), sizeEl = el.querySelector('[data-out="size"]');
  var live = true;
  var TITLES = {
    dawn: T('Sunrise. Your roof clocks <em>in</em>.'),
    day: T('The sun is up. Put it to <em>work</em>.'),
    dusk: T('Last light. Save it for <em>tonight</em>.'),
    night: T('Sun down. Lights still <em>on</em>.')
  };
  function paint(min) {
    var r = sky(el, min), up = r.up, phase = r.phase;
    var size = parseFloat(sizeEl && sizeEl.textContent) || 5;
    var kw = up ? size * 0.8 * Math.pow(r.f, 1.2) : 0;
    kwEl.textContent = kw.toFixed(1) + ' kW';
    line.textContent = up
      ? T('from a {size} kW roof {when}, on a clear day', { size: size, when: live ? T('right now') : T('at {time}', { time: label(min) }) })
      : T('from the panels {when}. A battery carries the home until sunrise.', { when: live ? T('right now') : T('at {time}', { time: label(min) }) });
    if (el.getAttribute('data-phase') !== phase) { el.setAttribute('data-phase', phase); title.innerHTML = TITLES[phase]; }
    clock.textContent = T(live ? 'Live in Colombo · {time}' : 'Colombo at {time}', { time: label(min) });
    chip.classList.toggle('is-held', !live);
    reset.hidden = live;
  }
  function tick() { if (!live) return; var m = colomboNow(); range.value = m; paint(m); }
  range.addEventListener('input', function () { live = false; paint(+range.value); });
  reset.addEventListener('click', function () { live = true; tick(); });
  var bill = el.querySelector('[data-estimator] input[type=range]');
  if (bill) bill.addEventListener('input', function () { setTimeout(function () { paint(+range.value); }, 0); });
  tick();
  setTimeout(function () { paint(+range.value); }, 60);
  setInterval(tick, 30000);
})();
