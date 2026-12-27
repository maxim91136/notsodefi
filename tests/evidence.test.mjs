// Model v0.3: every value on the site has a reason, a date and, where there is something to prove, a source.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { evidenceFor, MODEL_VERSION } = await import('../src/lib/data/evidence/index.ts');
const { projects } = await import('../src/lib/data/projects/index.ts');
const { getAllCriteria, getScoreFromMapping } = await import('../src/lib/framework/scoring.ts');
const { GET } = await import('../src/app/scores.json/route.ts');

const criteria = getAllCriteria();
const each = (fn) => projects.forEach((p) => criteria.forEach((c) => fn(p, c, evidenceFor(p.id)[c.id])));

test('all projects have evidence for all 14 criteria, in both languages, with a date', () => {
  each((p, c, e) => {
    const at = `${p.id} ${c.id}`;
    assert.ok(e, at);
    assert.ok(e.why.en.length > 20 && e.why.de.length > 20, at);
    assert.match(e.asOf, /^20\d\d-\d\d(-\d\d)?$/, at);
    assert.equal(e.value === null && !e.bounds, e.kind === 'na' || e.kind === 'unknown', `${at}: a gap is marked as a gap`);
    if (e.kind === 'na') assert.ok(e.sources.length > 0, `${at}: "does not apply" needs a source`);
    if (e.bounds) assert.ok(e.value === null && e.bounds.length > 1 && e.sources.length > 0, `${at}: bounds`);
    for (const s of e.sources) assert.match(s.url, /^https:\/\//, at);
    assert.doesNotMatch(`${e.why.en} ${e.why.de}`, /\b(scam|fraud|Betrug|we|wir)\b/i, at);
  });
});

test('measured and old figures always name a source', () => {
  each((p, c, e) => {
    if (e.kind === 'measured' || e.kind === 'dated') assert.ok(e.sources.length > 0, `${p.id} ${c.id}`);
  });
});

test('the score is calculated from the evidence', () => {
  each((p, c, e) => {
    assert.equal(p.scores.criterionScores.find((s) => s.criterionId === c.id).rawValue, e.kind === 'unknown' ? 'unknown' : (e.bounds ?? e.value), `${p.id} ${c.id}`);
  });
});

test('better input never lowers a score: every criterion moves in one direction only', () => {
  for (const c of criteria) {
    const top = Math.max(...c.mappings.map((m) => (Number.isFinite(m.max) ? m.max : m.min * 2)));
    const values = Array.from({ length: 401 }, (_, i) => getScoreFromMapping((top * i) / 400, c.mappings));
    const up = values.every((v, i) => i === 0 || v >= values[i - 1] - 1e-9);
    const down = values.every((v, i) => i === 0 || v <= values[i - 1] + 1e-9);
    assert.ok(up || down, `${c.id} goes up and down`);
  }
});

test('0 to 10 criteria reach the full 10', () => {
  for (const id of ['B1', 'B2', 'B3', 'B5']) assert.equal(getScoreFromMapping(10, criteria.find((c) => c.id === id).mappings), 10, id);
});

test('scores.json carries the evidence and the model version', async () => {
  const body = await GET().json();
  assert.equal(body.modelVersion, MODEL_VERSION);
  for (const p of body.projects) {
    assert.equal(p.criteria.length, 14);
    assert.ok(p.criteria.every((c) => c.basis && c.asOf && c.reason && Array.isArray(c.sources)), p.id);
  }
});
