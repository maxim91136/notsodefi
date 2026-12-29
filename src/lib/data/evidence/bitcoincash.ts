// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';
import { b2Evidence } from './readings';

export const bitcoincashEvidence: ProjectEvidence = {
  A1: {
    value: 3,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Three mining pools found more than half of the attributed blocks of the last seven days.',
      de: 'Drei Mining-Pools fanden mehr als die Hälfte der zugeordneten Blöcke der letzten sieben Tage.',
    },
    secondHand: {
      en: 'The cited page counts blocks from the blockchain.com explorer.',
      de: 'Die genannte Seite zählt Blöcke aus dem Explorer von blockchain.com.',
    },
    sources: [
      { label: 'ASIC Profit, BCH blocks per pool', url: 'https://asicprofit.com/pools/BCH' },
    ],
  },
  A2: {
    value: 83,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Share of the five largest pools in the attributed blocks. 28.9% of the 1,020 blocks have no known pool; with them in the total it is 59%.',
      de: 'Anteil der fünf größten Pools an den zugeordneten Blöcken. 28,9 % der 1.020 Blöcke haben keinen bekannten Pool; zählt man sie mit, sind es 59 %.',
    },
    secondHand: {
      en: 'The cited page counts blocks from the blockchain.com explorer.',
      de: 'Die genannte Seite zählt Blöcke aus dem Explorer von blockchain.com.',
    },
    sources: [
      { label: 'ASIC Profit, BCH blocks per pool', url: 'https://asicprofit.com/pools/BCH' },
    ],
  },
  A3: {
    value: 1,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'BCHN runs on 97.7% of 519 nodes. The independent client Knuth has 1.2%. Only clients with at least 10% count.',
      de: 'BCHN läuft auf 97,7 % von 519 Nodes. Der eigenständige Client Knuth hat 1,2 %. Gezählt werden nur Clients ab 10 %.',
    },
    sources: [
      { label: 'nodemap.cash', url: 'https://nodemap.cash' },
    ],
  },
  A4: {
    value: 75,
    kind: 'measured',
    asOf: '2025-11',
    why: {
      en: 'Share of reachable nodes that run at hosting companies, from network crawls in 2025. The study measures Bitcoin Cash together with its offshoots.',
      de: 'Anteil der erreichbaren Nodes bei Hosting-Firmen, aus Messungen des Netzes im Jahr 2025. Die Studie misst Bitcoin Cash zusammen mit seinen Abspaltungen.',
    },
    sources: [
      { label: 'arXiv 2511.15388, node crawls 2025', url: 'https://arxiv.org/abs/2511.15388' },
    ],
  },
  A5: {
    value: 592,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Reachable full nodes, measured every day.',
      de: 'Erreichbare Full Nodes, täglich gemessen.',
    },
    sources: [
      { label: 'Blockchair, bitcoin-cash nodes', url: 'https://blockchair.com/bitcoin-cash/nodes' },
    ],
  },
  B1: {
    value: 7,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The most used client has its own fund (three of five signatures) that pays its developers: two levers in part. No organisation leads the decision process.',
      de: 'Das meistgenutzte Programm hat eine eigene Kasse (drei von fünf Unterschriften), die seine Entwickler bezahlt: zwei Hebel zum Teil. Den Entscheidungsweg führt keine Organisation.',
    },
    sources: [
      { label: 'Bitcoin Cash Node, fund announcement, June 2026', url: 'https://bitcoincashnode.org/en/newsroom/BCHN_multisig_and_ft_announcement' },
    ],
  },
  B2: b2Evidence('bitcoincash', [{ label: 'Bitcoin Cash Node repository', url: 'https://gitlab.com/bitcoin-cash-node/bitcoin-cash-node' }]),
  B3: {
    value: 8,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'No registered trademark claimed for the network was found. Who runs the main site is not stated there, which costs one point.',
      de: 'Eine eingetragene Marke, die jemand für das Netz beansprucht, wurde nicht gefunden. Wer die Hauptseite betreibt, steht dort nicht; das kostet einen Punkt.',
    },
    sources: [
      { label: 'bitcoincash.org', url: 'https://bitcoincash.org' },
    ],
  },
  B4: noTreasury('2026-12-27', [
    { label: 'Bitcoin Cash, process for rule changes', url: 'https://bitcoincashresearch.org/t/chip-2021-02-cash-improvement-process/1992' },
  ]),
  B5: b5Evidence('bitcoincash'),
  B6: b6Evidence('bitcoincash'),
  C1: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'Took over Bitcoin\'s ledger: whoever held Bitcoin in August 2017 got the same amount. No extra coins for a team. In the second reading the coins the Bitcoin founder probably mined at the start count as a head start (see C2).',
      de: 'Übernahm den Bestand von Bitcoin: Wer im August 2017 Bitcoin hielt, bekam gleich viel. Keine zusätzlichen Coins für ein Team. In der zweiten Lesart zählen die Coins, die der Gründer von Bitcoin am Anfang vermutlich selbst schürfte, als Vorsprung (siehe C2).',
    },
    sources: [
      { label: 'Fortune, the 2017 split', url: 'https://fortune.com/2017/07/30/bitcoin-cash-fork/' },
      { label: 'bitcoincash.org', url: 'https://bitcoincash.org' },
    ],
  },
  C2: {
    value: null,
    bounds: [4.967, 3, 0],
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The balances were inherited from Bitcoin, including the coins its founder mined. How much that founder mined is only estimated: about one million coins (4.967% of today\'s supply) in the older estimate, 600,000 to 700,000 (about 3%) in the newer one; hard evidence is missing (0%). All three readings go into the range alike.',
      de: 'Die Bestände wurden von Bitcoin geerbt, auch die Coins, die dessen Gründer schürfte. Wie viel dieser selbst schürfte, ist nur geschätzt: rund eine Million Coins (4,967 % der heutigen Menge) nach der älteren, 600.000 bis 700.000 (rund 3 %) nach der neueren Schätzung; ein harter Beleg fehlt (0 %). Alle drei Lesarten gehen gleichberechtigt in die Spanne ein.',
    },
    secondHand: {
      en: 'The estimates come from a report on the research, not from the blockchain itself.',
      de: 'Die Schätzungen stammen aus einem Bericht über die Untersuchung, nicht aus der Blockchain selbst.',
    },
    sources: [
      { label: 'Coin Metrics, supply on 27 December 2026: 20,130,848 BTC (one million is 4.967%)', url: 'https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=btc&metrics=SplyCur&frequency=1d&start_time=2026-12-27&end_time=2026-12-27' },
      { label: 'Bitcoin Magazine on the BitMEX Research estimate', url: 'https://bitcoinmagazine.com/business/new-research-claims-satoshi-mined-far-fewer-bitcoins-previously-thought' },
      { label: 'Fortune, the 2017 split', url: 'https://fortune.com/2017/07/30/bitcoin-cash-fork/' },
    ],
  },
  C3: noTokenVotes('2026-12-27', [
    { label: 'Bitcoin Cash, process for rule changes', url: 'https://bitcoincashresearch.org/t/chip-2021-02-cash-improvement-process/1992' },
  ]),
};
