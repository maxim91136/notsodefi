import test from 'node:test';
import assert from 'node:assert/strict';
import daten from '../src/lib/model20/daten.json' with { type: 'json' };
import { rechne } from '../src/lib/model20/rechnung.mjs';
import { eingabe, start, startSpanne } from '../src/lib/model20/start.mjs';

const f = (r) => `${r.low.toFixed(1)}-${r.high.toFixed(1)}`;
// Heute | Start | Regeltreue alle | zehn Jahre
const SOLL = {
  bitcoin: ['5.3-6.3', '6.3-7.3', '6.0-7.1', '10.0-10.0'],
  ethereum: ['4.2-6.4', '3.7-3.7', '3.3-4.7', '5.6-6.6'],
  litecoin: ['3.4-4.4', '6.3-6.3', '7.5-8.4', '7.5-8.4'],
  monero: ['4.1-5.4', '6.3-6.3', '3.6-5.1', '5.9-6.9'],
  dogecoin: ['3.5-4.5', '5.8-5.8', '8.7-9.6', '8.7-9.6'],
  bitcoincash: ['3.7-5.3', '6.3-7.3', '2.7-4.3', '2.7-4.3'],
  kaspa: ['3.5-4.9', '5.8-5.8', '4.4-6.2', '4.4-6.2'],
  etc: ['3.0-4.1', '3.7-3.7', '6.6-7.7', '6.6-7.7'],
};

test('2.0: die acht Netze ergeben die geprueften Spannen', () => {
  const e = rechne();
  for (const [id, soll] of Object.entries(SOLL)) {
    assert.deepEqual([f(e[id].heute), f(startSpanne(id)), f(e[id].regelAlle), f(e[id].regelZehn)], soll, id);
  }
});

test('2.0 Start: ungueltige Eingaben und Teilbeleg', () => {
  assert.throws(() => start({ schuerfen: -1, teil: true }), RangeError);
  assert.throws(() => start({ offen: 3 }), RangeError);
  assert.equal(start({ schuerfen: 3, teil: true }).toFixed(1), '6.8');
  assert.equal(start({ schuerfen: 3 }).toFixed(1), '7.8');
  assert.equal(start({ heimlich: true }), 0);
});

test('2.0 Start: Leerstring, null und 0', () => {
  assert.equal(eingabe(''), null);
  assert.equal(eingabe('  '), null);
  assert.equal(eingabe(null), null);
  assert.equal(eingabe('0'), 0);
  assert.equal(eingabe('2,5'), 2.5);
  assert.throws(() => eingabe('abc'), RangeError);
  assert.throws(() => start({ schuerfen: '' }), RangeError);
  assert.throws(() => start({ zuteilung: '' }), RangeError);
  assert.throws(() => start({ zuteilung: null }), RangeError);
  assert.equal(start({ schuerfen: null }).toFixed(1), '6.8');
  assert.equal(start({ schuerfen: 0 }), 9);
});

test('2.0 Rechner: Angaben zum Start bewegen weder Heute noch Regeltreue (E1)', () => {
  const fest = daten.projects.find((p) => p.id === 'litecoin');
  const mit = (werte) => ({
    ...fest,
    allein: 'nein',
    alleinQuelle: { url: 'https://example.org' },
    criteria: fest.criteria.map((c) => (c.id in werte ? { ...c, state: 'value', value: werte[c.id] } : c)),
  });
  const basis = rechne(mit({ C1: 0, C2: 0 })).eigen;
  for (const werte of [{ C1: 100, C2: 100 }, { C1: 50, C2: 5 }]) {
    assert.deepEqual(rechne(mit(werte)).eigen, basis);
  }
  assert.ok(basis.heute.low > 1); // nicht nur die Kappung geprüft
});

test('2.0 Rechner: eigene Werte ändern die acht festen Netze nicht', () => {
  const vorher = rechne();
  rechne({ criteria: [] });
  assert.deepEqual(rechne(), vorher);
  assert.equal(rechne({ criteria: [] }).eigen.heute, null);
});

test('2.0 Kaspa: die Knotenzahl in den Daten wirkt (kein Überschreiben im Code)', () => {
  const kaspa = daten.projects.find((p) => p.id === 'kaspa');
  const a5 = kaspa.criteria.find((c) => c.id === 'A5');
  assert.equal(a5.value, 248);
  a5.value = 692; // rechne() liest dieselbe Datei
  try {
    assert.equal(f(rechne().kaspa.heute), '3.7-5.0');
  } finally {
    a5.value = 248;
  }
});

test('2.0 Rechner: Eingang nimmt nur gültige Angaben', () => {
  const ltc = daten.projects.find((p) => p.id === 'litecoin');
  const rechner = (id, zeile, mehr = {}) =>
    rechne({
      ...ltc, // bringt readings mit: sie dürfen nicht wirken
      allein: 'nein',
      alleinQuelle: { url: 'https://example.org' },
      criteria: [...ltc.criteria.filter((c) => c.id !== id), ...(zeile ? [{ id, ...zeile }] : [])],
      ...mehr,
    }).eigen.heute;
  assert.deepEqual(rechner('B1', { state: 'value', value: 10 }), rechner('B1', { state: 'value', value: 9 }));
  assert.notDeepEqual(rechner('B2', { state: 'value', value: 0 }), rechner('B2', { state: 'value', value: 9 }));
  const unbekannt = rechner('A2', { state: 'unknown', value: null });
  for (const zeile of [null, { state: 'value' }, { state: 'value', value: '' }, { state: 'value', value: -1 },
    { state: 'value', value: 101 }, { state: 'does-not-apply' }]) {
    assert.deepEqual(rechner('A2', zeile), unbekannt, JSON.stringify(zeile));
  }
  for (const url of [undefined, ' ', 'example', 'ftp://example.org', 'https://bad.port:abc']) {
    assert.ok(rechner('A2', { state: 'value', value: 50 }, { alleinQuelle: { url } }).high <= 1, String(url));
  }
});

test('daily measurements go into the figures, except Bitcoin A1 and A2', async () => {
  const { daten } = await import('../src/lib/data/modell20-daten.ts');
  const { readFileSync } = await import('node:fs');
  const auto = JSON.parse(readFileSync(new URL('../data/auto-values.json', import.meta.url), 'utf8'));
  const value = (data, p, c) => data.projects.find((x) => x.id === p).criteria.find((x) => x.id === c).value;
  const day = new Date(`${auto.date}T12:00:00Z`);
  assert.equal(value(daten(day), 'litecoin', 'A1'), auto.values.litecoin.A1);
  assert.equal(value(daten(day), 'dogecoin', 'A5'), auto.values.dogecoin.A5);
  assert.equal(value(daten(day), 'bitcoin', 'A5'), auto.values.bitcoin.A5);
  const old = daten(new Date(day.getTime() + 30 * 86400000));
  assert.equal(value(daten(day), 'bitcoin', 'A2'), value(old, 'bitcoin', 'A2'));
});
