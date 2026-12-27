// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';
import { b2Evidence } from './readings';

export const litecoinEvidence: ProjectEvidence = {
  A1: {
    value: 2,
    kind: 'measured',
    asOf: '2026-12-23',
    why: {
      en: 'Fewest mining pools that together found more than half of the blocks of the last seven days. Read from the Litecoin blockchain every day. In December 2026 the two largest were F2Pool and AntPool.',
      de: 'Die kleinste Zahl von Mining-Pools, die zusammen mehr als die Hälfte der Blöcke der letzten sieben Tage fanden. Täglich aus der Litecoin-Blockchain ausgelesen. Im Dezember 2026 waren F2Pool und AntPool die beiden größten.',
    },
    sources: [
      { label: 'litecoinspace.org, blocks per pool, 7 days', url: 'https://litecoinspace.org/api/v1/mining/pools/1w' },
      { label: 'litecoinpool.org, cross-check', url: 'https://www.litecoinpool.org/pools' },
    ],
  },
  A2: {
    value: 89,
    kind: 'measured',
    asOf: '2026-12-23',
    why: {
      en: 'Share of the five largest mining pools in the blocks of the last seven days. Blocks without a known pool (about 4% in December 2026) count in the total. Measured every day.',
      de: 'Anteil der fünf größten Mining-Pools an den Blöcken der letzten sieben Tage. Blöcke ohne bekannten Pool (im Dezember 2026 rund 4 %) zählen in der Gesamtzahl mit. Täglich gemessen.',
    },
    sources: [
      { label: 'litecoinspace.org, blocks per pool, 7 days', url: 'https://litecoinspace.org/api/v1/mining/pools/1w' },
      { label: 'litecoinpool.org, cross-check', url: 'https://www.litecoinpool.org/pools' },
    ],
  },
  A3: {
    value: 1,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'Practically all nodes run Litecoin Core. An independent client with a share worth mentioning is not known.',
      de: 'Praktisch alle Nodes laufen mit Litecoin Core. Ein eigenständiger Client mit nennenswertem Anteil ist nicht bekannt.',
    },
    sources: [
      { label: 'Blockchair, litecoin nodes', url: 'https://blockchair.com/litecoin/nodes' },
      { label: 'Litecoin Core repository', url: 'https://github.com/litecoin-project/litecoin' },
    ],
  },
  A4: {
    value: 75,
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
    value: 843,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Reachable full nodes, measured every day.',
      de: 'Erreichbare Full Nodes, täglich gemessen.',
    },
    sources: [
      { label: 'Blockchair, litecoin nodes', url: 'https://blockchair.com/litecoin/nodes' },
    ],
  },
  B1: {
    value: 9,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The Litecoin Foundation lists Litecoin developers in its team and collects donations, but has no power over the protocol: one lever in part.',
      de: 'Die Litecoin Foundation führt Litecoin-Entwickler in ihrem Team und sammelt Spenden, hat aber keine Macht über das Protokoll: ein Hebel zum Teil.',
    },
    sources: [
      { label: 'Litecoin Foundation', url: 'https://litecoin.com/litecoin-foundation' },
      { label: 'Blockworks, Litecoin disclosures', url: 'https://app.blockworks.com/projects/litecoin/disclosures' },
    ],
  },
  B2: b2Evidence('litecoin', [{ label: 'Litecoin Core repository', url: 'https://github.com/litecoin-project/litecoin' }]),
  B3: {
    value: 6,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The trademark is registered to the Litecoin Foundation. The main site carries its name but does not say who runs it.',
      de: 'Die Marke ist auf die Litecoin Foundation eingetragen. Die Hauptseite trägt ihren Namen, nennt den Betreiber aber nicht ausdrücklich.',
    },
    sources: [
      { label: 'US trademark 6633205', url: 'https://trademarks.justia.com/905/76/litecoin-90576703.html' },
      { label: 'litecoin.com', url: 'https://litecoin.com' },
    ],
  },
  B4: noTreasury('2026-12-27', [
    { label: 'litecoin.com, what is Litecoin?', url: 'https://litecoin.com/what-is-litecoin' },
  ]),
  B5: b5Evidence('litecoin'),
  B6: b6Evidence('litecoin'),
  C1: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'No premine and no sale before the start in 2011.',
      de: 'Kein Premine und kein Verkauf vor dem Start im Jahr 2011.',
    },
    sources: [
      { label: 'Blockworks, Litecoin disclosures', url: 'https://app.blockworks.com/projects/litecoin/disclosures' },
    ],
  },
  C2: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'No share was set aside for a team, investors or the foundation.',
      de: 'Für Team, Geldgeber oder Stiftung wurde kein Anteil reserviert.',
    },
    sources: [
      { label: 'Blockworks, Litecoin disclosures', url: 'https://app.blockworks.com/projects/litecoin/disclosures' },
    ],
  },
  C3: noTokenVotes('2026-12-27', [
    { label: 'litecoin.com, what is Litecoin?', url: 'https://litecoin.com/what-is-litecoin' },
  ]),
};
