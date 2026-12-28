// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';
import { b2Evidence } from './readings';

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
      en: 'The cited page counts a sample of blocks from the Atomic Wallet explorer. No newer count was found.',
      de: 'Die genannte Seite zählt eine Stichprobe von Blöcken aus dem Explorer von Atomic Wallet. Eine neuere Zählung wurde nicht gefunden.',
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
      en: 'The cited page counts a sample of blocks from the Atomic Wallet explorer. No newer count was found.',
      de: 'Die genannte Seite zählt eine Stichprobe von Blöcken aus dem Explorer von Atomic Wallet. Eine neuere Zählung wurde nicht gefunden.',
    },
    sources: [
      { label: 'ASIC Profit, DOGE blocks per pool', url: 'https://asicprofit.com/pools/DOGE' },
    ],
  },
  A3: {
    value: 1,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'Practically all nodes run Dogecoin Core. An independent client with a share worth mentioning is not known.',
      de: 'Praktisch alle Nodes laufen mit Dogecoin Core. Ein eigenständiger Client mit nennenswertem Anteil ist nicht bekannt.',
    },
    sources: [
      { label: 'Dogecoin Core, user agent name', url: 'https://github.com/dogecoin/dogecoin/blob/master/src/clientversion.cpp' },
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
    value: 7,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The foundation publishes a roadmap but cannot enforce it. It takes part in the developer fund (5 million DOGE, set up on 31 December 2022): three of five signatures are needed, and in 2022 two of the five were held by board members of the foundation. Whether this is still so today is not documented. Two levers in part.',
      de: 'Die Stiftung veröffentlicht einen Fahrplan, kann ihn aber nicht durchsetzen. An der Entwicklerkasse (5 Mio. DOGE, eingerichtet am 31. Dezember 2022) ist sie beteiligt: Drei von fünf Unterschriften sind nötig, zwei der fünf lagen 2022 bei Vorständen der Stiftung. Ob das heute noch so ist, ist nicht belegt. Zwei Hebel zum Teil.',
    },
    sources: [
      { label: 'Dogecoin Foundation, developer fund, Dec 2022', url: 'https://foundation.dogecoin.com/announcements/2022-12-31-corefund/' },
      { label: 'Dogecoin Foundation, roadmap', url: 'https://foundation.dogecoin.com/trailmap/' },
    ],
  },
  B2: b2Evidence('dogecoin', [{ label: 'Dogecoin Core repository', url: 'https://github.com/dogecoin/dogecoin' }]),
  B3: {
    value: 6,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The foundation registered the trademarks and runs the main site.',
      de: 'Die Stiftung hat die Marken eintragen lassen und betreibt die Hauptseite.',
    },
    sources: [
      { label: 'dogecoin.com, trademarks', url: 'https://dogecoin.com/trademarks' },
    ],
  },
  B4: noTreasury('2025-12-24'),
  B5: b5Evidence('dogecoin'),
  B6: b6Evidence('dogecoin'),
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
