// Tests for the personal weighting ("Finder", src/lib/finder.ts)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { DEFAULT_WEIGHTS, PRESETS, normalizeWeights, personalScore, rankProjects } =
  await import('../src/lib/finder.ts');
const { projects } = await import('../src/lib/data/projects/index.ts');

test('normalizeWeights scales to 1 and falls back to the official weights', () => {
  const w = normalizeWeights({ chain: 2, control: 1, fairness: 1 });
  assert.ok(Math.abs(w.chain + w.control + w.fairness - 1) < 1e-12);
  assert.equal(w.chain, 0.5);
  assert.deepEqual(normalizeWeights({ chain: 0, control: 0, fairness: 0 }), DEFAULT_WEIGHTS);
  assert.deepEqual(normalizeWeights({ chain: NaN, control: -1, fairness: Infinity }), DEFAULT_WEIGHTS);
});

test('every preset sums to 1', () => {
  for (const p of PRESETS) {
    const s = p.weights.chain + p.weights.control + p.weights.fairness;
    assert.ok(Math.abs(s - 1) < 1e-9, p.id);
  }
});

test('official weights reproduce the official total (within rounding)', () => {
  for (const p of projects) {
    if (p.scores.killSwitchActive) continue;
    assert.ok(Math.abs(personalScore(p.scores, DEFAULT_WEIGHTS) - p.scores.totalScore) <= 0.1 + 1e-9, p.id);
  }
});

test('kill switch stays capped at 1.0 whatever the weights', () => {
  const capped = { chainScore: 9, controlScore: 9, fairnessScore: 9, killSwitchActive: true };
  assert.equal(personalScore(capped, { chain: 1, control: 0, fairness: 0 }), 1);
  const free = { ...capped, killSwitchActive: false };
  assert.equal(personalScore(free, { chain: 1, control: 0, fairness: 0 }), 9);
});

test('rankProjects: complete, ordered, official rank kept', () => {
  const r = rankProjects(projects, { chain: 0.2, control: 0.7, fairness: 0.1 });
  assert.equal(r.length, projects.length);
  assert.deepEqual(r.map((x) => x.rank), r.map((_, i) => i + 1));
  for (let i = 1; i < r.length; i++) assert.ok(r[i - 1].score >= r[i].score);
  assert.deepEqual([...r.map((x) => x.officialRank)].sort((a, b) => a - b), r.map((_, i) => i + 1));
  const official = rankProjects(projects, DEFAULT_WEIGHTS);
  assert.ok(official.every((x) => Math.abs(x.rank - x.officialRank) <= 1), 'official weights keep the order (ties aside)');
});
