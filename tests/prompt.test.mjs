// The copyable AI prompt ("Your coin is missing?") must carry the whole method and the honesty rules,
// and must not name or rate any coin.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scorePrompt } from '../src/lib/framework/prompt.ts';
import { getAllCriteria } from '../src/lib/framework/scoring.ts';
import { projects } from '../src/lib/data/projects/index.ts';

for (const lang of ['en', 'de']) {
  test(`prompt carries the criteria of 2.0 and the launch questions, and no total (${lang})`, () => {
    const p = scorePrompt(lang);
    const counted = ['A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'B2', 'B3', 'B5', 'B6', 'C3'];
    for (const c of getAllCriteria()) assert.equal(new RegExp(`^${c.id} \\(`, 'm').test(p), counted.includes(c.id), c.id);
    assert.match(p, lang === 'de' ? /Zeigen die Unterlagen eine Stelle, die allein/ : /a party that alone can change or stop/);
    assert.match(p, lang === 'de' ? /in Prozent der Menge beim Start/ : /percent of the supply at launch/);
    assert.match(p, lang === 'de' ? /zählt wie der schlechteste Wert/ : /counts as the worst value/);
    assert.doesNotMatch(p, /0[.,]4 × Chain|N\/A/);
    assert.match(p, lang === 'de' ? /\[NAME DES COINS\]/ : /\[NAME OF THE COIN\]/);
    assert.match(p, lang === 'de' ? /keine Bewertung von NotSoDeFi/ : /not a NotSoDeFi rating/);
    assert.match(p, /Steve Dreier, Dreier Labs/);
  });
}

test('prompt names no listed coin except the Bitcoin benchmark in the bands', () => {
  for (const lang of ['en', 'de']) {
    const p = scorePrompt(lang);
    for (const pr of projects.filter((x) => x.id !== 'bitcoin')) {
      assert.ok(!new RegExp(`\\b${pr.name}\\b`).test(p), `${lang}: ${pr.name}`);
    }
  }
});

test('prompt ends with the CC BY 4.0 credit line', async () => {
  const { scorePrompt } = await import('../src/lib/framework/prompt.ts');
  const { citation } = await import('../src/lib/framework/citation.ts');
  for (const lang of ['de', 'en']) {
    const p = scorePrompt(lang);
    const credit = p.trimEnd().split('\n').at(-3);
    assert.ok(credit.endsWith(`${citation(lang)}“`) || credit.endsWith(`${citation(lang)}"`), lang);
    assert.ok(p.includes('CC BY 4.0'));
  }
});

test('prompt asks to flag thinly backed groups and forbids calculating', () => {
  assert.match(scorePrompt('de'), /weniger als die Hälfte belegt.*unsicher/);
  assert.match(scorePrompt('en'), /fewer than half are backed.*uncertain/);
  assert.match(scorePrompt('de'), /Rechne nichts aus.*keine Gesamtnote/);
  assert.match(scorePrompt('en'), /Do not calculate anything.*no total score/);
});

test('prompt asks for full source URLs', () => {
  assert.match(scorePrompt('de'), /vollständige URL/);
  assert.match(scorePrompt('en'), /full URL/);
});

test('prompt allows marked secondary sources and assessments, but nothing invented and no accusations', () => {
  const de = scorePrompt('de');
  const en = scorePrompt('en');
  assert.match(de, /Zweitquellen.*ausdrücklich erlaubt/);
  assert.match(en, /secondary sources.*explicitly allowed/);
  for (const w of ['belegt', 'unsicher', 'Einschätzung']) assert.ok(de.includes(`„${w}“`), w);
  for (const w of ['backed', 'unsure', 'assessment']) assert.ok(en.includes(`"${w}"`), w);
  assert.match(de, /keine erfundenen Zahlen oder Quellen, keine Vorwürfe/);
  assert.match(en, /no invented numbers or sources, no accusations/);
});

test('prompt starts with the search and ends the escape hatch', () => {
  const de = scorePrompt('de', 'Testcoin');
  const en = scorePrompt('en', 'Testcoin');
  assert.match(de, /^Suche jetzt im Web nach aktuellen Daten zu Testcoin/);
  assert.match(en, /^Search the web now for current data on Testcoin/);
  assert.match(en, /- Testcoin Nakamoto coefficient\n/);
  assert.match(de, /A1 bis A5 die Chain darunter/);
  assert.match(en, /A1 to A5 describe the chain underneath/);
  assert.match(de, /überhaupt nicht im Web suchen kannst.*gib keine Werte an\.$/);
  assert.match(en, /cannot search the web at all.*give no values\.$/);
});

test('for a listed network the prompt links the rating but gives no number', () => {
  const url = 'https://notsodefi.com/projects/bitcoin';
  for (const lang of ['de', 'en']) {
    const quoted = scorePrompt(lang, 'Bitcoin (BTC)', url).match(/: (https:\/\/[^\s“"]+)[“"]$/m);
    assert.equal(quoted?.[1], url);
    assert.ok(!scorePrompt(lang, 'Another coin').includes('/projects/'));
  }
});
