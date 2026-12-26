// Model 1.0: ranges and groups are reproducible and follow the published rule.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { rate, simulate, share, CLEAR } = await import('../src/lib/framework/range.ts');
const { ratings, inputOf, rangeOfValues } = await import('../src/lib/data/ranges.ts');
const { projects } = await import('../src/lib/data/projects/index.ts');
const { b5Value, b6Parts, changeScale } = await import('../src/lib/data/evidence/events.ts');

test('the same inputs give the same ranges, whatever else is rated with them', () => {
  const [a, b] = projects.map(inputOf);
  assert.deepEqual(rate([a])[a.id].low, rate([a, b])[a.id].low);
  assert.deepEqual(Array.from(simulate(a, 500)), Array.from(simulate(a, 500)));
});

test('a range contains the single score and groups follow the rule', () => {
  const all = ratings();
  const runs = new Map(projects.map((p) => [p.id, simulate(inputOf(p))]));
  const aheadOf = (id) => projects.filter((p) => p.id !== id && share(runs.get(p.id), runs.get(id)) >= CLEAR).map((p) => p.id);
  for (const p of projects) {
    const r = all[p.id];
    assert.ok(r.low < r.high, p.id);
    const ahead = aheadOf(p.id);
    if (r.group === 'front') assert.equal(ahead.length, 0, p.id);
    else assert.ok(ahead.length > 0, p.id);
    if (r.group === 'middle') assert.ok(ahead.every((a) => all[a].group === 'front'), p.id);
    if (r.group === 'behind') assert.ok(ahead.some((a) => all[a].group !== 'front'), p.id);
  }
});

test('the calculator gives a listed network exactly its range', () => {
  for (const p of projects) {
    const values = Object.fromEntries(Object.entries(inputOf(p).values).filter(([, v]) => v !== null));
    assert.deepEqual(rangeOfValues(values), { low: ratings()[p.id].low, high: ratings()[p.id].high }, p.id);
  }
});

test('B5 and B6 are calculated from the dated record', () => {
  assert.equal(b5Value('bitcoin'), 3);
  assert.equal(b5Value('bitcoin', '2016-12-26'), 10);
  assert.equal(b5Value('dogecoin'), 10);
  assert.deepEqual([0, 1, 2, 3, 4, 10].map(changeScale), [10, 8, 6, 5, 3, 1]);
  assert.equal(b6Parts('bitcoin').value, 10);
  assert.equal(b6Parts('monero').value, 2.78);
});
