// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * The dated record behind B5 and B6 (model 1.0). B5 and B6 are not entered by hand:
 * they are calculated from the entries here.
 *
 * B5, deliberate interventions in balances or in the chain (attacks from outside do not count);
 * the lowest class found counts:
 *   10  no documented intervention
 *    6  a small circle, only bug or attacker coins, or no documented loss for honest users;
 *       or a hard fork that everyone had to follow moved balances that were valid under the code
 *    3  a small circle reversed valid payments or deliberately stopped the whole running chain
 *       (a restart that keeps all balances is not a stop and counts 6)
 *    0  one single party can halt or freeze (kill switch: the total is capped at 1.0)
 *
 * B6, forced upgrades: the average of two numbers, each on the same scale.
 *   (1) interventions since launch: proof of work or consensus changed, money schedule changed or burn
 *       introduced, chain split in a dispute. One incident counts once, repairs count.
 *   (2) planned hard forks per five years: how often everyone had to switch.
 * Balances count in B5 only, so no event is punished twice.
 * The launch of a network is not a rule change: the split that created Bitcoin Cash is its start and does
 * not count. Years and hard forks are counted from the start.
 */
import type { Evidence, EvidenceSource } from './types';

export interface Intervention {
  date: string;
  cls: 6 | 3 | 0;
  en: string;
  de: string;
  source: EvidenceSource;
  more?: EvidenceSource[];
  /** Who decided, where documented. Shown, not scored. */
  by?: { en: string; de: string };
}

const src = (label: string, url: string): EvidenceSource => ({ label, url });

export const B5_EVENTS: Record<string, Intervention[]> = {
  bitcoin: [
    { date: '2010-08-15', cls: 6, en: 'a block that had created 184 billion coins was discarded', de: 'ein Block, der 184 Milliarden Coins erzeugt hatte, wurde verworfen', by: { en: 'a new client version, taken up by miners', de: 'eine neue Programmversion, von Minern übernommen' }, source: src('BitMEX Research, consensus forks (copy at Farside)', 'https://farside.co.uk/wp-content/uploads/2017/12/2017.12.28-A-complete-history-of-Bitcoins-consensus-forks-.pdf') },
    { date: '2013-03-12', cls: 3, en: 'after an unplanned split, mining pools gave up one chain, including one large double spend', de: 'nach einer ungeplanten Spaltung gaben Mining-Pools eine Kette auf, samt einer großen Doppelzahlung', by: { en: 'mining pools', de: 'Mining-Pools' }, source: src('BIP 50', 'https://bips.dev/50/') },
  ],
  ethereum: [
    { date: '2016-07-20', cls: 6, en: 'the DAO hard fork moved funds that were valid under the code', de: 'der DAO-Hard-Fork verschob Guthaben, die nach dem Code gültig waren', by: { en: 'a vote by ether holders, then node operators and miners', de: 'eine Abstimmung der Ether-Halter, dann Node-Betreiber und Miner' }, source: src('ethereum.org, history', 'https://ethereum.org/history') },
  ],
  litecoin: [
    { date: '2026-03-01', cls: 6, en: 'after a flaw had been used to create about 85,000 coins, developers and mining pools froze the attacker’s coins', de: 'nachdem durch einen Fehler rund 85.000 Coins erzeugt worden waren, sperrten Entwickler und Mining-Pools die Coins des Angreifers', by: { en: 'developers and mining pools', de: 'Entwickler und Mining-Pools' }, source: src('litecoin.com, incident report', 'https://litecoin.com/news/litecoin-mweb-security-incident-postmortem') },
  ],
  dogecoin: [],
  bitcoincash: [
    { date: '2019-05-15', cls: 3, en: 'two mining pools rewrote blocks and reversed payments', de: 'zwei Mining-Pools schrieben Blöcke neu und machten Zahlungen rückgängig', by: { en: 'two mining pools', de: 'zwei Mining-Pools' }, source: src('CoinDesk, miners undo transactions', 'https://www.coindesk.com/bitcoin-cash-miners-undo-attackers-transactions-with-51-attack/') },
  ],
  monero: [
    { date: '2014-09-04', cls: 6, en: 'after an attack on the network, one side of the split chain was discarded (a borderline case)', de: 'nach einem Angriff auf das Netz wurde eine Seite der gespaltenen Kette verworfen (Grenzfall)', by: { en: 'a fix released by the Monero developers', de: 'eine Korrektur der Monero-Entwickler' }, source: src('Monero Research Lab, MRL-0002', 'https://beta.getmonero.org/resources/research-lab/pubs/MRL-0002.pdf') },
  ],
  kaspa: [
    { date: '2021-11-22', cls: 6, en: 'the chain was restarted shortly after launch, keeping balances (a borderline case and weakly documented: date and cause only from an unofficial source; the code shows that today’s first block already carries balances)', de: 'die Kette wurde kurz nach dem Start neu gestartet, die Guthaben blieben erhalten (Grenzfall und schwach belegt: Datum und Anlass nur aus inoffizieller Quelle; der Code zeigt, dass der heutige erste Block schon Guthaben mitbringt)', by: { en: 'the developers (unofficial source)', de: 'die Entwickler (inoffizielle Quelle)' }, source: src('PoW Protocol University, Kaspa genesis', 'https://pow-protocol-university.web.app/kaspa-genesis-v3'), more: [src('rusty-kaspa, first block', 'https://github.com/kaspanet/rusty-kaspa/blob/master/consensus/core/src/config/genesis.rs')] },
  ],
  etc: [],
};

/** Sources of a network's record when no intervention was found. */
const NONE_SOURCES: Record<string, EvidenceSource[]> = {
  dogecoin: [src('Dogecoin chain parameters', 'https://github.com/dogecoin/dogecoin/blob/master/src/chainparams.cpp')],
  etc: [src('ethereumclassic.org, forks', 'https://ethereumclassic.org/knowledge/forks')],
};

interface Upgrades {
  /** Launch of the network. */
  since: string;
  /** Planned hard forks since launch. */
  hardForks: number;
  /** Interventions in the sense of B6 (1). */
  interventions: { en: string; de: string }[];
  /** Interventions left out in a second reading that goes into the range. */
  disputed?: number;
  note?: { en: string; de: string };
  sources: EvidenceSource[];
}

const iv = (en: string, de: string) => ({ en, de });

export const B6_RECORD: Record<string, Upgrades> = {
  bitcoin: {
    since: '2009-01-03', hardForks: 1, interventions: [],
    sources: [src('BitMEX Research, consensus forks (copy at Farside)', 'https://farside.co.uk/wp-content/uploads/2017/12/2017.12.28-A-complete-history-of-Bitcoins-consensus-forks-.pdf'), src('Bitcoin Core chain parameters', 'https://github.com/bitcoin/bitcoin/blob/master/src/kernel/chainparams.cpp')],
  },
  ethereum: {
    since: '2015-07-30', hardForks: 19,
    interventions: [iv('block reward cut 2017', 'Belohnung gesenkt 2017'), iv('block reward cut 2019', 'Belohnung gesenkt 2019'), iv('fee burn 2021', 'Gebührenverbrennung 2021'), iv('proof of stake 2022', 'Proof of Stake 2022'), iv('blob fee burn 2024', 'Blob-Verbrennung 2024')],
    sources: [src('go-ethereum, mainnet settings', 'https://github.com/ethereum/go-ethereum/blob/master/params/chainspecs/mainnet.json'), src('ethereum.org, history', 'https://ethereum.org/history')],
  },
  litecoin: {
    since: '2011-10-07', hardForks: 0, interventions: [],
    sources: [src('Litecoin chain parameters', 'https://github.com/litecoin-project/litecoin/blob/master/src/chainparams.cpp')],
  },
  dogecoin: {
    since: '2013-12-06', hardForks: 2,
    interventions: [iv('merged mining with Litecoin 2014', 'gemeinsames Mining mit Litecoin 2014')],
    sources: [src('Dogecoin chain parameters', 'https://github.com/dogecoin/dogecoin/blob/master/src/chainparams.cpp')],
  },
  bitcoincash: {
    since: '2017-08-01', hardForks: 12,
    interventions: [iv('split 11/2018', 'Spaltung 11/2018'), iv('split 11/2020', 'Spaltung 11/2020')],
    note: iv('The upgrade of May 2021 changed only relay rules and is not counted.', 'Das Upgrade vom Mai 2021 änderte nur Weiterleitungsregeln und zählt nicht mit.'),
    sources: [src('Bitcoin Cash Node chain parameters', 'https://github.com/bitcoin-cash-node/bitcoin-cash-node/blob/master/src/chainparams.cpp')],
  },
  monero: {
    since: '2014-04-18', hardForks: 11,
    interventions: [iv('mining algorithm 04/2018', 'Mining-Verfahren 04/2018'), iv('mining algorithm 10/2018', 'Mining-Verfahren 10/2018'), iv('mining algorithm 03/2019', 'Mining-Verfahren 03/2019'), iv('mining algorithm 11/2019', 'Mining-Verfahren 11/2019'), iv('permanent emission added after launch', 'Dauerausgabe nach dem Start eingebaut')],
    sources: [src('Monero hard fork list', 'https://github.com/monero-project/monero/blob/master/src/hardforks/hardforks.cpp'), src('settings at launch', 'https://github.com/monero-project/monero/blob/v0.8.8.6/src/cryptonote_config.h'), src('settings later', 'https://github.com/monero-project/monero/blob/v0.9.0/src/cryptonote_config.h')],
  },
  kaspa: {
    since: '2021-11-07', hardForks: 5,
    interventions: [iv('restart 11/2021', 'Neustart 11/2021'), iv('new emission schedule 05/2022', 'neuer Ausgabeplan 05/2022')],
    disputed: 1,
    note: iv('The hard forks: new emission schedule (released 12/2021), 04/2022, 09/2022, 05/2025 and 06/2026. The restart also counts in B5; the second reading leaves it out here.', 'Die Hard Forks: neuer Ausgabeplan (veröffentlicht 12/2021), 04/2022, 09/2022, 05/2025 und 06/2026. Der Neustart zählt auch in B5; die zweite Lesart lässt ihn hier weg.'),
    sources: [src('kaspad changelog', 'https://github.com/kaspanet/kaspad/blob/master/changelog.txt'), src('kaspa.org, history', 'https://kaspa.org/lore'), src('Kaspa on the emission schedule', 'https://medium.com/kaspa-currency/the-chromatic-symphony-of-kaspa-3b1e72796977'), src('rusty-kaspa, parameters', 'https://github.com/kaspanet/rusty-kaspa/blob/master/consensus/core/src/config/params.rs')],
  },
  etc: {
    since: '2015-07-30', hardForks: 12,
    interventions: [iv('cap on the money supply 2017', 'Obergrenze der Geldmenge 2017'), iv('new mining algorithm 2020', 'neues Mining-Verfahren 2020')],
    sources: [src('ethereumclassic.org, forks', 'https://ethereumclassic.org/knowledge/forks'), src('core-geth, Classic settings', 'https://github.com/etclabscore/core-geth/blob/master/params/config_classic.go')],
  },
};

/** Date of the record: ages and the ten-year window are counted from here, so results do not drift with the calendar. */
export const RECORD_DATE = '2026-12-26';

/** B5 from the record. With `notBefore`, older events are left out (used for the range). */
export function b5Value(id: string, notBefore = ''): number {
  return Math.min(10, ...(B5_EVENTS[id] ?? []).filter((e) => e.date >= notBefore).map((e) => e.cls));
}

/** Scale for both halves of B6: 0 → 10, 1 → 8, 2 → 6, 3 → 5, 4 → 3, then falling by a third per step down to 1 at 10. */
export function changeScale(n: number): number {
  if (n < 1) return 10;
  if (n < 2) return 8 - (n - 1);
  if (n < 4) return 6 - (n - 2);
  return Math.max(1, 3 - (n - 4) / 3);
}

export function b6Parts(id: string, disputed = false): { interventions: number; years: number; per5: number; value: number } {
  const r = B6_RECORD[id];
  const years = (Date.parse(RECORD_DATE) - Date.parse(r.since)) / (365.25 * 864e5);
  const per5 = (r.hardForks / years) * 5;
  const interventions = r.interventions.length - (disputed ? (r.disputed ?? 0) : 0);
  const value = Math.round(((changeScale(interventions) + changeScale(per5)) / 2) * 100) / 100;
  return { interventions, years, per5, value };
}

const month = (d: string) => `${d.slice(5, 7)}/${d.slice(0, 4)}`;

export function b5Evidence(id: string): Evidence {
  const events = B5_EVENTS[id];
  const list = (lang: 'en' | 'de') => events.map((e) => `${month(e.date)}: ${e[lang]}`).join('; ');
  return {
    value: b5Value(id),
    kind: 'documented',
    asOf: RECORD_DATE,
    why: events.length
      ? { en: `No admin key and no pause function. Documented interventions: ${list('en')}.`, de: `Kein Admin-Schlüssel und keine Pausenfunktion. Belegte Eingriffe: ${list('de')}.` }
      : { en: 'No admin key and no pause function. No deliberate intervention in balances or in the chain was found; only English sources were searched.', de: 'Kein Admin-Schlüssel und keine Pausenfunktion. Ein bewusster Eingriff in Guthaben oder Kette wurde nicht gefunden; gesucht wurde nur in englischen Quellen.' },
    sources: events.length ? events.flatMap((e) => [e.source, ...(e.more ?? [])]) : NONE_SOURCES[id],
  };
}

const num = (n: number, lang: 'en' | 'de') => n.toLocaleString(lang === 'de' ? 'de-DE' : 'en-US', { maximumFractionDigits: 1 });

export function b6Evidence(id: string): Evidence {
  const r = B6_RECORD[id];
  const p = b6Parts(id);
  const list = (lang: 'en' | 'de') => (r.interventions.length ? ` (${r.interventions.map((i) => i[lang]).join(', ')})` : '');
  return {
    value: p.value,
    kind: 'documented',
    asOf: RECORD_DATE,
    why: {
      en: `Interventions since launch: ${p.interventions}${list('en')}. Planned hard forks: ${r.hardForks} in ${num(p.years, 'en')} years, ${num(p.per5, 'en')} per five years. The value is the average of both on the same scale.${r.note ? ` ${r.note.en}` : ''}`,
      de: `Eingriffe seit dem Start: ${p.interventions}${list('de')}. Geplante Hard Forks: ${r.hardForks} in ${num(p.years, 'de')} Jahren, ${num(p.per5, 'de')} je fünf Jahre. Der Wert ist der Mittelwert aus beidem auf derselben Skala.${r.note ? ` ${r.note.de}` : ''}`,
    },
    sources: r.sources,
  };
}
