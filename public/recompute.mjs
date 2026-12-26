#!/usr/bin/env node
// Recalculates every NotSoDeFi score from the published inputs and rules, without any code of the site.
//   node recompute.mjs                  reads https://notsodefi.com/scores.json
//   node recompute.mjs scores.json      reads a saved copy
// Needs Node 18 or newer, no packages. The rules are explained on https://notsodefi.com/methodology

/** Points for a value: inside a band the points move evenly from the first to the second number. */
export function points(value, bands) {
  if (value === null || value === undefined) return null;
  for (const b of bands) {
    const below = b.below ?? Infinity;
    if (value >= b.from && value < below) {
      const [first, last] = b.points;
      return first + ((value - b.from) / (below - b.from)) * (last - first);
    }
  }
  const top = bands[bands.length - 1];
  return value >= (top.below ?? Infinity) ? top.points[1] : 0;
}

// mulberry32, a small random generator with a fixed start, and FNV-1a to give every network its own stream.
function generator(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** The 5th and 95th percentile of the total over all runs. */
export function range(project, rules) {
  const values = Object.fromEntries(project.criteria.map((c) => [c.id, c.value]));
  const shared = generator(rules.seed);
  const own = generator(rules.seed ^ hash(project.id));
  const totals = new Float64Array(rules.runs);
  const between = (random, [low, high]) => low + (high - low) * random();
  const categories = Object.keys(rules.weights);

  for (let run = 0; run < rules.runs; run++) {
    const weight = Object.fromEntries(categories.map((c) => [c, between(shared, rules.weights[c])]));
    const exponent = rules.criteria.map(() => between(shared, rules.exponent));
    const recentOnly = shared() < rules.recentShare;
    const sum = {};
    const count = {};
    let halted = false;

    rules.criteria.forEach((c, i) => {
      let value = values[c.id] ?? null;
      if (rules.judgements.includes(c.id)) {
        const move = (own() * 2 - 1) * rules.judgementShift;
        if (value !== null) value = Math.min(10, Math.max(0, value + move));
      }
      const alternatives = rules.alternatives[project.id]?.[c.id];
      if (alternatives) value = alternatives[Math.floor(own() * alternatives.length)];
      if (c.id === 'B5' && recentOnly) value = project.b5Recent;
      const p = points(value, c.bands);
      if (p === null) return;
      if (c.id === 'B5' && p < 1) halted = true;
      sum[c.category] = (sum[c.category] ?? 0) + 10 * (p / 10) ** exponent[i];
      count[c.category] = (count[c.category] ?? 0) + 1;
    });

    let total = 0;
    let weights = 0;
    for (const c of categories) {
      if (!count[c]) continue;
      total += (weight[c] * sum[c]) / count[c];
      weights += weight[c];
    }
    total = weights ? total / weights : 0;
    totals[run] = halted ? Math.min(total, 1) : total;
  }

  totals.sort();
  const at = (p) => Math.round(totals[Math.floor(p * (totals.length - 1))] * 10) / 10;
  return { low: at(rules.percentiles[0]), high: at(rules.percentiles[1]) };
}

if (process.argv[1]?.endsWith('recompute.mjs')) {
  const from = process.argv[2];
  const data = from
    ? JSON.parse((await import('node:fs')).readFileSync(from, 'utf8'))
    : await (await fetch('https://notsodefi.com/scores.json')).json();
  let differs = 0;
  for (const project of data.projects) {
    const got = range(project, data.rules);
    const same = got.low === project.range.low && got.high === project.range.high;
    if (!same) differs++;
    console.log(`${project.name.padEnd(18)} recalculated ${got.low.toFixed(1)} to ${got.high.toFixed(1)}   published ${project.range.low.toFixed(1)} to ${project.range.high.toFixed(1)}   ${same ? 'same' : 'DIFFERENT'}`);
  }
  process.exitCode = differs ? 1 : 0;
}
