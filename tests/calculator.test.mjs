// Tests for the calculator helpers (src/lib/calculator.ts)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { bandValue, inBand, withValue, completeness, valuesFromScores, unitOf, toHash, fromHash } = await import('../src/lib/calculator.ts');
const { getAllCriteria, calculateProjectScores, getScoreFromMapping } = await import('../src/lib/framework/scoring.ts');
const { projects } = await import('../src/lib/data/projects/index.ts');

test('a tapped band enters a value that lies in this very band', () => {
  for (const c of getAllCriteria()) {
    for (const m of c.mappings) {
      const v = bandValue(m);
      const hits = c.mappings.filter((x) => inBand(v, x, c.mappings));
      assert.deepEqual(hits, [m], `${c.id} ${m.label}`);
      const range = Array.isArray(m.score) ? m.score : [m.score, m.score];
      const s = getScoreFromMapping(v, c.mappings);
      assert.ok(s >= Math.min(...range) && s <= Math.max(...range), `${c.id} ${m.label}: ${s}`);
    }
  }
});

test('values above the last band count as the last band, empty fields as no band', () => {
  const m = [{ min: 0, max: 5, score: 1 }, { min: 5, max: 10, score: 2 }];
  assert.equal(inBand(12, m[1], m), true);
  assert.equal(inBand(12, m[0], m), false);
  assert.equal(inBand(undefined, m[0], m), false);
});

test('clearing a field removes the value (B5 must not fall to 0 and trip the kill switch)', () => {
  const v = withValue(withValue({}, 'B5', 10), 'B5', null);
  assert.deepEqual(v, {});
  assert.equal(calculateProjectScores(v).killSwitchActive, false);
  assert.deepEqual(withValue({ A1: 3 }, 'A1', NaN), {});
  assert.deepEqual(withValue({ A1: 3 }, 'A1', -1), {});
});

test('completeness needs half of the criteria in every category', () => {
  const all = getAllCriteria();
  assert.deepEqual(completeness({}, all), { rated: 0, total: 14, enough: false });
  assert.equal(completeness({ A1: 1, A2: 1, A3: 1, B1: 1, B2: 1, B3: 1, C1: 1 }, all).enough, false);
  assert.equal(completeness({ A1: 1, A2: 1, A3: 1, B1: 1, B2: 1, B3: 1, C1: 1, C2: 1 }, all).enough, true);
});

test('starting from a project reproduces its published score', () => {
  for (const p of projects) {
    assert.equal(calculateProjectScores(valuesFromScores(p.scores.criterionScores)).totalScore, p.scores.totalScore, p.id);
  }
});

test('every criterion has a unit in both languages', () => {
  for (const c of getAllCriteria()) for (const l of ['en', 'de']) assert.ok(unitOf(c.id, l), `${c.id} ${l}`);
  assert.equal(unitOf('X9', 'en'), '');
});

test('a shared link carries the values and nothing else', () => {
  const all = getAllCriteria();
  const values = { A1: 3, A2: 66.5, B5: 0 };
  assert.equal(toHash(values, all), 'A1=3&A2=66.5&B5=0');
  assert.deepEqual(fromHash(`#${toHash(values, all)}`, all), values);
  assert.deepEqual(fromHash('#A1=-3&A2=1e9&A3=<b>&X1=4&A4=', all), {});
  assert.deepEqual(fromHash('', all), {});
});

test('coin name: one short line of plain text, used in the AI prompt, never in the link', async () => {
  const { cleanName, NAME_MAX, toHash } = await import('../src/lib/calculator.ts');
  const { scorePrompt } = await import('../src/lib/framework/prompt.ts');
  assert.equal(cleanName('  My\nCoin [x] <b> '), 'My Coin x b');
  assert.equal(cleanName('a'.repeat(99)).length, NAME_MAX);
  assert.match(scorePrompt('de', 'Testcoin'), /Projekt: Testcoin\n/);
  assert.match(scorePrompt('en'), /Project: \[NAME OF THE COIN\]/);
  assert.equal(toHash({ A1: 3 }, [{ id: 'A1' }]), 'A1=3');
});

test('coin list: names and symbols only, alphabetical, searchable by either', async () => {
  const { COIN_NAMES, matchCoins } = await import('../src/lib/data/coin-names.ts');
  const names = COIN_NAMES.map(([n]) => n);
  assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b, 'en')));
  assert.equal(new Set(COIN_NAMES.map(([, s]) => s)).size, COIN_NAMES.length);
  assert.ok(COIN_NAMES.every((e) => e.length === 2));
  for (const p of projects) assert.ok(names.includes(p.name), p.name);
  assert.deepEqual(matchCoins('xmr').map(([n]) => n), ['Monero']);
  assert.equal(matchCoins('').length, COIN_NAMES.length);
  assert.deepEqual(matchCoins('Bitcoin').map(([n]) => n), ['Bitcoin', 'Bitcoin Cash']);
  // A fully typed name must never bring the whole list back.
  for (const [name, symbol] of COIN_NAMES) {
    for (const typed of [name, name.toUpperCase(), name.toLowerCase(), symbol]) {
      const hits = matchCoins(typed);
      assert.ok(hits.length < COIN_NAMES.length, typed);
      assert.equal(hits[0][0].toLowerCase(), typed === symbol && name !== symbol ? hits[0][0].toLowerCase() : name.toLowerCase(), typed);
    }
  }
  assert.deepEqual(matchCoins('Solana').map(([n]) => n), ['Solana']);
  assert.deepEqual(matchCoins('sol').map(([n]) => n), ['Solana']);
  assert.equal(matchCoins('nichtdabei').length, 0);
});

test('the calculator says whose rating it shows', async () => {
  const { whose } = await import('../src/lib/calculator.ts');
  const rated = projects.map((p) => ({ id: p.id, name: p.name, symbol: p.symbol, values: valuesFromScores(p.scores.criterionScores) }));
  for (const n of rated) {
    // Unchanged, with or without the name, also after a trip through a shared link
    assert.deepEqual(fromHash(toHash(n.values, getAllCriteria()), getAllCriteria()), n.values, n.id);
    for (const coin of ['', n.name, n.name.toUpperCase(), n.symbol]) assert.deepEqual(whose(coin, n.values, null, rated), { kind: 'rating', network: n });
    const changed = { ...n.values, B1: n.values.B1 - 1 };
    assert.equal(whose('', changed, n.id, rated).kind, 'variant');
    assert.equal(whose(n.name, changed, n.id, rated).kind, 'variant');
    assert.deepEqual(whose(n.name, changed, null, rated), { kind: 'own', network: n });
    // A shared link with changed values, or any other coin: never a rating of NotSoDeFi
    assert.deepEqual(whose('', changed, null, rated), { kind: 'other' });
    assert.deepEqual(whose('Another coin', n.values, n.id, rated), { kind: 'other' });
  }
  const [a, b] = rated;
  assert.deepEqual(whose(b.name, a.values, a.id, rated), { kind: 'own', network: b });
});
