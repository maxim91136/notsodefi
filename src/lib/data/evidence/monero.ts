// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';
import { b2Evidence } from './readings';

export const moneroEvidence: ProjectEvidence = {
  A1: {
    value: 2,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Two mining pools hold more than half of the attributed hashrate: SupportXMR 30.0%, Nanopool 19.8% (shares of the whole network; of the attributed part together about 75%). Other or solo miners (18.2%) and P2Pool, a pool without an operator, count as unattributed, about a third of the network together. Measured against the whole network it takes three pools.',
      de: 'Zwei Mining-Pools halten mehr als die Hälfte der zugeordneten Rechenleistung: SupportXMR 30,0 %, Nanopool 19,8 % (Anteile am ganzen Netz; am zugeordneten Teil zusammen rund 75 %). Andere und einzelne Miner (18,2 %) und P2Pool, ein Pool ohne Betreiber, gelten als nicht zugeordnet, zusammen rund ein Drittel des Netzes. Gemessen am ganzen Netz braucht es drei Pools.',
    },
    secondHand: {
      en: 'The pools report these figures themselves. Monero blocks do not show who found them.',
      de: 'Die Pools melden diese Zahlen selbst. An den Blöcken ist bei Monero nicht zu sehen, wer sie gefunden hat.',
    },
    sources: [
      { label: 'XMR List, mining pools', url: 'https://xmrlist.com/tools/mining-pools' },
      { label: 'P2Pool, no pool admin', url: 'https://github.com/SChernykh/p2pool' },
    ],
  },
  A2: {
    value: 97,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Share of the five largest pools in the attributed hashrate. Measured against the whole network it is 64%. P2Pool has no operator, so it is not a party and counts as unattributed.',
      de: 'Anteil der fünf größten Pools an der zugeordneten Rechenleistung. Gemessen am ganzen Netz sind es 64 %. P2Pool hat keinen Betreiber, ist deshalb kein Beteiligter und gilt als nicht zugeordnet.',
    },
    secondHand: {
      en: 'The pools report these figures themselves. Monero blocks do not show who found them.',
      de: 'Die Pools melden diese Zahlen selbst. An den Blöcken ist bei Monero nicht zu sehen, wer sie gefunden hat.',
    },
    sources: [
      { label: 'XMR List, mining pools', url: 'https://xmrlist.com/tools/mining-pools' },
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
    value: 53,
    kind: 'measured',
    asOf: '2026-02-24',
    why: {
      en: 'Of the 2,972 reachable nodes outside the largest provider, 53% run at hosting companies. Another 13,482 nodes (82% of all) sit with one single provider; so many in one place count as one party and are left out here and in A5.',
      de: 'Von den 2.972 erreichbaren Nodes außerhalb des größten Anbieters laufen 53 % bei Hosting-Firmen. Weitere 13.482 Nodes (82 % aller) stehen bei einem einzigen Anbieter; so viele an einem Ort gelten als ein Beteiligter und bleiben hier und in A5 außen vor.',
    },
    sources: [
      { label: 'ProbeLab, Monero network crawl, Feb 24, 2026', url: 'https://probelab.io/blog/peering-into-privacy-a-deep-dive-into-the-monero-network-topology/' },
    ],
  },
  A5: {
    value: 2972,
    kind: 'measured',
    asOf: '2026-02-24',
    why: {
      en: 'Reachable nodes without the 13,482 at one single hosting company. So many nodes in one place are not independent of each other and would distort the count.',
      de: 'Erreichbare Nodes ohne die 13.482 bei einer einzigen Hosting-Firma. So viele Nodes an einem Ort sind nicht unabhängig voneinander und würden die Zahl verzerren.',
    },
    sources: [
      { label: 'ProbeLab, Monero network crawl, Feb 24, 2026', url: 'https://probelab.io/blog/peering-into-privacy-a-deep-dive-into-the-monero-network-topology/' },
    ],
  },
  B1: {
    value: 8,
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
