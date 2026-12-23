// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, powNoHalt, type ProjectEvidence } from './types';

export const dogecoinEvidence: ProjectEvidence = {
  A1: {
    value: 2,
    kind: 'measured',
    asOf: '2026-11-05',
    why: {
      en: 'Two mining pools found more than half of the attributed blocks of one week: F2Pool and ViaBTC. Dogecoin is mined together with Litecoin, so the same pools dominate.',
      de: 'Zwei Mining-Pools fanden mehr als die Hälfte der zugeordneten Blöcke einer Woche: F2Pool und ViaBTC. Dogecoin wird zusammen mit Litecoin geschürft, deshalb dominieren dieselben Pools.',
    },
    secondHand: {
      en: 'The site counts a sample of blocks from the Atomic Wallet explorer. No newer count was found.',
      de: 'Die Seite zählt eine Stichprobe von Blöcken aus dem Explorer von Atomic Wallet. Eine neuere Zählung wurde nicht gefunden.',
    },
    sources: [
      { label: 'ASIC Profit, DOGE blocks per pool', url: 'https://asicprofit.com/pools/DOGE' },
    ],
  },
  A2: {
    value: 96,
    kind: 'measured',
    asOf: '2026-11-05',
    why: {
      en: 'Share of the five largest pools in the attributed blocks. 13.6% of the 5,037 blocks have no known pool; with them in the total it is 83%.',
      de: 'Anteil der fünf größten Pools an den zugeordneten Blöcken. 13,6 % der 5.037 Blöcke haben keinen bekannten Pool; zählt man sie mit, sind es 83 %.',
    },
    secondHand: {
      en: 'The site counts a sample of blocks from the Atomic Wallet explorer. No newer count was found.',
      de: 'Die Seite zählt eine Stichprobe von Blöcken aus dem Explorer von Atomic Wallet. Eine neuere Zählung wurde nicht gefunden.',
    },
    sources: [
      { label: 'ASIC Profit, DOGE blocks per pool', url: 'https://asicprofit.com/pools/DOGE' },
    ],
  },
  A3: {
    value: 1,
    kind: 'assessed',
    asOf: '2025-12-24',
    why: {
      en: 'Practically all nodes run Dogecoin Core. An independent client with a share worth mentioning is not known.',
      de: 'Praktisch alle Nodes laufen mit Dogecoin Core. Ein eigenständiger Client mit nennenswertem Anteil ist nicht bekannt.',
    },
    sources: [
      { label: 'Blockchair, dogecoin nodes', url: 'https://blockchair.com/dogecoin/nodes' },
      { label: 'Dogecoin Core repository', url: 'https://github.com/dogecoin/dogecoin' },
    ],
  },
  A4: {
    value: 61,
    kind: 'measured',
    asOf: '2025-11',
    why: {
      en: 'Share of reachable nodes that run at hosting companies, from network crawls in 2025.',
      de: 'Anteil der erreichbaren Nodes bei Hosting-Firmen, aus Messungen des Netzes im Jahr 2025.',
    },
    sources: [
      { label: 'arXiv 2511.15388, node crawls 2025', url: 'https://arxiv.org/abs/2511.15388' },
    ],
  },
  A5: {
    value: 423,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Reachable full nodes, measured every day.',
      de: 'Erreichbare Full Nodes, täglich gemessen.',
    },
    sources: [
      { label: 'Blockchair, dogecoin nodes', url: 'https://blockchair.com/dogecoin/nodes' },
    ],
  },
  B1: {
    value: 9,
    kind: 'assessed',
    asOf: '2025-12-24',
    why: {
      en: 'The founders left early and no company owns the network. The Dogecoin Foundation supports it but does not run it.',
      de: 'Die Gründer gingen früh, keine Firma ist Eigentümer des Netzes. Die Dogecoin Foundation unterstützt es, betreibt es aber nicht.',
    },
    sources: [
      { label: 'dogecoin.com', url: 'https://dogecoin.com' },
    ],
  },
  B2: {
    value: 4,
    kind: 'assessed',
    asOf: '2025-12-24',
    why: {
      en: 'A small group maintains the one program that almost everybody uses.',
      de: 'Eine kleine Gruppe pflegt das eine Programm, das fast alle benutzen.',
    },
    sources: [
      { label: 'Dogecoin Core repository', url: 'https://github.com/dogecoin/dogecoin' },
    ],
  },
  B3: {
    value: 7,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'The Dogecoin Foundation owns the trademark; an exclusive licence for a company ended in October 2026. Wallets and services are independent. Until model 0.2 this said the brand belongs to nobody, which was wrong.',
      de: 'Die Dogecoin Foundation besitzt die Marke; eine exklusive Lizenz für eine Firma endete im Oktober 2026. Wallets und Dienste sind unabhängig. Bis Modell 0.2 stand hier, die Marke gehöre niemandem. Das war falsch.',
    },
    sources: [
      { label: 'Cryptoticker, Dogecoin trademark, Oct 2026', url: 'https://cryptoticker.io/en/dogecoin-trademark-license-house-of-doge-ended-25-october-2026/' },
    ],
  },
  B4: noTreasury('2025-12-24'),
  B5: powNoHalt('2025-12-24'),
  B6: {
    value: 2,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'One major change: a hard fork in 2014 (block 371,337) made mining together with Litecoin possible. Before, this was missing here.',
      de: 'Eine große Änderung: Ein Hard Fork im Jahr 2014 (Block 371.337) machte das gemeinsame Mining mit Litecoin möglich. Das fehlte hier bisher.',
    },
    sources: [
      { label: 'CoinDesk, merged mining begins', url: 'https://www.coindesk.com/dogecoin-celebrates-litecoin-merge-mining' },
    ],
  },
  C1: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'No premine and no sale before the start in December 2013.',
      de: 'Kein Premine und kein Verkauf vor dem Start im Dezember 2013.',
    },
    sources: [
      { label: 'Trezor, what is Dogecoin', url: 'https://trezor.io/learn/supported-assets/other-cryptocurrencies/what-is-dogecoin' },
    ],
  },
  C2: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'No share was set aside for a team, investors or the foundation. Some addresses hold a lot; who owns them is not known.',
      de: 'Für Team, Geldgeber oder Stiftung wurde kein Anteil reserviert. Einige Adressen halten viel, wem sie gehören, ist nicht bekannt.',
    },
    sources: [
      { label: 'Trezor, what is Dogecoin', url: 'https://trezor.io/learn/supported-assets/other-cryptocurrencies/what-is-dogecoin' },
    ],
  },
  C3: noTokenVotes('2025-12-24'),
};
