// A stranger's recalculation (public/recompute.mjs for 2.0, recompute-1.3.mjs for the archive) must give the published numbers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { GET } = await import('../src/app/scores.json/route.ts');
const { mergeReadings, points, range } = await import('../public/recompute-1.3.mjs');
const { getScoreFromMapping, getAllCriteria } = await import('../src/lib/framework/index.ts');

const data = JSON.parse(readFileSync(new URL('../public/scores-1.3.json', import.meta.url), 'utf8'));
const now = await GET().json();

test('recompute.mjs is up to date and gives exactly the published figures of model 2.0', async () => {
  const { recompute } = await import('../scripts/make-recompute.mjs');
  assert.equal(readFileSync(new URL('../public/recompute.mjs', import.meta.url), 'utf8'), recompute(), 'run node scripts/make-recompute.mjs');
  const own = await import('../public/recompute.mjs');
  own.load(now.calculation);
  const result = own.rechne();
  assert.equal(now.projects.length, 8);
  for (const p of now.projects) assert.deepEqual([result[p.id].heute, own.startSpanne(p.id), result[p.id].regelAlle, result[p.id].regelZehn], [p.today, p.launch, p.ruleFidelity.all, p.ruleFidelity.lastTenYears], p.id);
});

test('recompute.mjs gives exactly the published range of every network', () => {
  assert.equal(data.projects.length, 8);
  for (const p of data.projects) assert.deepEqual(range(p, data.rules, data.projects), p.range, p.id);
});

test('a network with a shared early history takes the reading drawn for the network it split from', () => {
  const of = (id) => data.projects.find((p) => p.id === id);
  assert.deepEqual(of('bitcoincash').origin, { from: 'bitcoin', share: { C1: 1, C2: 1 } });
  assert.deepEqual(of('etc').origin, { from: 'ethereum', share: { C2: 0.75 } });
  // If Bitcoin's history had only one, bad reading, Bitcoin Cash would get it in every run.
  const bad = data.projects.map((p) => (p.id === 'bitcoin' ? { ...p, readings: [[{ C1: 100, C2: 100 }]] } : p));
  assert.ok(range(of('bitcoincash'), data.rules, bad).high < of('bitcoincash').range.low);
});

test('B1 never counts above 9 in a run', () => {
  const p = data.projects[0];
  const at = (value) => range({ ...p, criteria: p.criteria.map((c) => (c.id === 'B1' ? { ...c, value } : c)) }, data.rules, data.projects);
  assert.equal(data.rules.judgementCap.B1, 9);
  assert.deepEqual(at(10), at(11));
  assert.notDeepEqual(at(10), range({ ...p, criteria: p.criteria.map((c) => (c.id === 'B1' ? { ...c, value: 10 } : c)) }, { ...data.rules, judgementCap: {} }, data.projects));
});

for (const version of ['1.0', '1.1', '1.2', '1.3']) {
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
