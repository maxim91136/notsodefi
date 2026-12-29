// Tests for "since your last visit" (src/lib/changes.ts)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { pickWatched, diffSnapshots, formatDelta, headlineChanges, shouldSave, parseSnapshot, daysBetween } =
  await import('../src/lib/changes.ts');

const api = (metrics) => ({ bitcoin: { metrics } });

test('pickWatched keeps only watched numeric values and skips stale node counts', () => {
  const v = pickWatched({
    bitcoin: { metrics: { totalNodes: 20000, cloudPercentage: 40, blocks: 900000, nodesStaleSince: '2026-11-23' } },
    ethereum: { metrics: { connectedPeers: 50, headSlot: 1234567, networkName: 'x' } },
    broken: null,
  });
  assert.deepEqual(v.bitcoin, { cloudPercentage: 40 });
  assert.deepEqual(v.ethereum, { connectedPeers: 50 });
  assert.equal(v.broken, undefined);
});

test('diffSnapshots applies per-metric thresholds', () => {
  const prev = pickWatched(api({ totalNodes: 1000, cloudPercentage: 40, hashrate: 100 }));
  const small = pickWatched(api({ totalNodes: 1010, cloudPercentage: 40.5, hashrate: 105 }));
  assert.equal(diffSnapshots(prev, small).length, 0);
  const big = pickWatched(api({ totalNodes: 1100, cloudPercentage: 43, hashrate: 150 }));
  const changes = diffSnapshots(prev, big);
  assert.equal(changes.length, 3);
  assert.deepEqual(changes.map((c) => c.metric).sort(), ['cloudPercentage', 'hashrate', 'totalNodes']);
});

test('diffSnapshots sorts by how far a change exceeds its threshold and ignores new projects', () => {
  const prev = { bitcoin: { totalNodes: 1000, hashrate: 100 } };
  const next = { bitcoin: { totalNodes: 1040, hashrate: 300 }, newcoin: { totalNodes: 5 } };
  const changes = diffSnapshots(prev, next);
  assert.equal(changes[0].metric, 'hashrate');
  assert.ok(changes.every((c) => c.projectKey === 'bitcoin'));
  assert.equal(diffSnapshots({ bitcoin: { totalNodes: 0 } }, { bitcoin: { totalNodes: 10 } }).length, 0);
});

test('formatDelta shows percent change or percentage points', () => {
  assert.equal(formatDelta({ kind: 'count', delta: 0.1234 }), '+12%');
  assert.equal(formatDelta({ kind: 'count', delta: 0.1234 }, 'de'), '+12\u00a0%');
  assert.equal(formatDelta({ kind: 'rate', delta: -0.25 }), '\u221225%');
  assert.equal(formatDelta({ kind: 'percent', delta: 2.26 }), '+2.3\u00a0pp');
  assert.equal(formatDelta({ kind: 'percent', delta: -1 }), '\u22121\u00a0pp');
});

test('shouldSave keeps the baseline for 12 hours', () => {
  const now = 1_000_000_000_000;
  assert.equal(shouldSave(null, now), true);
  assert.equal(shouldSave({ savedAt: now - 60_000, projects: {} }, now), false);
  assert.equal(shouldSave({ savedAt: now - 13 * 3600_000, projects: {} }, now), true);
});

test('parseSnapshot rejects bad input and cleans values', () => {
  assert.equal(parseSnapshot(null), null);
  assert.equal(parseSnapshot('not json'), null);
  assert.equal(parseSnapshot('{"savedAt":"x","projects":{}}'), null);
  assert.equal(parseSnapshot('{"savedAt":1,"projects":null}'), null);
  const ok = parseSnapshot('{"savedAt":5,"projects":{"bitcoin":{"totalNodes":10,"blocks":3,"hashrate":"x"},"bad":1}}');
  assert.deepEqual(ok, { savedAt: 5, projects: { bitcoin: { totalNodes: 10 } } });
});

test('daysBetween', () => {
  assert.equal(daysBetween(0, 3 * 86400_000 + 5), 3);
  assert.equal(daysBetween(10, 5), 0);
});

test('badge svg: escaped name, score and color by range', async () => {
  const { badgeSvg, badgeColor } = await import('../src/lib/badge.ts');
  const svg = badgeSvg('A<B>&"C', { low: 7.6, high: 8.64 });
  assert.ok(svg.startsWith('<svg '));
  assert.ok(svg.includes('A&lt;B&gt;&amp;&quot;C today 7.6–8.6/10'));
  assert.ok(!/<script|javascript:|on[a-z]+=/i.test(svg));
  assert.equal(badgeColor(9), '#2ea043');
  assert.equal(badgeColor(5), '#c69026');
  assert.equal(badgeColor(2), '#d4691e');
  assert.equal(badgeColor(1), '#d1242f');
});

test('headlineChanges: one line per subject, chance swings last', () => {
  const c = (projectKey, metric) => ({ projectKey, metric });
  const got = headlineChanges([c('a', 'hashrate'), c('a', 'hashrate24h'), c('a', 'difficulty'), c('b', 'totalNodes'), c('b', 'top5PoolConcentration')]);
  assert.deepEqual(got.map((x) => `${x.projectKey}:${x.metric}`), ['b:totalNodes', 'b:top5PoolConcentration', 'a:hashrate']);
  assert.equal(headlineChanges([c('a', 'totalNodes'), c('b', 'totalNodes')], 1).length, 1);
});
