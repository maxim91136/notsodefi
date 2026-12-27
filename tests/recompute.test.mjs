// A stranger's recalculation (public/recompute.mjs, no site code) must give the published numbers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { GET } = await import('../src/app/scores.json/route.ts');
const { mergeReadings, points, range } = await import('../public/recompute.mjs');
const { getScoreFromMapping, getAllCriteria } = await import('../src/lib/framework/index.ts');

const data = await GET().json();

test('recompute.mjs gives exactly the published range of every network', () => {
  assert.equal(data.projects.length, 8);
  for (const p of data.projects) assert.deepEqual(range(p, data.rules), p.range, p.id);
});

for (const version of ['1.0', '1.1']) {
  test(`the archived file of model ${version} still gives its own ranges`, () => {
    const old = JSON.parse(readFileSync(new URL(`../public/scores-${version}.json`, import.meta.url), 'utf8'));
    assert.equal(old.modelVersion, version);
    for (const p of old.projects) assert.deepEqual(range(p, old.rules), p.range, p.id);
  });
}

test('B2 can be recalculated from the published merges', () => {
  for (const p of data.projects) {
    const b2 = p.criteria.find((c) => c.id === 'B2');
    if (!b2.merges) continue;
    const [heads, shares] = mergeReadings(b2.merges, data.rules.mergeCurve);
    assert.equal(b2.value, Math.round(((heads + shares) / 2) * 100) / 100, p.id);
    assert.ok(p.readings.some((sets) => sets[0].B2 === heads && sets[1].B2 === shares), p.id);
  }
});

test('the published bands give the same points as the site, for any value', () => {
  for (const c of getAllCriteria()) {
    const bands = data.rules.criteria.find((x) => x.id === c.id).bands;
    for (let v = 0; v <= 120; v += 0.25) assert.equal(points(v, bands), getScoreFromMapping(v, c.mappings), `${c.id} ${v}`);
    for (const v of [500, 1000, 4999, 5000, 10000, 30000]) assert.equal(points(v, bands), getScoreFromMapping(v, c.mappings), `${c.id} ${v}`);
  }
});
