// Ranges are reproducible and the lead follows the published rule.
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
    const values = inputOf(p).values;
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

test('the shown value comes from the readings: the first one, their average for B2, all of them for bounds', () => {
  for (const { id, values, readings } of projects.map(inputOf)) {
    for (const sets of readings) {
      for (const c of Object.keys(sets[0])) {
        const read = sets.map((set) => set[c]);
        if (c === 'B2') assert.equal(values.B2, Math.round(((read[0] + read[1]) / 2) * 100) / 100, id);
        else if (Array.isArray(values[c])) assert.deepEqual([...new Set(read)], [...values[c]], `${id} ${c}`);
        else assert.equal(read[0], values[c], `${id} ${c}`);
      }
      assert.ok(sets.every((set) => Object.keys(set).join() === Object.keys(sets[0]).join()), `${id}: every set names the same criteria`);
    }
  }
});

test('readings that belong together are drawn together', () => {
  const base = { id: 'x', values: { A1: 3, A2: 90 } };
  const runs = (readings) => new Set(Array.from(simulate({ ...base, readings }, 400, { chain: 1, control: 0, fairness: 0 })).map((x) => x.toFixed(9))).size;
  assert.ok(runs([]) > 1);
  const mixed = (n) => simulate({ ...base, readings: n }, 4000).reduce((a, b) => a + b, 0) / 4000;
  const low = mixed([[{ A1: 1, A2: 95 }]]);
  const high = mixed([[{ A1: 40, A2: 20 }]]);
  // Only the two ends exist: no run mixes the low A1 with the high A2.
  const both = Array.from(simulate({ ...base, readings: [[{ A1: 1, A2: 95 }, { A1: 40, A2: 20 }]] }, 4000));
  assert.ok(both.every((x) => Math.abs(x - low) < 1.2 || Math.abs(x - high) < 0.01), `${low} ${high}`);
});

test('unknown changes no run, bounds are all drawn', () => {
  const values = { A1: 3, B1: 8, C1: 0 };
  const plain = Array.from(simulate({ id: 'x', values }, 300));
  assert.deepEqual(Array.from(simulate({ id: 'x', values: { ...values, A4: 'unknown', C3: null } }, 300)), plain);
  const bounds = new Set(Array.from(simulate({ id: 'x', values: { C2: [0, 50] } }, 300)).map((x) => x > 9));
  assert.equal(bounds.size, 2);
});

test('a variant keeps the second readings of the unchanged values, a changed value has none', () => {
  const eth = projects.find((p) => p.id === 'ethereum');
  const values = inputOf(eth).values;
  // A tiny change to a judgement barely moves the range of the variant
  const near = rangeOfValues({ ...values, B1: values.B1 - 0.01 }, 'ethereum');
  assert.ok(Math.abs(near.low - ratings().ethereum.low) <= 0.11 && Math.abs(near.high - ratings().ethereum.high) <= 0.11, JSON.stringify(near));
  // A changed A1 counts as entered: more parties, higher range
  const more = rangeOfValues({ ...values, A1: 40 }, 'ethereum');
  assert.ok(more.low > ratings().ethereum.low);
});
