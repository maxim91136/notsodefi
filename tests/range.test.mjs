// Model 1.0: ranges are reproducible and the lead follows the published rule.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { rate, simulate, share, CLEAR } = await import('../src/lib/framework/range.ts');
const { ratings, lead, byRange, rangeOfValues, inputOf } = await import('../src/lib/data/ranges.ts');
const { projects } = await import('../src/lib/data/projects/index.ts');
const { b5Value, b6Parts, changeScale } = await import('../src/lib/data/evidence/events.ts');

test('the same inputs give the same ranges, whatever else is rated with them', () => {
  const [a, b] = projects.map(inputOf);
  assert.deepEqual(rate([a]).ranges[a.id].low, rate([a, b]).ranges[a.id].low);
  assert.deepEqual(Array.from(simulate(a, 500)), Array.from(simulate(a, 500)));
});

test('the named leader is clearly ahead of every other network', () => {
  const runs = new Map(projects.map((p) => [p.id, simulate(inputOf(p))]));
  const l = lead();
  for (const p of projects) assert.ok(ratings()[p.id].low < ratings()[p.id].high, p.id);
  const leaders = projects.filter((a) => projects.every((b) => a === b || share(runs.get(a.id), runs.get(b.id)) >= CLEAR));
  assert.equal(l?.id, leaders[0]?.id);
  if (l) assert.ok(l.first >= 0.95 - (projects.length - 2) * 0.05 && l.first <= 1);
  const mids = byRange().map((p) => p.range.low + p.range.high);
  assert.ok(mids.every((m, i) => i === 0 || m <= mids[i - 1] + 1e-9));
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

test('model 1.1: the first value of every disputed input is the one shown', async () => {
  const { ALTERNATIVES } = await import('../src/lib/framework/range.ts');
  const { evidenceFor } = await import('../src/lib/data/evidence/index.ts');
  for (const [id, criteria] of Object.entries(ALTERNATIVES)) {
    for (const [c, values] of Object.entries(criteria)) assert.equal(values[0], evidenceFor(id)[c].value, `${id} ${c}`);
  }
});

test('a variant keeps the second readings of the unchanged values, a changed value has none', () => {
  const eth = projects.find((p) => p.id === 'ethereum');
  const values = Object.fromEntries(Object.entries(inputOf(eth).values).filter(([, v]) => v !== null));
  // A tiny change to a judgement barely moves the range of the variant
  const near = rangeOfValues({ ...values, B1: values.B1 - 0.01 }, 'ethereum');
  assert.ok(Math.abs(near.low - ratings().ethereum.low) <= 0.11 && Math.abs(near.high - ratings().ethereum.high) <= 0.11, JSON.stringify(near));
  // A changed A1 counts as entered: more parties, higher range
  const more = rangeOfValues({ ...values, A1: 40 }, 'ethereum');
  assert.ok(more.low > ratings().ethereum.low);
});
