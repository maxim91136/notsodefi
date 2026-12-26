// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';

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
      en: 'The site counts blocks from the blockchain.com explorer.',
      de: 'Die Seite zählt Blöcke aus dem Explorer von blockchain.com.',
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
      en: 'The site counts blocks from the blockchain.com explorer.',
      de: 'Die Seite zählt Blöcke aus dem Explorer von blockchain.com.',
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
    asOf: '2026-12-26',
    why: {
      en: 'Several independent teams, none in charge; funding comes mainly from voluntary donations. Assessment: a smaller base than Bitcoin’s.',
      de: 'Mehrere unabhängige Teams, keines führt; das Geld kommt vor allem aus freiwilligen Spenden. Einschätzung: eine kleinere Basis als bei Bitcoin.',
    },
    sources: [
      { label: 'Blockworks, Bitcoin Cash', url: 'https://blockworks.com/token-transparency/filing/bitcoin-cash' },
      { label: 'Bitcoin Cash FAQ (community)', url: 'https://bchfaq.com/what-is-the-difference-between-bitcoin-and-bitcoin-cash-part-2/' },
      { label: 'bitcoincash.org', url: 'https://bitcoincash.org' },
    ],
  },
  B2: {
    value: 4,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'A small group maintains the program that about two thirds of public nodes run.',
      de: 'Eine kleine Gruppe pflegt das Programm, das rund zwei Drittel der öffentlichen Nodes nutzen.',
    },
    sources: [
      { label: 'coin.dance, BCH nodes', url: 'https://cash.coin.dance/nodes' },
      { label: 'BCHN repository', url: 'https://gitlab.com/bitcoin-cash-node/bitcoin-cash-node' },
    ],
  },
  B3: {
    value: 7,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'The project website calls Bitcoin Cash a network without a single owner. No owner of the name is known; it has been disputed since the 2017 split.',
      de: 'Die Projektseite nennt Bitcoin Cash ein Netz ohne einzelnen Eigentümer. Ein Eigentümer des Namens ist nicht bekannt; umstritten war er schon beim Split 2017.',
    },
    sources: [
      { label: 'Bitcoin Magazine on the name, 2017', url: 'https://bitcoinmagazine.com/culture/bitcoin-cash-or-bcash-whats-name' },
      { label: 'bitcoincash.org', url: 'https://bitcoincash.org' },
    ],
  },
  B4: noTreasury('2025-12-24'),
  B5: b5Evidence('bitcoincash'),
  B6: b6Evidence('bitcoincash'),
  C1: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'Took over Bitcoin\'s ledger: whoever held Bitcoin in August 2017 got the same amount. No extra coins for a team.',
      de: 'Übernahm den Bestand von Bitcoin: Wer im August 2017 Bitcoin hielt, bekam gleich viel. Keine zusätzlichen Coins für ein Team.',
    },
    sources: [
      { label: 'Fortune, the 2017 split', url: 'https://fortune.com/2017/07/30/bitcoin-cash-fork/' },
      { label: 'bitcoincash.org', url: 'https://bitcoincash.org' },
    ],
  },
  C2: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'No share was set aside for a team, investors or a foundation.',
      de: 'Für Team, Geldgeber oder Stiftung wurde kein Anteil reserviert.',
    },
    sources: [
      { label: 'Fortune, the 2017 split', url: 'https://fortune.com/2017/07/30/bitcoin-cash-fork/' },
      { label: 'bitcoincash.org', url: 'https://bitcoincash.org' },
    ],
  },
  C3: noTokenVotes('2025-12-24'),
};
