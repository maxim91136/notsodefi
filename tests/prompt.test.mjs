// The copyable AI prompt ("Your coin is missing?") must carry the whole method and the honesty rules,
// and must not name or rate any coin.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scorePrompt } from '../src/lib/framework/prompt.ts';
import { getAllCriteria } from '../src/lib/framework/scoring.ts';
import { projects } from '../src/lib/data/projects/index.ts';

for (const lang of ['en', 'de']) {
  test(`prompt carries all criteria, weights and the kill switch (${lang})`, () => {
    const p = scorePrompt(lang);
    for (const c of getAllCriteria()) assert.match(p, new RegExp(`^${c.id} \\(`, 'm'), c.id);
    assert.ok(p.includes(lang === 'de' ? '0,4 × Chain + 0,4 × Control + 0,2 × Fairness' : '0.4 × Chain + 0.4 × Control + 0.2 × Fairness'));
    assert.match(p, lang === 'de' ? /höchstens 1,0/ : /capped at 1\.0/);
    assert.match(p, /N\/A/);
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

test('prompt asks to flag thinly backed categories as uncertain', async () => {
  const { scorePrompt } = await import('../src/lib/framework/prompt.ts');
  assert.match(scorePrompt('de'), /weniger als die Hälfte.*unsicher/);
  assert.match(scorePrompt('en'), /fewer than half.*uncertain/);
  assert.match(scorePrompt('de'), /KEINEN Dreier-DeFi-Score als Zahl.*unvollständig/);
  assert.match(scorePrompt('en'), /NO Dreier DeFi Score as a number.*incomplete/);
});

test('prompt asks for full source URLs', () => {
  assert.match(scorePrompt('de'), /vollständige URL/);
  assert.match(scorePrompt('en'), /full URL/);
});

test('prompt separates facts from judgements and forbids accusations', () => {
  assert.match(scorePrompt('de'), /Tatsachen.*nur mit Quelle und Abrufdatum/);
  assert.match(scorePrompt('de'), /Keine Vorwürfe/);
  assert.match(scorePrompt('en'), /only with a source and the date/);
  assert.match(scorePrompt('en'), /no accusations/);
});

test('prompt demands primary sources and excludes AI summaries', () => {
  assert.match(scorePrompt('de'), /Nur Primärquellen.*Keine KI-generierten/);
  assert.match(scorePrompt('en'), /Primary sources only.*No AI-generated/);
});

test('prompt starts with the search and ends the escape hatch', () => {
  const de = scorePrompt('de', 'Testcoin');
  const en = scorePrompt('en', 'Testcoin');
  assert.match(de, /^Suche jetzt im Web nach aktuellen Daten zu Testcoin/);
  assert.match(en, /^Search the web now for current data on Testcoin/);
  assert.match(en, /- Testcoin Nakamoto coefficient\n/);
  assert.match(de, /erst nach erfolgloser Suche/);
  assert.match(en, /only after a search came up empty/);
  assert.match(de, /nichts aus dem Gedächtnis/);
  assert.match(en, /nothing from memory/);
  assert.match(de, /Modell 1\.0 regelt diesen Fall nicht/);
  assert.match(en, /model 1\.0 does not cover this case/);
  assert.match(de, /überhaupt nicht im Web suchen kannst.*gib keine Werte an\.$/);
  assert.match(en, /cannot search the web at all.*give no values\.$/);
});
