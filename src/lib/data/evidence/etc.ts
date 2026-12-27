// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';

export const etcEvidence: ProjectEvidence = {
  A1: {
    value: 2,
    kind: 'measured',
    asOf: '2026-12-12',
    why: {
      en: 'Two mining pools found more than half of the blocks of one week: F2Pool 45.0%, 2Miners 38.4%.',
      de: 'Zwei Mining-Pools fanden mehr als die Hälfte der Blöcke einer Woche: F2Pool 45,0 %, 2Miners 38,4 %.',
    },
    secondHand: {
      en: 'The cited page counts blocks from the explorer of ETC Desktop. A second list names the same two pools first, in reverse order.',
      de: 'Die genannte Seite zählt Blöcke aus dem Explorer von ETC Desktop. Eine zweite Liste nennt dieselben zwei Pools zuerst, in umgekehrter Reihenfolge.',
    },
    sources: [
      { label: 'ASIC Profit, ETC blocks per pool', url: 'https://asicprofit.com/pools/ETC' },
      { label: 'MiningBoard, ETC pools (second list)', url: 'https://miningboard.com/en/pool-stats/ethereum-classic' },
    ],
  },
  A2: {
    value: 99,
    kind: 'measured',
    asOf: '2026-12-12',
    why: {
      en: 'Share of the five largest pools in 44,780 blocks. Only 0.4% of the blocks have no known pool.',
      de: 'Anteil der fünf größten Pools an 44.780 Blöcken. Nur 0,4 % der Blöcke haben keinen bekannten Pool.',
    },
    secondHand: {
      en: 'The cited page counts blocks from the explorer of ETC Desktop. A second list names the same two pools first, in reverse order.',
      de: 'Die genannte Seite zählt Blöcke aus dem Explorer von ETC Desktop. Eine zweite Liste nennt dieselben zwei Pools zuerst, in umgekehrter Reihenfolge.',
    },
    sources: [
      { label: 'ASIC Profit, ETC blocks per pool', url: 'https://asicprofit.com/pools/ETC' },
      { label: 'MiningBoard, ETC pools (second list)', url: 'https://miningboard.com/en/pool-stats/ethereum-classic' },
    ],
  },
  A3: {
    value: 1,
    kind: 'measured',
    asOf: '2026-09-16',
    why: {
      en: 'More than 90% of the reachable nodes run on the code base of core-geth.',
      de: 'Mehr als 90 % der erreichbaren Nodes laufen auf der Codebasis von core-geth.',
    },
    sources: [
      { label: 'Classix, core-geth release, Sept 2026', url: 'https://classix.dev/260916-rogue-core-geth-release' },
    ],
  },
  A4: {
    value: null,
    kind: 'unknown',
    asOf: '2026-12-22',
    why: {
      en: 'No reliable measurement found. A gap is better than an estimate, so the criterion does not count until there is one.',
      de: 'Keine verlässliche Messung gefunden. Lieber eine Lücke als eine Schätzung: Das Kriterium zählt erst, wenn es eine gibt.',
    },
    sources: [],
  },
  A5: {
    value: 250,
    kind: 'dated',
    asOf: '2025-12-28',
    why: {
      en: 'Rough figure from the last review. A dated count was not found.',
      de: 'Ungefährer Wert aus der letzten Prüfung. Eine Zählung mit Datum wurde nicht gefunden.',
    },
    sources: [
      { label: 'etcnodes.org', url: 'https://etcnodes.org' },
    ],
  },
  B1: {
    value: 7,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'Several small organizations support the network, none of them is in charge.',
      de: 'Mehrere kleine Organisationen unterstützen das Netz, keine davon führt.',
    },
    sources: [
      { label: 'ethereumclassic.org', url: 'https://ethereumclassic.org' },
    ],
  },
  B2: {
    value: 4,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'Almost everybody runs one program, Core-Geth, kept by a few core developers. It moved to a new repository in December 2026, and since September 2026 there has been an open dispute about which release line to run.',
      de: 'Fast alle benutzen ein Programm, Core-Geth, gepflegt von wenigen Kernentwicklern. Es zog im Dezember 2026 in ein neues Repository um, und seit September 2026 wird offen gestritten, welche Versionsreihe man nutzen soll.',
    },
    sources: [
      { label: 'ethereumclassic.com, clients', url: 'https://ethereumclassic.com/build/clients' },
      { label: 'Core-Geth, ETC Cooperative transition', url: 'https://docs.coregeth.com/etc-cooperative-transition/' },
      { label: 'Classix, report on the September 2026 release', url: 'https://classix.dev/260916-rogue-core-geth-release' },
    ],
  },
  B3: {
    value: 8,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'No single owner of the brand is known, websites and wallets are independent.',
      de: 'Ein einzelner Eigentümer der Marke ist nicht bekannt, Webseiten und Wallets sind unabhängig.',
    },
    sources: [
      { label: 'ethereumclassic.org', url: 'https://ethereumclassic.org' },
    ],
  },
  B4: {
    value: null,
    kind: 'na',
    asOf: '2026-12-22',
    why: {
      en: 'The protocol has no treasury today. An upgrade with a treasury (Olympia) is planned but not active. Until model 0.2 a value was entered here by mistake.',
      de: 'Das Protokoll hat heute keine Kasse. Ein Upgrade mit Kasse (Olympia) ist geplant, aber nicht aktiv. Bis Modell 0.2 stand hier irrtümlich ein Wert.',
    },
    sources: [
      { label: 'Olympia upgrade', url: 'https://olympiatreasury.org/upgrade' },
    ],
  },
  B5: b5Evidence('etc'),
  B6: b6Evidence('etc'),
  C1: {
    value: 16.7,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Same start as Ethereum: 12.0 of about 72 million coins went to the foundation and early contributors, the rest was sold publicly in 2014.',
      de: 'Gleicher Start wie Ethereum: 12,0 von rund 72 Millionen Coins gingen an die Stiftung und frühe Mitwirkende, der Rest wurde 2014 öffentlich verkauft.',
    },
    sources: [
      { label: 'Galaxy Research, supply since genesis', url: 'https://www.galaxy.com/insights/research/breakdown-of-ethereum-supply-distribution-since-genesis' },
    ],
  },
  C2: {
    value: 7.5,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'The coins once given to the foundation and early contributors equal about 7.5% of today\'s supply of 159 million, counted as for Ethereum. How much insiders bought in the public sale is not known.',
      de: 'Die einst an Stiftung und frühe Mitwirkende vergebenen Coins entsprechen rund 7,5 % der heutigen Menge von 159 Millionen, gerechnet wie bei Ethereum. Wie viel Insider beim öffentlichen Verkauf kauften, ist nicht bekannt.',
    },
    sources: [
      { label: 'Galaxy Research, supply since genesis', url: 'https://www.galaxy.com/insights/research/breakdown-of-ethereum-supply-distribution-since-genesis' },
      { label: 'CoinGecko, supply of ETC', url: 'https://coingecko.com/coins/ethereum-classic' },
    ],
  },
  C3: noTokenVotes('2025-12-28'),
};
