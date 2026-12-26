// A stranger's recalculation (public/recompute.mjs, no site code) must give the published numbers.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { GET } = await import('../src/app/scores.json/route.ts');
const { points, range } = await import('../public/recompute.mjs');
const { getScoreFromMapping, getAllCriteria } = await import('../src/lib/framework/index.ts');

const data = await GET().json();

test('recompute.mjs gives exactly the published range of every network', () => {
  assert.equal(data.projects.length, 8);
  for (const p of data.projects) assert.deepEqual(range(p, data.rules), p.range, p.id);
});

test('the published bands give the same points as the site, for any value', () => {
  for (const c of getAllCriteria()) {
    const bands = data.rules.criteria.find((x) => x.id === c.id).bands;
    for (let v = 0; v <= 120; v += 0.25) assert.equal(points(v, bands), getScoreFromMapping(v, c.mappings), `${c.id} ${v}`);
    for (const v of [500, 1000, 4999, 5000, 10000, 30000]) assert.equal(points(v, bands), getScoreFromMapping(v, c.mappings), `${c.id} ${v}`);
  }
});
