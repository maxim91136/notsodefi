// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';

export const moneroEvidence: ProjectEvidence = {
  A1: {
    value: 2,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Two mining pools hold more than half of the attributed hashrate: SupportXMR 30.0%, Nanopool 19.8% (shares of the whole network; of the attributed part together 61%). 18.2% come from other or solo miners and are left out.',
      de: 'Zwei Mining-Pools halten mehr als die Hälfte der zugeordneten Rechenleistung: SupportXMR 30,0 %, Nanopool 19,8 % (Anteile am ganzen Netz; am zugeordneten Teil zusammen 61 %). 18,2 % kommen von anderen oder einzelnen Minern und bleiben außen vor.',
    },
    secondHand: {
      en: 'The pools report these figures themselves. Monero blocks do not show who found them.',
      de: 'Die Pools melden diese Zahlen selbst. An den Blöcken ist bei Monero nicht zu sehen, wer sie gefunden hat.',
    },
    sources: [
      { label: 'XMR List, mining pools', url: 'https://xmrlist.com/tools/mining-pools' },
    ],
  },
  A2: {
    value: 92,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Share of the five largest pools in the attributed hashrate. Measured against the whole network it is 76%. P2Pool, a pool without an operator, is one of the five.',
      de: 'Anteil der fünf größten Pools an der zugeordneten Rechenleistung. Gemessen am ganzen Netz sind es 76 %. P2Pool, ein Pool ohne Betreiber, ist einer der fünf.',
    },
    secondHand: {
      en: 'The pools report these figures themselves. Monero blocks do not show who found them.',
      de: 'Die Pools melden diese Zahlen selbst. An den Blöcken ist bei Monero nicht zu sehen, wer sie gefunden hat.',
    },
    sources: [
      { label: 'XMR List, mining pools', url: 'https://xmrlist.com/tools/mining-pools' },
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
    value: 10,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'No company and no foundation. Work is paid through public donations.',
      de: 'Keine Firma und keine Stiftung. Bezahlt wird die Arbeit aus öffentlichen Spenden.',
    },
    sources: [
      { label: 'Community Crowdfunding System', url: 'https://ccs.getmonero.org' },
    ],
  },
  B2: {
    value: 3,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'A core team manages the domains, website and code repositories and signs releases. It is a closed group that can only be joined by invitation. The community has discussed this openly.',
      de: 'Ein Kernteam verwaltet Domains, Webseite und Code-Repositorys und signiert Veröffentlichungen. Es ist eine geschlossene Gruppe, in die man nur auf Einladung kommt. Die Community hat das offen diskutiert.',
    },
    sources: [
      { label: 'getmonero.org, workgroups', url: 'https://web.getmonero.org/community/workgroups/' },
      { label: 'Core Team announcement, 2018', url: 'https://www.getmonero.org/2018/03/01/core-team-announcement.html' },
      { label: 'Monero meta, issue 921', url: 'https://github.com/monero-project/meta/issues/921' },
    ],
  },
  B3: {
    value: 9,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'The brand is treated as common property. Wallets come from many independent providers.',
      de: 'Die Marke gilt als Gemeingut. Wallets kommen von vielen unabhängigen Anbietern.',
    },
    sources: [
      { label: 'getmonero.org, downloads', url: 'https://web.getmonero.org/downloads' },
      { label: 'getmonero.org', url: 'https://www.getmonero.org' },
    ],
  },
  B4: noTreasury('2026-01-09'),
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
  C3: noTokenVotes('2026-01-09'),
};
