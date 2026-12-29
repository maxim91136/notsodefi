// Tests for model v0.2: measured pool values feed the Bitcoin score (src/lib/data/pools.ts, auto-pick.ts, snapshot-history.mjs)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { nakamotoCoefficient, top5Share, unknownShare } = await import('../src/lib/data/pools.ts');
const { pickAuto, MAX_AGE_DAYS } = await import('../src/lib/data/auto-pick.ts');
const { autoValues, AUTO_CRITERIA, KEYS, MAX_UNKNOWN_SHARE } = await import('../scripts/snapshot-history.mjs');
const { calculateProjectScores } = await import('../src/lib/framework/index.ts');

const pools = { A: 30, B: 20, C: 15, D: 10, E: 8, F: 7, Unknown: 10 }; // total 100

test('Nakamoto coefficient: fewest pools above 50 % of all blocks', () => {
  assert.equal(nakamotoCoefficient(pools), 3); // 30+20=50 is not above 50, +15 = 65
  assert.equal(nakamotoCoefficient({ A: 51, B: 49 }), 1);
  assert.equal(nakamotoCoefficient({ A: 50, B: 50 }), 2);
});

test('Unknown blocks stay in the total but are no pool', () => {
  assert.equal(nakamotoCoefficient({ A: 10, B: 10, Unknown: 80 }), null);
});

test('empty or broken input gives null, not a guess', () => {
  assert.equal(nakamotoCoefficient({}), null);
  assert.equal(top5Share({}), null);
  assert.equal(nakamotoCoefficient({ A: NaN }), null);
});

test('top 5 share matches the fetcher basis (whole percent of all blocks)', () => {
  assert.equal(top5Share(pools), 83);
});

const file = { version: 1, date: '2026-12-10', values: { bitcoin: { A2: 49 } } };

test('fresh measured value is used, old one is not', () => {
  const fresh = pickAuto(file, 'bitcoin', new Date('2026-12-12T00:00:00Z'));
  assert.deepEqual(fresh?.values, { A2: 49 });
  assert.equal(pickAuto(file, 'bitcoin', new Date(`2026-12-${10 + MAX_AGE_DAYS + 1}T00:00:00Z`)), null);
  assert.equal(pickAuto(file, 'monero', new Date('2026-12-12T00:00:00Z')), null);
});

test('daily snapshot writes pool values for Bitcoin and node counts where they are measured', () => {
  const api = { metrics: { bitcoin: { metrics: { top5PoolConcentration: 49, nakamotoCoefficient: 4, totalNodes: 23000, poolUnknownShare: 3 } }, litecoin: { metrics: { nodes: 843 } }, dogecoin: { metrics: { nodes: 400, nodesStaleSince: '2026-12-01' } }, monero: { metrics: { hashrate24h: 1 } } } };
  assert.deepEqual(autoValues('2026-12-10', api).values, { bitcoin: { A1: 4, A2: 49, A5: 23000 }, litecoin: { A5: 843 } });
  const partial = { metrics: { bitcoin: { metrics: { top5PoolConcentration: 49, poolUnknownShare: 3 } } } };
  assert.deepEqual(autoValues('2026-12-10', partial).values, { bitcoin: { A2: 49 } });
  assert.deepEqual(autoValues('2026-12-10', { metrics: {} }).values, {});
  assert.ok(KEYS.includes('nakamotoCoefficient'));
  assert.deepEqual(Object.keys(AUTO_CRITERIA), ['bitcoin', 'litecoin', 'dogecoin', 'bitcoincash']);
});

test('unknown share counts blocks without a known pool', () => {
  assert.equal(unknownShare(pools), 10);
  assert.equal(unknownShare({ A: 10, Unknown: 0 }), 0);
});

test('no auto values when too many blocks have no known pool, or when the share is missing', () => {
  const m = (u) => ({ metrics: { bitcoin: { metrics: { top5PoolConcentration: 48, nakamotoCoefficient: 3, ...(u === undefined ? {} : { poolUnknownShare: u }) } } } });
  assert.deepEqual(autoValues('2026-12-11', m(MAX_UNKNOWN_SHARE + 1)).values, {});
  assert.deepEqual(autoValues('2026-12-11', m(undefined)).values, {});
  assert.deepEqual(autoValues('2026-12-11', m(MAX_UNKNOWN_SHARE)).values, { bitcoin: { A1: 3, A2: 48 } });
});

test('the rubric is unchanged: 49 % top-5 share scores 5.1, 55 % scores 4.5', () => {
  const base = { A1: 5, A3: 2, A4: 45, A5: 0, B1: 0, B2: 0, B3: 0, B4: null, B5: 0, B6: 0, C1: 0, C2: 0, C3: 0 };
  const a2 = (v) => calculateProjectScores({ ...base, A2: v }).criterionScores.find((c) => c.criterionId === 'A2').score;
  assert.equal(a2(49), 5.1);
  assert.equal(a2(55), 4.5);
});

test('mempool.space answer becomes block counts per pool, unlisted blocks count as Unknown', async () => {
  const { toDistribution } = await import('../src/lib/data/fetchers/mempool.ts');
  const d = toDistribution({ blockCount: 100, pools: [{ name: 'A', blockCount: 40 }, { name: 'B', blockCount: 30 }, { name: 'Unknown', blockCount: 5 }] });
  assert.deepEqual(d, { A: 40, B: 30, Unknown: 30 });
  assert.equal(nakamotoCoefficient(d), 2);
  assert.equal(unknownShare(d), 30);
  assert.equal(toDistribution({ blockCount: 0, pools: [] }), null);
});

test('a date in the future or one that does not exist is no measurement', () => {
  const file = (date) => ({ version: 1, date, values: { bitcoin: { A5: 1 } } });
  assert.equal(pickAuto(file('2026-12-28'), 'bitcoin', new Date('2026-12-27T12:00:00Z')), null);
  assert.equal(pickAuto(file('2026-02-30'), 'bitcoin', new Date('2026-03-03T00:00:00Z')), null);
  assert.ok(pickAuto(file('2026-12-28'), 'bitcoin', new Date('2026-12-28T00:00:00Z')));
});

test('the limit for unknown blocks is not passed by rounding down', () => {
  assert.equal(unknownShare({ A: 896, Unknown: 104 }), 11);
  assert.equal(unknownShare({ A: 90, Unknown: 10 }), 10);
});

test('a pool response that lists more blocks than it counted gives no pool figures', async () => {
  const { toDistribution } = await import('../src/lib/data/fetchers/mempool.ts');
  const res = (blockCount) => ({ blockCount, pools: [{ name: 'A', blockCount: 900 }, { name: 'Unknown', blockCount: 100 }] });
  assert.equal(toDistribution(res(999)), null);
  assert.equal(unknownShare(toDistribution(res(1000))), 10);
  assert.equal(unknownShare(toDistribution(res(1001))), 11);
});
