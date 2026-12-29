// Startregel 2.0 (Stand 29.12.2026): Hoechstwert 9; von Zuteilung und fruehem Schuerfen zaehlt der groessere Nachteil.
const KURVE = [[0, 9], [5, 7], [10, 5], [20, 3], [50, 1], [100, 0]];
export function punkte(anteil) {
  if (!(Number.isFinite(anteil) && anteil >= 0 && anteil <= 100)) throw new RangeError(`Anteil ausserhalb 0..100: ${anteil}`);
  for (let i = 1; i < KURVE.length; i++) {
    const [a, x] = KURVE[i - 1], [b, y] = KURVE[i];
    if (anteil <= b) return x + ((y - x) * (anteil - a)) / (b - a);
  }
}
const MENGE = 20130848;
export const ERSATZ = (1097650 / MENGE) * 100; // gewaehlte Bitcoin-Schaetzung
const UNTEN = (600000 / MENGE) * 100;
const ETH = (11901484.24 / 72009990.5) * 100; // Menge beim Start

/** Formularfeld -> Wert: leer ist unbekannt (null), "0" ist eine belegte Null. */
export function eingabe(text) {
  const t = String(text ?? '').trim().replace(',', '.');
  if (t === '') return null;
  const zahl = Number(t);
  punkte(zahl);
  return zahl;
}

export function start({ zuteilung = 0, schuerfen = null, offen = 0, heimlich = false, teil = false }) {
  punkte(zuteilung);
  if (schuerfen !== null) punkte(schuerfen);
  if (![0, 1, 2].includes(offen)) throw new RangeError(`Offene Fragen nicht 0, 1 oder 2: ${offen}`);
  if (heimlich) return 0;
  const s = schuerfen === null ? ERSATZ : teil ? Math.max(schuerfen, ERSATZ) : schuerfen;
  return Math.max(0, Math.min(punkte(zuteilung), punkte(s)) - 0.5 * offen);
}

// Offene Fragen F1 (Termin vorher angekuendigt) und F2 (Software bis Block 1), ohne Mindestfrist
const btc = { schuerfen: [UNTEN, ERSATZ], offen: 1 };
export const NETZE = {
  bitcoin: btc,
  ethereum: { zuteilung: ETH },
  litecoin: { offen: 1 },
  monero: { offen: 1 },
  dogecoin: { offen: 2 },
  bitcoincash: btc,
  kaspa: { offen: 2 },
  etc: { zuteilung: ETH },
};

const rund = (x) => Math.round(x * 10) / 10;
export function startSpanne(id) {
  const n = NETZE[id];
  const werte = (n.schuerfen ?? [null]).map((schuerfen) => rund(start({ ...n, schuerfen })));
  return { low: Math.min(...werte), high: Math.max(...werte) };
}
