/* Softlogic Energy: site behaviour. No dependencies. */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  root.classList.add('js');
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cfg = (window.SLE && window.SLE.estimator) || null;
  var calc = window.SLECalc;

  var num = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var rs = function (n, step) { step = step || 100; return 'Rs. ' + num(Math.round(n / step) * step); };
  var rsBig = function (n) { return n >= 1e6 ? 'Rs. ' + (n / 1e6).toFixed(1) + ' million' : rs(n, 1000); };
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
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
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
      set(form, 'panels', r.panels + ' panels');
      set(form, 'save', rs(r.saving));
      set(form, 'after', rs(r.after));
      if (!full) return;

      var twenty = 0;
      for (var y = 0; y < 20; y++) {
        var gen = r.generation * Math.pow(0.992, y);
        twenty += Math.max(0, b - calc.billFromUnits(Math.max(0, r.units - gen), cfg)) * 12;
      }
      set(form, 'units', num(r.units) + ' units');
      set(form, 'cover', cover.value + '%');
      set(form, 'gen', num(r.generation) + ' units a month');
      set(form, 'roof', num(r.roof) + ' sq ft');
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
      title: 'Your roof runs the house and fills the battery',
      text: 'Panels power everything that is switched on. Spare energy charges the battery, and anything left over goes to the grid and is credited to your account.'
    },
    night: {
      links: { solar: 'off', home: 'fwd', batt: 'rev', grid: 'rev' }, on: ['home', 'batt'], off: ['solar'],
      title: 'The battery takes over after sunset',
      text: 'The solar you stored at midday now runs the evening: lights, fans, the TV and the fridge. The grid only tops up if the battery runs low.'
    },
    cut: {
      links: { solar: 'off', home: 'fwd', batt: 'rev', grid: 'off' }, on: ['home', 'batt'], off: ['grid', 'solar'],
      title: 'The grid is down. Your home is not.',
      text: 'The inverter disconnects from the grid in a moment and feeds your essential circuits from the battery. In daylight the panels keep charging it.'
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
      f.title = 'Softlogic Energy film';
      f.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';
      f.allowFullscreen = true;
      box.replaceChildren(f);
    });
  });
})();
