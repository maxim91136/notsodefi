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
  const v = withValue(withValue({}, 'B5', 10), 'B5', undefined);
  assert.deepEqual(v, {});
  assert.equal(calculateProjectScores(v).killSwitchActive, false);
  assert.deepEqual(withValue({ A1: 3 }, 'A1', NaN), {});
  assert.deepEqual(withValue({ A1: 3 }, 'A1', -1), {});
});

test('completeness needs half of the criteria in every category', () => {
  const all = getAllCriteria();
  assert.deepEqual(completeness({}, all), { rated: 0, total: 14, unknown: 0, open: 14, enough: false });
  assert.equal(completeness({ A1: 1, A2: 1, A3: 1, B1: 1, B2: 1, B3: 1, C1: 1 }, all).enough, false);
  assert.equal(completeness({ A1: 1, A2: 1, A3: 1, B1: 1, B2: 1, B3: 1, C1: 1, C2: 1 }, all).enough, true);
  // What does not apply is not asked for, unknown is a missing value.
  const ab = { A1: 1, A2: 1, A3: 1, B1: 1, B2: 1, B3: 1 };
  assert.equal(completeness({ ...ab, C1: 1, C3: null }, all).enough, true);
  assert.equal(completeness({ ...ab, C1: 1, C2: 'unknown', C3: 'unknown' }, all).enough, false);
  assert.equal(completeness({ ...ab, C1: null, C2: null, C3: null }, all).enough, false);
  assert.deepEqual(completeness({ ...ab, C1: [3, 9], C2: 'unknown', C3: null }, all), { rated: 7, total: 13, unknown: 1, open: 5, enough: true });
});

test('unknown and "does not apply" bring no points and cost none', () => {
  const values = { A1: 3, A2: 66, B1: 8, C1: 0 };
  const total = calculateProjectScores(values).totalScore;
  assert.equal(calculateProjectScores({ ...values, A4: 'unknown', B5: 'unknown', C3: null }).totalScore, total);
  assert.equal(calculateProjectScores({ B5: 'unknown' }).killSwitchActive, false);
});

test('documented bounds: the single score is the average of their points', () => {
  const c2 = getAllCriteria().find((c) => c.id === 'C2');
  const points = [3, 9, 30].map((v) => getScoreFromMapping(v, c2.mappings));
  assert.equal(calculateProjectScores({ C2: [3, 9, 30] }).criterionScores[0].score, Math.round((points[0] + points[1] + points[2]) / 0.3) / 10);
});

test('B2 from a count: people and merges per person', async () => {
  const { b2FromPeople, parseMerges, mergesFromHash } = await import('../src/lib/calculator.ts');
  const { mergeValue, effectivePeople } = await import('../src/lib/framework/merges.ts');
  assert.deepEqual([1, 2, 3, 5, 7, 10, 40].map(b2FromPeople), [2, 3, 4, 5, 6, 8, 8]);
  assert.equal(b2FromPeople(0), undefined);
  assert.equal(effectivePeople([10, 10, 10]).toFixed(6), '3.000000');
  assert.deepEqual(mergeValue([5, 5, 5]), { value: 4, readings: [4, 4] });
  // One person with nearly all merges: by heads 3, in effect 1
  assert.equal(mergeValue([98, 1, 1]).readings[0], 4);
  assert.ok(mergeValue([98, 1, 1]).readings[1] < 2.1);
  assert.deepEqual(parseMerges('120, 30; 0 <b> 5'), [120, 30, 5]);
  const all = getAllCriteria();
  const values = { B2: mergeValue([120, 30, 5]).value };
  const hash = `#${toHash(values, all, [120, 30, 5])}`;
  assert.deepEqual(fromHash(hash, all), values);
  assert.deepEqual(mergesFromHash(hash, values), [120, 30, 5]);
  assert.deepEqual(mergesFromHash(hash, { B2: 8 }), []);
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
  const states = { A1: 3, A4: 'unknown', C2: [3, 9, 30], C3: null };
  assert.equal(toHash(states, all), 'A1=3&A4=u&C2=3_9_30&C3=n');
  assert.deepEqual(fromHash(`#${toHash(states, all)}`, all), states);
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

test('a shared variant gives the same range when it is opened again', async () => {
  const { whose, startFromHash } = await import('../src/lib/calculator.ts');
  const { rangeOfValues } = await import('../src/lib/data/ranges.ts');
  const all = getAllCriteria();
  const rated = projects.map((p) => ({ id: p.id, name: p.name, symbol: p.symbol, values: valuesFromScores(p.scores.criterionScores) }));
  // What the page does: the range follows from the values and from whose rating it is.
  const shown = (values, start) => {
    const owner = whose('', values, start, rated);
    const variantOf = owner.kind === 'variant' ? owner.network.id : undefined;
    return { range: rangeOfValues(values, variantOf), link: `#${toHash(values, all, [], variantOf)}` };
  };
  let lostWithout = 0;
  for (const n of rated) {
    for (const id of ['A1', 'B1', 'B5']) {
      const sent = shown({ ...n.values, [id]: n.values[id] - 1 }, n.id);
      const opened = shown(fromHash(sent.link, all), startFromHash(sent.link, rated));
      assert.deepEqual(opened, sent, `${n.id} ${id}`);
      if (JSON.stringify(rangeOfValues(fromHash(sent.link, all))) !== JSON.stringify(sent.range)) lostWithout++;
    }
    // An unchanged rating needs no start.
    assert.doesNotMatch(shown(n.values, n.id).link, /v=/);
  }
  assert.ok(lostWithout > 0);
  // Links from before, and unknown networks: values as they are, no start
  assert.equal(startFromHash('#A1=3&B1=7', rated), null);
  assert.equal(startFromHash('#A1=3&v=<b>', rated), null);
  assert.deepEqual(fromHash('#A1=3&v=bitcoin', all), { A1: 3 });
  // Long decimals survive the trip
  assert.deepEqual(fromHash(toHash({ A2: 66.66666666666667 }, all), all), { A2: 66.66666666666667 });
});

test('every listed coin says how it is secured, with a source, and the prompt carries it', async () => {
  const { COIN_NAMES, securityOf } = await import('../src/lib/data/coin-names.ts');
  const { SECURITY } = await import('../src/lib/data/coin-security.ts');
  const { scorePrompt } = await import('../src/lib/framework/prompt.ts');
  assert.deepEqual(Object.keys(SECURITY).sort(), COIN_NAMES.map(([, s]) => s).sort());
  for (const [name, symbol] of COIN_NAMES) {
    const known = securityOf(name);
    assert.equal(known, SECURITY[symbol], name);
    assert.match(known.source, /^https:\/\//);
    for (const lang of ['de', 'en']) {
      const p = scorePrompt(lang, name, undefined, known);
      assert.ok(p.includes(known.label[lang]) && p.includes(known.source), name);
    }
  }
  assert.equal(securityOf('tao').kind, 'other');
  assert.equal(securityOf('Testcoin'), undefined);
  // The rated networks: seven with mining, Ethereum with staking.
  for (const p of projects) assert.equal(securityOf(p.name).kind, p.id === 'ethereum' ? 'pos' : 'pow', p.name);
  assert.doesNotMatch(scorePrompt('de', 'Testcoin'), /Stand am 30\.12\.2026/);
});
