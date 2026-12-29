// The calculator of model 2.0: what an empty field means, what a link keeps and whose figures are shown.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const c = await import('../src/lib/calculator.ts');
const { startSpanne } = await import('../src/lib/model20/start.mjs');
const { projects } = await import('../src/lib/data/projects/index.ts');

const full = { A1: 3, A2: 60, A3: 2, A4: 50, A5: 2000, B1: 7, B2: 5, B3: 7, C3: null, B5: 10, B6: 8 };
const source = { ...c.EMPTY_EXTRA, allein: true, url: 'https://example.org/doc' };

test('an empty launch field is unknown, "0" is a documented zero', () => {
  assert.equal(c.startFigure(c.EMPTY_EXTRA), null);
  assert.deepEqual(c.startFigure({ ...c.EMPTY_EXTRA, zu: '0', f1: true, f2: true }), c.startFigure({ ...c.EMPTY_EXTRA, zu: '0', sm: '5,45', f1: true, f2: true }));
  assert.equal(c.startFigure({ ...c.EMPTY_EXTRA, zu: '0', sm: '0', f1: true, f2: true }).low, 9);
  assert.equal(c.startFigure({ ...c.EMPTY_EXTRA, zu: '0', sm: '0' }).low, 8);
  assert.equal(c.startFigure({ ...c.EMPTY_EXTRA, zu: '0', sm: 'x' }), null);
  assert.equal(c.startFigure({ ...c.EMPTY_EXTRA, zu: '101' }), null);
  assert.equal(c.startFigure({ ...c.EMPTY_EXTRA, heimlich: true }).low, 0);
});

test('"no single party" counts only with a web address', () => {
  assert.ok(c.figures(full, source).heute.high > 1);
  for (const url of ['', 'nope', 'https://x']) assert.ok(c.figures(full, { ...source, url }).heute.high <= 1, url);
  assert.ok(c.figures(full, c.EMPTY_EXTRA).heute.high <= 1);
});

test('unknown counts as the worst value and too few values give no figure', () => {
  const some = c.figures({ ...full, B1: 'unknown' }, source);
  assert.ok(some.heute.high < c.figures(full, source).heute.high);
  assert.equal(c.figures({ A1: 3 }, source).heute, null);
});

test('a link keeps every entry and ignores what is not valid', () => {
  const extra = { zu: '16.53', sm: '0', f1: true, f2: false, heimlich: false, allein: true, url: 'https://example.org/a?b=1&c=2#d', teil: false };
  assert.deepEqual(c.extraFromHash(`#A1=3&${c.extraToHash(extra)}`), extra);
  assert.equal(c.extraToHash(c.EMPTY_EXTRA), '');
  assert.deepEqual(c.extraFromHash('#za=abc&sm=-1&f=2&u=javascript:alert(1)'), c.EMPTY_EXTRA);
});

test('the entries of every rated network give its published launch', () => {
  for (const p of projects) {
    const { values, extra } = c.networkEntries(p.id, c.valuesFromScores(p.scores.criterionScores));
    assert.ok(Object.keys(values).every((id) => c.CALC_IDS.includes(id)), p.id);
    assert.equal(extra.allein, true, p.id);
    assert.equal(c.startFigure(extra).low, startSpanne(p.id).low, p.id);
  }
});

test('a shared link gives the same launch and backing as before sharing', async () => {
  const c = await import('../src/lib/calculator.ts');
  const e = { ...c.EMPTY_EXTRA, zu: '0', sm: '1', f1: true, f2: true, allein: true, url: 'HTTPS://example.org/doc', teil: true };
  const back = c.extraFromHash(c.extraToHash(e));
  assert.equal(c.backed(back), c.backed(e));
  assert.deepEqual(c.startFigure(back), c.startFigure(e));
  assert.deepEqual(c.startFigure(e), { low: 6.8, high: 6.8 });
  assert.equal(c.shareable(e), true);
  assert.equal(c.shareable({ ...e, sm: '101' }), false);
});

test('a source address counts the same before and after sharing, and an overlong one locks the link', async () => {
  const c = await import('../src/lib/calculator.ts');
  const long = 'https://example.org/'.padEnd(300, 'a') + ' b';
  for (const url of ['https:example.org/doc', 'HTTPS://example.org/doc', long, 'https://example.org/a b']) {
    const e = { ...c.EMPTY_EXTRA, allein: true, url };
    if (!c.shareable(e)) { assert.equal(c.backed(e), false, url); continue; }
    assert.equal(c.backed(c.extraFromHash(c.extraToHash(e))), c.backed(e), url);
  }
  assert.equal(c.shareable({ ...c.EMPTY_EXTRA, url: long }), false);
});

test('another spelling of the same share is the same entry, before and after sharing', () => {
  const official = { ...c.EMPTY_EXTRA, zu: '0', sm: '5.45', f1: true, f2: true };
  for (const typed of [{ zu: '0', sm: '5,45' }, { zu: '0.00', sm: '5.450' }]) {
    const e = { ...official, ...typed };
    assert.ok(c.sameExtra(e, official));
    assert.ok(c.sameExtra(c.extraFromHash(c.extraToHash(e)), e));
  }
  assert.ok(!c.sameExtra({ ...official, zu: '' }, official));
  assert.ok(!c.sameExtra({ ...official, sm: '5.46' }, official));
});
