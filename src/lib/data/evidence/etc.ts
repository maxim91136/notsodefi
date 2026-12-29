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
    value: 120,
    kind: 'measured',
    asOf: '2026-12-29',
    why: {
      en: 'Nodes that can be reached from outside, on 29 December 2026. Nodes that were only seen do not count.',
      de: 'Von außen erreichbare Nodes am 29. Dezember 2026. Nur gesehene Nodes zählen nicht.',
    },
    sources: [
      { label: 'etcnodes.com', url: 'https://etcnodes.com' },
    ],
  },
  B1: {
    value: 7,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The ETC Cooperative paid developers, owned the repository of the most used program and published a roadmap. In July 2026 its closure was a topic of the developer call, and on 6 December 2026 it wound down. Both levers, payment and roadmap, still count in part.',
      de: 'Die ETC Cooperative bezahlte Entwickler, besaß das Repository des meistbenutzten Programms und veröffentlichte einen Fahrplan. Im Juli 2026 war ihr Ende Thema der Entwicklerrunde, am 6. Dezember 2026 stellte sie die Arbeit ein. Beide Hebel, Bezahlung und Fahrplan, zählen noch zum Teil.',
    },
    sources: [
      { label: 'Core-Geth, ETC Cooperative transition', url: 'https://docs.coregeth.com/etc-cooperative-transition/' },
      { label: 'Ethereum Classic developer call, 24 July 2026', url: 'https://cc.ethereumclassic.org/calls/57' },
    ],
  },
  B2: {
    value: 2,
    kind: 'measured',
    basis: 'measured',
    asOf: '2026-12-27',
    why: {
      en: 'Only the most used line of the software counts: all 16 merges read there came from one account.',
      de: 'Es zählt nur die meistgenutzte Linie der Software: Alle 16 dort gelesenen Übernahmen kamen von einem Konto.',
    },
    sources: [{ label: 'etclabscore/core-geth', url: 'https://github.com/etclabscore/core-geth' }],
  },
  B3: {
    value: 8,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'No registered trademark claimed for the network was found. Who runs the main site is not documented here, which costs one point.',
      de: 'Eine eingetragene Marke, die jemand für das Netz beansprucht, wurde nicht gefunden. Wer die Hauptseite betreibt, ist hier nicht belegt; das kostet einen Punkt.',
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
    value: 16.5,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Same start as Ethereum: 11.9 of about 72 million coins went to the foundation and early contributors, the rest was sold publicly in 2014.',
      de: 'Gleicher Start wie Ethereum: 11,9 von rund 72 Millionen Coins gingen an die Stiftung und frühe Mitwirkende, der Rest wurde 2014 öffentlich verkauft.',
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
  C3: noTokenVotes('2026-12-27', [
    { label: 'ECIP-1000, process for rule changes', url: 'https://ecips.ethereumclassic.org/ECIPs/ecip-1000' },
  ]),
};
