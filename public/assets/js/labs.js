/* Interactive labs: one hands-on tool per page. Markup comes from src/labs.mjs. */
/* T(text) returns the text in the page's language; the build fills window.SLE.t. */
var T = function (s, v) { var d = window.SLE && window.SLE.t, o = (d && d[s]) || s; return v ? o.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : o; };
(function () {
  function $(el, s) { return el.querySelector(s); }
  function $$(el, s) { return [].slice.call(el.querySelectorAll(s)); }
  function rs(n) { return T('Rs.') + ' ' + (Math.round(n / 100) * 100).toLocaleString('en-LK'); }
  function wa(text) { return 'https://wa.me/' + (window.SLE ? window.SLE.whatsapp : '') + '?text=' + encodeURIComponent(text); }
  function toggles(root, radio, cb) {
    $$(root, '.lab-tog').forEach(function (b) {
      b.addEventListener('click', function () {
        if (radio) $$(root, '.lab-tog').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        else b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
        cb();
      });
    });
  }
  function on(root) { return $$(root, '.lab-tog[aria-pressed="true"]'); }

  /* 1. Homes: appliances fill the roof with panels */
  var home = document.querySelector('[data-lab="home"]');
  if (home && window.SLECalc && window.SLE) (function () {
    var cfg = window.SLE.estimator, ac = 0, g = $(home, '[data-panels]');
    function draw(n) {
      var cols = 8, rows = 4, html = '', shown = Math.min(n, cols * rows);
      for (var i = 0; i < cols * rows; i++) {
        var r = Math.floor(i / cols), c = i % cols;
        var y = 123 - r * 23, edge = (y - 40) * 80 / 110; /* fill from the eaves up; the roof narrows toward the ridge */
        var left = 110 - edge + 12, right = 290 + edge - 12, w = (right - left) / cols;
        html += '<rect class="' + (i < shown ? 'on' : '') + '" x="' + (left + c * w + 1.5).toFixed(1) + '" y="' + y + '" width="' + (w - 3).toFixed(1) + '" height="19" rx="2"/>';
      }
      g.innerHTML = html;
    }
    function run() {
      var names = [], units = ac * 120;
      on(home).forEach(function (b) { units += +b.getAttribute('data-kwh'); names.push(b.getAttribute('data-en') || b.firstChild.textContent); });
      if (ac) names.push(ac + ' air conditioner' + (ac > 1 ? 's' : ''));
      var bill = units ? window.SLECalc.billFromUnits(units, cfg) : 0;
      var perPanel = cfg.panelWatts / 1000 * cfg.kwhPerKwPerMonth;
      var panels = units ? Math.max(2, Math.ceil(units / perPanel)) : 0;
      var kw = panels * cfg.panelWatts / 1000;
      $(home, '[data-ac-n]').textContent = ac;
      $(home, '[data-o="units"]').textContent = T('{n} units', { n: units });
      $(home, '[data-o="bill"]').textContent = rs(bill);
      $(home, '[data-o="sys"]').textContent = kw.toFixed(1) + ' kW · ' + T('{n} panels', { n: panels });
      home.classList.toggle('is-lit', units > 0);
      draw(panels);
      $(home, '[data-o="wa"]').href = wa('Hello Softlogic Energy, I used the home builder on your website.\nMy home runs: ' + names.join(', ') + '.\nEstimated use: ' + units + ' units a month.\nSuggested system: ' + kw.toFixed(1) + ' kW (' + panels + ' panels).\nPlease contact me about a site visit.');
    }
    toggles(home, false, run);
    $$(home, '[data-ac]').forEach(function (b) { b.addEventListener('click', function () { ac = Math.max(0, Math.min(5, ac + +b.getAttribute('data-ac'))); run(); }); });
    run();
  })();

  /* 2. Battery: how long a power cut is covered */
  var cut = document.querySelector('[data-lab="cut"]');
  if (cut) (function () {
    var size = $(cut, '[data-size]');
    function run() {
      var w = 0; on(cut).forEach(function (b) { w += +b.getAttribute('data-w'); });
      var kwh = +size.value, hrs = w ? kwh * 0.9 / (w / 1000) : 0;
      var shown = Math.min(hrs, 48);
      $(cut, '[data-o="size"]').textContent = kwh + ' kWh';
      $(cut, '[data-o="load"]').textContent = w.toLocaleString('en-LK') + ' W';
      $(cut, '[data-o="hours"]').textContent = !w ? T('Nothing running') : hrs > 48 ? T('More than 2 days') : T('{n} hours', { n: shown.toFixed(1) });
      $(cut, '[data-o="hrs"]').textContent = !w ? '–' : hrs > 48 ? '48 h+' : shown.toFixed(1) + ' h';
      var end = 18 + shown, day = Math.floor(end / 24), h = Math.floor(end % 24), m = Math.round((end % 1) * 60);
      if (m === 60) { m = 0; h = (h + 1) % 24; }
      var t = (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + ' ' + (h < 12 ? T('am') : T('pm'));
      $(cut, '[data-o="until"]').textContent = !w ? '–' : hrs > 48 ? T('Past two days') : day === 1 ? T('{time} next day', { time: t }) : day === 2 ? T('{time}, two days on', { time: t }) : t;
      $(cut, '[data-bar]').style.width = Math.min(100, shown / 12 * 100) + '%';
      $(cut, '[data-fill]').style.height = Math.min(100, kwh / 20 * 100) + '%';
      cut.classList.toggle('is-night', hrs >= 12);
    }
    toggles(cut, false, run); size.addEventListener('input', run); run();
  })();

  /* 3. Business: load profile against the sun */
  var load = document.querySelector('[data-lab="load"]');
  if (load) (function () {
    /* hourly load as a share of peak, midnight to midnight; illustrative shapes */
    var SHAPES = {
      factory: [.15, .15, .15, .15, .15, .2, .35, .7, .95, 1, 1, 1, .9, 1, 1, 1, .95, .7, .35, .25, .2, .15, .15, .15],
      office: [.1, .1, .1, .1, .1, .1, .15, .35, .7, .9, 1, 1, .95, 1, 1, .95, .85, .6, .3, .2, .15, .1, .1, .1],
      hotel: [.5, .45, .42, .4, .42, .5, .65, .75, .7, .62, .6, .62, .68, .66, .64, .65, .7, .8, .95, 1, 1, .9, .75, .6],
      cold: [.72, .7, .7, .7, .7, .72, .78, .85, .92, .96, 1, 1, 1, 1, 1, .98, .95, .92, .9, .88, .84, .8, .76, .74]
    };
    var pct = $(load, '[data-pct]'), X0 = 30, X1 = 470, Y0 = 200, YS = 150;
    function x(h) { return X0 + (X1 - X0) * h / 24; }
    function y(v) { return Y0 - Math.min(1.2, v) * YS; }
    function sun(h, peak) { return h < 6 || h > 18.25 ? 0 : peak * Math.sin(Math.PI * (h - 6) / 12.25); }
    function path(fn, close) {
      var d = '';
      for (var i = 0; i <= 96; i++) { var h = i / 4; d += (i ? 'L' : 'M') + x(h).toFixed(1) + ' ' + y(fn(h)).toFixed(1); }
      return close ? d + 'L' + X1 + ' ' + Y0 + 'L' + X0 + ' ' + Y0 + 'Z' : d;
    }
    function run() {
      var key = on(load)[0].getAttribute('data-site'), s = SHAPES[key], peak = +pct.value / 100;
      function L(h) { var a = Math.floor(h) % 24, b = (a + 1) % 24, k = h - Math.floor(h); return s[a] + (s[b] - s[a]) * k; }
      function S(h) { return sun(h, peak); }
      var tl = 0, ts = 0, tm = 0;
      for (var i = 0; i < 96; i++) { var h = i / 4 + .125, l = L(h), sv = S(h); tl += l; ts += sv; tm += Math.min(l, sv); }
      $(load, '[data-load]').setAttribute('d', path(L));
      $(load, '[data-sun]').setAttribute('d', path(S));
      $(load, '[data-met]').setAttribute('d', path(function (h) { return Math.min(L(h), S(h)); }, true));
      $(load, '[data-o="pct"]').textContent = pct.value + '% of peak load';
      $(load, '[data-o="met"]').textContent = Math.round(tm / tl * 100) + '%';
      $(load, '[data-o="used"]').textContent = Math.round(tm / ts * 100) + '%';
      $(load, '[data-o="spare"]').textContent = Math.round((1 - tm / ts) * 100) + '%';
    }
    toggles(load, true, run); pct.addEventListener('input', run); run();
  })();

  /* 4. Support: symptom to first checks */
  var fix = document.querySelector('[data-lab="fix"]');
  if (fix) (function () {
    function run() {
      var i = on(fix)[0].getAttribute('data-fix'), name = '';
      $$(fix, '[data-fix-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-fix-panel') !== i; if (!p.hidden) name = p.getAttribute('data-name'); });
      $(fix, '[data-o="wa"]').href = wa('Hello Softlogic Energy, I need service for my solar system.\nProblem: ' + name + '\nI have done the first checks on your website.\nName:\nInstallation address:\nFault code or photo (if any):');
    }
    toggles(fix, true, run); run();
  })();

  /* 5. Products: follow one ray through the system */
  var ray = document.querySelector('[data-lab="ray"]');
  if (ray) (function () {
    var stopsEl = $$(ray, '[data-ray]'), n = stopsEl.length, cur = 0, timer = null, play = $(ray, '[data-ray-play]');
    function go(i) {
      cur = (i + n) % n;
      stopsEl.forEach(function (b, k) { b.setAttribute('aria-pressed', k === cur); b.classList.toggle('done', k < cur); });
      $$(ray, '[data-ray-panel]').forEach(function (p, k) { p.hidden = k !== cur; });
      ray.style.setProperty('--ray', cur / (n - 1));
    }
    function stop() { clearInterval(timer); timer = null; play.querySelector('span').textContent = T('Play the journey'); }
    stopsEl.forEach(function (b, k) { b.addEventListener('click', function () { stop(); go(k); }); });
    $(ray, '[data-ray-next]').addEventListener('click', function () { stop(); go(cur + 1); });
    play.addEventListener('click', function () {
      if (timer) return stop();
      go(0); play.querySelector('span').textContent = T('Pause');
      timer = setInterval(function () { if (cur === n - 1) return stop(); go(cur + 1); }, 2600);
    });
    go(0);
  })();

  /* 6. Financing: payback month by month */
  var pay = document.querySelector('[data-lab="pay"]');
  if (pay && window.SLECalc && window.SLE) (function () {
    var bill = $(pay, '[data-bill]'), price = $(pay, '[data-price]'), dots = $(pay, '[data-dots]'), html = '';
    for (var i = 0; i < 120; i++) html += '<i></i>';
    dots.innerHTML = html;
    var cells = $$(dots, 'i');
    function run() {
      var b = +bill.value, pr = Math.max(0, +price.value || 0);
      var save = window.SLECalc.estimate(b, 1, window.SLE.estimator).saving;
      var months = save > 0 && pr > 0 ? Math.ceil(pr / save) : 0;
      cells.forEach(function (c, k) { c.className = !months ? '' : k < months ? 'p' : 'f'; });
      $(pay, '[data-o="bill"]').textContent = rs(b);
      $(pay, '[data-o="save"]').textContent = T('{amount} a month', { amount: rs(save) });
      var y = Math.floor(months / 12), m = months % 12;
      $(pay, '[data-o="back"]').textContent = !months ? T('Enter a price') : ((y ? T(y === 1 ? '{n} year' : '{n} years', { n: y }) + ' ' : '') + (m ? T(m === 1 ? '{n} month' : '{n} months', { n: m }) : '')).trim();
      var ahead = save * 120 - pr;
      $(pay, '[data-o="ahead"]').textContent = !months ? '–' : ahead >= 0 ? rs(ahead) : T('Not yet paid back');
    }
    bill.addEventListener('input', run); price.addEventListener('input', run); run();
  })();

  /* 7. About: estimated output of the installed base right now */
  var fleet = document.querySelector('[data-lab="fleet"]');
  if (fleet) (function () {
    var kwp = +fleet.getAttribute('data-mw') * 1000, RISE = 6, LEN = 12.25, PEAK = 0.47; /* 0.47 kW per kW at noon gives about 3.7 units per kW a day */
    var start = Date.now(), since = 0, last = start;
    function hourNow() {
      try {
        var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(new Date()), o = {};
        p.forEach(function (x) { o[x.type] = +x.value; });
        return (o.hour % 24) + o.minute / 60 + o.second / 3600;
      } catch (e) { var d = new Date(); return d.getHours() + d.getMinutes() / 60; }
    }
    function out(h) { return h < RISE || h > RISE + LEN ? 0 : kwp * PEAK * Math.sin(Math.PI * (h - RISE) / LEN); }
    function sofar(h) { var x = Math.max(0, Math.min(1, (h - RISE) / LEN)); return kwp * PEAK * LEN / Math.PI * (1 - Math.cos(Math.PI * x)); }
    function n(v) { return Math.round(v).toLocaleString('en-LK'); }
    function run() {
      var h = hourNow(), kw = out(h), now = Date.now();
      since += kw * (now - last) / 3600000; last = now;
      var today = sofar(h);
      $(fleet, '[data-o="state"]').textContent = kw > 0 ? T('Generating now') : h < RISE ? T('Waiting for sunrise') : T('Resting until sunrise');
      $(fleet, '[data-o="now"]').textContent = n(kw) + ' kW';
      $(fleet, '[data-o="since"]').textContent = T('{n} units', { n: since < 100 ? since.toFixed(1) : n(since) });
      $(fleet, '[data-o="today"]').textContent = T('{n} units', { n: n(today) });
      $(fleet, '[data-o="homes"]').textContent = n(today / 150);
      fleet.classList.toggle('is-up', kw > 0);
    }
    run(); setInterval(run, 1000);
  })();

  /* 8. Contact: describe the roof */
  var roof = document.querySelector('[data-lab="roof"]');
  if (roof) (function () {
    var pick = {}, show = {};
    $$(roof, '[data-group]').forEach(function (g) {
      $$(g, '.lab-tog').forEach(function (b) {
        b.addEventListener('click', function () {
          $$(g, '.lab-tog').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
          pick[g.getAttribute('data-group')] = b.getAttribute('data-dir') || b.getAttribute('data-en') || b.textContent.trim();
          show[g.getAttribute('data-group')] = b.getAttribute('aria-label') || b.textContent.trim();
          if (b.style.getPropertyValue('--a')) $(roof, '[data-needle]').style.setProperty('--a', b.style.getPropertyValue('--a'));
          run();
        });
      });
    });
    function run() {
      var parts = [], seen = [];
      if (show.type) seen.push(T('Roof') + ': ' + show.type);
      if (show.face) seen.push(T('Faces') + ': ' + show.face);
      if (show.shade) seen.push(T('Shade') + ': ' + show.shade);
      if (show.floors) seen.push(T('Floors') + ': ' + show.floors);
      if (pick.type) parts.push('Roof: ' + pick.type);
      if (pick.face) parts.push('Faces: ' + pick.face);
      if (pick.shade) parts.push('Shade: ' + pick.shade);
      if (pick.floors) parts.push('Floors: ' + pick.floors);
      roof.classList.toggle('has-face', !!pick.face);
      $(roof, '[data-o="sum"]').textContent = seen.length ? seen.join(' · ') : T('Tap the answers and your roof description builds here.');
      $(roof, '[data-o="wa"]').href = wa('Hello Softlogic Energy, I would like a free site visit.\n' + (parts.length ? parts.join('\n') + '\n' : '') + 'Name:\nCity or town:\nMonthly electricity bill:');
    }
    run();
  })();

  /* 9. Projects: step onto the roof, a full-screen viewer */
  var cards = $$(document, '.proj-grid .proj');
  if (cards.length && document.querySelector('.lb-hint')) (function () {
    var box = document.createElement('div');
    box.className = 'lb'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', T('Project photo viewer'));
    box.innerHTML = '<button type="button" class="lb-x" aria-label="' + T('Close') + '">×</button><button type="button" class="lb-a lb-p" aria-label="' + T('Previous photo') + '">‹</button><figure><img alt=""><figcaption><b></b><span></span><small></small></figcaption></figure><button type="button" class="lb-a lb-n" aria-label="' + T('Next photo') + '">›</button>';
    document.body.appendChild(box);
    var img = $(box, 'img'), list = [], cur = 0, opener = null;
    function show(i) {
      cur = (i + list.length) % list.length;
      var c = list[cur];
      img.src = $(c, 'img').src; img.alt = $(c, 'img').alt;
      $(box, 'b').textContent = $(c, 'h2,h3').textContent;
      $(box, 'span').textContent = $(c, '.proj-body p:last-child').textContent;
      $(box, 'small').textContent = T('{a} of {b}', { a: cur + 1, b: list.length });
    }
    function open(c) {
      list = cards.filter(function (x) { return !x.hidden; });
      opener = c; box.hidden = false; document.documentElement.style.overflow = 'hidden';
      show(list.indexOf(c)); $(box, '.lb-x').focus();
    }
    function close() { box.hidden = true; document.documentElement.style.overflow = ''; if (opener) $(opener, '.proj-media').focus(); }
    cards.forEach(function (c) {
      var m = $(c, '.proj-media');
      m.tabIndex = 0; m.setAttribute('role', 'button'); m.setAttribute('aria-label', T('Open photo: {name}', { name: $(c, 'h2,h3').textContent }));
      m.addEventListener('click', function () { open(c); });
      m.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(c); } });
    });
    $(box, '.lb-x').addEventListener('click', close);
    $(box, '.lb-p').addEventListener('click', function () { show(cur - 1); });
    $(box, '.lb-n').addEventListener('click', function () { show(cur + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1);
    });
    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); });
  })();

  /* Every page: a sun that crosses the header as you read down the page */
  var header = document.querySelector('.site-header');
  if (header) {
    var bar = document.createElement('div'); bar.className = 'read-sun'; bar.setAttribute('aria-hidden', 'true'); bar.innerHTML = '<i></i>';
    header.appendChild(bar);
    var tick = false;
    function place() {
      tick = false;
      var max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max) : 0);
    }
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(place); } }, { passive: true });
    place();
  }
})();
