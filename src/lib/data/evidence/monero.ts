// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';
import { b2Evidence } from './readings';

export const moneroEvidence: ProjectEvidence = {
  A1: {
    value: 2,
    kind: 'measured',
    asOf: '2026-12-27',
    why: {
      en: 'Two mining pools hold more than half of the attributed hashrate. Shares of the whole network: SupportXMR 26.3%, Nanopool 21.6%, HashVault 9.2%, C3Pool 6.6%, MoneroOcean 4.0%, HeroMiners 0.5%; P2Pool, a pool without an operator, 8.1%; other and solo miners 23.9%. Pools with an operator hold 68.0% together; of that part SupportXMR and Nanopool have 70%. Measured against the whole network it takes three pools (57%).',
      de: 'Zwei Mining-Pools halten mehr als die Hälfte der zugeordneten Rechenleistung. Anteile am ganzen Netz: SupportXMR 26,3 %, Nanopool 21,6 %, HashVault 9,2 %, C3Pool 6,6 %, MoneroOcean 4,0 %, HeroMiners 0,5 %; P2Pool, ein Pool ohne Betreiber, 8,1 %; andere und einzelne Miner 23,9 %. Pools mit Betreiber halten zusammen 68,0 %; an diesem Teil haben SupportXMR und Nanopool 70 %. Gemessen am ganzen Netz braucht es drei Pools (57 %).',
    },
    secondHand: {
      en: 'The pools report these figures themselves. Monero blocks do not show who found them.',
      de: 'Die Pools melden diese Zahlen selbst. An den Blöcken ist bei Monero nicht zu sehen, wer sie gefunden hat.',
    },
    sources: [
      { label: 'XMR List, mining pools (read Dec 27, 2026)', url: 'https://xmrlist.com/tools/mining-pools' },
      { label: 'P2Pool, no pool admin', url: 'https://github.com/SChernykh/p2pool' },
    ],
  },
  A2: {
    value: 99,
    kind: 'measured',
    asOf: '2026-12-27',
    why: {
      en: 'Share of the five largest pools in the attributed hashrate (67.5 of 68.0 percentage points; all shares at A1). Measured against the whole network it is 68%. P2Pool has no operator, so it is not a party and counts as unattributed.',
      de: 'Anteil der fünf größten Pools an der zugeordneten Rechenleistung (67,5 von 68,0 Prozentpunkten; alle Anteile bei A1). Gemessen am ganzen Netz sind es 68 %. P2Pool hat keinen Betreiber, ist deshalb kein Beteiligter und gilt als nicht zugeordnet.',
    },
    secondHand: {
      en: 'The pools report these figures themselves. Monero blocks do not show who found them.',
      de: 'Die Pools melden diese Zahlen selbst. An den Blöcken ist bei Monero nicht zu sehen, wer sie gefunden hat.',
    },
    sources: [
      { label: 'XMR List, mining pools (read Dec 27, 2026)', url: 'https://xmrlist.com/tools/mining-pools' },
      { label: 'P2Pool, no pool admin', url: 'https://github.com/SChernykh/p2pool' },
    ],
  },
  A3: {
    value: 1,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'All nodes run monerod. A second, independent client (Cuprate) is still being developed.',
      de: 'Alle Nodes laufen mit monerod. Ein zweiter, eigenständiger Client (Cuprate) ist noch in Entwicklung.',
    },
    sources: [
      { label: 'Cuprate repository', url: 'https://github.com/Cuprate/cuprate' },
    ],
  },
  A4: {
    value: 54,
    kind: 'measured',
    asOf: '2026-02-24',
    why: {
      en: 'Of the 3,034 reachable nodes that count, 54% run at hosting companies. The measurement itself marks another 13,420 of the 16,454 reachable nodes as spy nodes, all at one provider; marked nodes count neither here nor in A5.',
      de: 'Von den 3.034 erreichbaren Nodes, die zählen, laufen 54 % bei Hosting-Firmen. Die Messung selbst weist weitere 13.420 der 16.454 erreichbaren Nodes als Spionageknoten aus, alle bei einem Anbieter; gekennzeichnete Nodes zählen weder hier noch in A5.',
    },
    sources: [
      { label: 'ProbeLab, Monero network crawl, Feb 24, 2026', url: 'https://probelab.io/blog/peering-into-privacy-a-deep-dive-into-the-monero-network-topology/' },
    ],
  },
  A5: {
    value: 3034,
    kind: 'measured',
    asOf: '2026-02-24',
    why: {
      en: 'Reachable nodes (16,454) without the 13,420 that the measurement itself marks as spy nodes. Such nodes do not make a network more independent.',
      de: 'Erreichbare Nodes (16.454) ohne die 13.420, die die Messung selbst als Spionageknoten ausweist. Solche Nodes machen ein Netz nicht unabhängiger.',
    },
    sources: [
      { label: 'ProbeLab, Monero network crawl, Feb 24, 2026', url: 'https://probelab.io/blog/peering-into-privacy-a-deep-dive-into-the-monero-network-topology/' },
    ],
  },
  B1: {
    value: 7,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'A closed group, joined by invitation only, stewards the infrastructure and the general fund: one lever. It is unpaid and leads no roadmap; work is paid through public donations.',
      de: 'Eine geschlossene Gruppe, der man nur auf Einladung beitritt, verwaltet die Infrastruktur und die allgemeine Kasse: ein Hebel. Bezahlt wird sie nicht, und einen Fahrplan führt sie nicht; Arbeit wird aus öffentlichen Spenden bezahlt.',
    },
    sources: [
      { label: 'getmonero.org, team', url: 'https://web.getmonero.org/community/team/' },
      { label: 'getmonero.org, general fund, 2019', url: 'https://getmonero.org/2019/12/03/core-team-general-fund.html' },
      { label: 'Community Crowdfunding System', url: 'https://ccs.getmonero.org' },
    ],
  },
  B2: b2Evidence('monero', [{ label: 'Monero repository', url: 'https://github.com/monero-project/monero' }]),
  B3: {
    value: 8,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The same closed group manages the domains and the main site. No registered trademark claimed for the network was found.',
      de: 'Domains und Hauptseite verwaltet dieselbe geschlossene Gruppe. Eine eingetragene Marke, die jemand für das Netz beansprucht, wurde nicht gefunden.',
    },
    sources: [
      { label: 'getmonero.org, team', url: 'https://web.getmonero.org/community/team/' },
    ],
  },
  B4: noTreasury('2026-12-27', [
    { label: 'getmonero.org, FAQ', url: 'https://web.getmonero.org/get-started/faq/' },
  ]),
  B5: b5Evidence('monero'),
  B6: b6Evidence('monero'),
  C1: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'No premine and no sale before the start in 2014.',
      de: 'Kein Premine und kein Verkauf vor dem Start im Jahr 2014.',
    },
    sources: [
      { label: 'getmonero.org, about', url: 'https://web.getmonero.org/resources/about/' },
      { label: 'getmonero.org', url: 'https://www.getmonero.org' },
    ],
  },
  C2: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'No share was set aside. Holdings cannot be seen on the blockchain, so concentration today cannot be measured.',
      de: 'Es wurde kein Anteil reserviert. Bestände sind auf der Blockchain nicht sichtbar, die heutige Konzentration lässt sich deshalb nicht messen.',
    },
    sources: [
      { label: 'getmonero.org, about', url: 'https://web.getmonero.org/resources/about/' },
      { label: 'getmonero.org', url: 'https://www.getmonero.org' },
    ],
  },
  C3: noTokenVotes('2026-12-27', [
    { label: 'getmonero.org, FAQ', url: 'https://web.getmonero.org/get-started/faq/' },
  ]),
};
