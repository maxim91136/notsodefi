// Tests for the daily history (scripts/snapshot-history.mjs, src/lib/history.ts)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { KEYS, pick, addSnapshot, MAX_DAYS } = await import('../scripts/snapshot-history.mjs');
const { seriesFor, metricsFor, changesByDay, formatMetricValue, historyDates } = await import('../src/lib/history.ts');
const { WATCHED, pickWatched } = await import('../src/lib/changes.ts');

const api = (btc) => ({ metrics: { bitcoin: { metrics: btc }, ethereum: { metrics: { headSlot: 5 } }, bad: null } });

test('script and site watch the same metrics and pick the same values', () => {
  assert.deepEqual([...KEYS].sort(), Object.keys(WATCHED).sort());
  const sample = api({ totalNodes: 10, cloudPercentage: 40, blocks: 7, nodesStaleSince: '2026-11-23', hashrate: 5 });
  assert.deepEqual(pick(sample), pickWatched(sample.metrics));
});

test('pick drops block heights, stale node counts and empty projects', () => {
  const v = pick(api({ totalNodes: 10, cloudPercentage: 40, blocks: 7, nodesStaleSince: 'x' }));
  assert.deepEqual(v, { bitcoin: { cloudPercentage: 40 } });
});

test('addSnapshot: one entry per day, overwrite same day, keep at most MAX_DAYS', () => {
  let h = addSnapshot(null, '2026-12-01', api({ totalNodes: 100 }));
  h = addSnapshot(h, '2026-12-01', api({ totalNodes: 110 }));
  h = addSnapshot(h, '2026-12-02', api({ totalNodes: 120 }));
  assert.deepEqual(Object.keys(h.days), ['2026-12-01', '2026-12-02']);
  assert.equal(h.days['2026-12-01'].bitcoin.totalNodes, 110);
  assert.equal(addSnapshot(h, '2026-12-03', { metrics: {} }).days['2026-12-03'], undefined);
  let big = { version: 1, days: {} };
  for (let i = 0; i < MAX_DAYS + 5; i++) {
    const d = new Date(Date.UTC(2020, 0, 1 + i)).toISOString().slice(0, 10);
    big = addSnapshot(big, d, api({ totalNodes: i + 1 }));
  }
  assert.equal(Object.keys(big.days).length, MAX_DAYS);
});

test('series, metrics and day-to-day changes', () => {
  let h = addSnapshot(null, '2026-12-01', api({ totalNodes: 1000, cloudPercentage: 40 }));
  h = addSnapshot(h, '2026-12-02', api({ totalNodes: 1000, cloudPercentage: 40.2 }));
  h = addSnapshot(h, '2026-12-03', api({ totalNodes: 1200, cloudPercentage: 40.2 }));
  assert.deepEqual(historyDates(h), ['2026-12-01', '2026-12-02', '2026-12-03']);
  assert.deepEqual(seriesFor('bitcoin', 'totalNodes', h).map((p) => p.value), [1000, 1000, 1200]);
  assert.deepEqual(metricsFor('bitcoin', h), ['totalNodes', 'cloudPercentage']);
  assert.deepEqual(seriesFor('nobody', 'totalNodes', h), []);
  const days = changesByDay(h);
  assert.equal(days.length, 1);
  assert.equal(days[0].date, '2026-12-03');
  assert.equal(days[0].changes[0].metric, 'totalNodes');
});

test('formatMetricValue', () => {
  assert.equal(formatMetricValue('totalNodes', 22303), '22,303');
  assert.equal(formatMetricValue('cloudPercentage', 41.26), '41.3%');
  assert.equal(formatMetricValue('cloudPercentage', 41.26, 'de'), '41,3\u00a0%');
  assert.equal(formatMetricValue('hashrate24h', 2.352e15), '2.35\u00a0PH/s');
  assert.equal(formatMetricValue('hashrate', 225, 'de', 'kaspa'), '225,00\u00a0PH/s');
  assert.equal(formatMetricValue('difficulty', 695096798700), '695.10\u00a0G');
});
