/* Interactive labs: one hands-on tool per page. Markup comes from src/labs.mjs. */
(function () {
  function $(el, s) { return el.querySelector(s); }
  function $$(el, s) { return [].slice.call(el.querySelectorAll(s)); }
  function rs(n) { return 'Rs. ' + (Math.round(n / 100) * 100).toLocaleString('en-LK'); }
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
      on(home).forEach(function (b) { units += +b.getAttribute('data-kwh'); names.push(b.firstChild.textContent); });
      if (ac) names.push(ac + ' air conditioner' + (ac > 1 ? 's' : ''));
      var bill = units ? window.SLECalc.billFromUnits(units, cfg) : 0;
      var perPanel = cfg.panelWatts / 1000 * cfg.kwhPerKwPerMonth;
      var panels = units ? Math.max(2, Math.ceil(units / perPanel)) : 0;
      var kw = panels * cfg.panelWatts / 1000;
      $(home, '[data-ac-n]').textContent = ac;
      $(home, '[data-o="units"]').textContent = units + ' units';
      $(home, '[data-o="bill"]').textContent = rs(bill);
      $(home, '[data-o="sys"]').textContent = kw.toFixed(1) + ' kW · ' + panels + ' panels';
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
      $(cut, '[data-o="hours"]').textContent = !w ? 'Nothing running' : hrs > 48 ? 'More than 2 days' : shown.toFixed(1) + ' hours';
      $(cut, '[data-o="hrs"]').textContent = !w ? '–' : hrs > 48 ? '48 h+' : shown.toFixed(1) + ' h';
      var end = 18 + shown, day = Math.floor(end / 24), h = Math.floor(end % 24), m = Math.round((end % 1) * 60);
      if (m === 60) { m = 0; h = (h + 1) % 24; }
      var t = (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + (h < 12 ? ' am' : ' pm');
      $(cut, '[data-o="until"]').textContent = !w ? '–' : hrs > 48 ? 'Past two days' : t + (day === 1 ? ' next day' : day === 2 ? ', two days on' : '');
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
