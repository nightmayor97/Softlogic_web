// Generated from src/calc.mjs by build.mjs. Edit the source, not this file.
window.SLECalc = (function () {
// Bill and system-size maths. The same code runs at build time and in the browser
// (build.mjs copies it to public/assets/js/calc.js), so the pages and the
// calculator can never disagree.

// Monthly bill in rupees for `units` kWh on the domestic tariff in `cfg.tariff`.
function billFromUnits(units, cfg) {
  const t = cfg.tariff;
  const u = Math.max(0, units);
  let energy = 0;
  let fixed = 0;
  if (u > t.mid.upTo) {
    energy = t.mid.upTo * t.high.first180 + (u - t.mid.upTo) * t.high.above;
    fixed = t.high.fixed;
  } else {
    const band = u > t.low.upTo ? t.mid : t.low;
    let prev = 0;
    for (const [upTo, rate] of band.blocks) {
      if (u > prev) energy += (Math.min(u, upTo) - prev) * rate;
      prev = upTo;
    }
    fixed = band.fixed[band.fixed.length - 1][1];
    for (const [upTo, charge] of band.fixed) {
      if (u <= upTo) { fixed = charge; break; }
    }
  }
  return (energy + fixed) / (1 - cfg.ssclRate);
}

// Units that produce a given monthly bill (inverse of billFromUnits).
function unitsFromBill(bill, cfg) {
  let lo = 0;
  let hi = 50000;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (billFromUnits(mid, cfg) < bill) lo = mid; else hi = mid;
  }
  return Math.round(hi);
}

// System suggestion for a monthly bill. `cover` is the share of usage to offset (0 to 1).
function estimate(bill, cover, cfg) {
  const units = unitsFromBill(bill, cfg);
  const perPanel = (cfg.panelWatts / 1000) * cfg.kwhPerKwPerMonth;
  const panels = Math.max(2, Math.ceil((units * cover) / perPanel));
  const kw = (panels * cfg.panelWatts) / 1000;
  const generation = Math.round(kw * cfg.kwhPerKwPerMonth);
  const after = billFromUnits(Math.max(0, units - generation), cfg);
  const saving = Math.max(0, bill - after);
  return { units, panels, kw, generation, after, saving, roof: panels * cfg.sqftPerPanel, yearly: saving * 12 };
}

// Equal monthly instalment for a loan.
function instalment(amount, months, annualRatePct) {
  const r = annualRatePct / 100 / 12;
  if (!r) return amount / months;
  return (amount * r) / (1 - Math.pow(1 + r, -months));
}

return { billFromUnits, unitsFromBill, estimate, instalment };
})();
