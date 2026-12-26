// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, powNoHalt, type ProjectEvidence } from './types';

export const litecoinEvidence: ProjectEvidence = {
  A1: {
    value: 2,
    kind: 'measured',
    asOf: '2026-12-23',
    why: {
      en: 'Fewest mining pools that together found more than half of the blocks of the last seven days. Read from the Litecoin blockchain every day. In December 2026 the two largest were F2Pool and AntPool.',
      de: 'So wenige Mining-Pools fanden zusammen mehr als die Hälfte der Blöcke der letzten sieben Tage. Täglich aus der Litecoin-Blockchain ausgelesen. Im Dezember 2026 waren F2Pool und AntPool die beiden größten.',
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
    asOf: '2025-12-24',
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
    asOf: '2025-12-24',
    why: {
      en: 'No company owns the network. The Litecoin Foundation supports it but has no power over the protocol.',
      de: 'Keine Firma ist Eigentümer des Netzes. Die Litecoin Foundation unterstützt es, hat aber keine Macht über das Protokoll.',
    },
    sources: [
      { label: 'Blockworks, Litecoin disclosures', url: 'https://app.blockworks.com/projects/litecoin/disclosures' },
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
      { label: 'Litecoin Core repository', url: 'https://github.com/litecoin-project/litecoin' },
    ],
  },
  B3: {
    value: 7,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'The Litecoin Foundation holds the trademark. Wallets and services come from many independent providers.',
      de: 'Die Litecoin Foundation hält die Marke. Wallets und Dienste kommen von vielen unabhängigen Anbietern.',
    },
    sources: [
      { label: 'Blockworks, Litecoin disclosures', url: 'https://app.blockworks.com/projects/litecoin/disclosures' },
    ],
  },
  B4: noTreasury('2025-12-24'),
  B5: {
    ...powNoHalt('2026-12-26'),
    why: {
      en: 'Proof of work without admin keys or a pause function; no single party can stop the network. In March 2026, after a flaw in MWEB had been used to create about 85,000 LTC, developers and mining pools froze the attacker’s coins. One output remains frozen for good. The effect of this on the score is under review.',
      de: 'Proof of Work ohne Admin-Schlüssel und ohne Pausenfunktion; niemand kann das Netz allein anhalten. Im März 2026, nachdem durch einen Fehler in MWEB rund 85.000 LTC erzeugt worden waren, sperrten Entwickler und Mining-Pools die Coins des Angreifers. Ein Ausgang bleibt dauerhaft gesperrt. Wie sich das auf die Note auswirkt, wird geprüft.',
    },
    sources: [
      { label: 'litecoin.com, MWEB incident report', url: 'https://litecoin.com/news/litecoin-mweb-security-incident-postmortem' },
    ],
  },
  B6: {
    value: 1,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'No change to supply or mining. The largest extension so far, optional confidential transactions (MWEB), came in May 2022 as a soft fork.',
      de: 'Keine Änderung an Geldmenge oder Mining. Die bisher größte Erweiterung, freiwillige vertrauliche Zahlungen (MWEB), kam im Mai 2022 als Soft Fork.',
    },
    sources: [
      { label: 'litecoin.com, MWEB activated', url: 'https://litecoin.com/news/mweb-has-officially-activated' },
    ],
  },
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
  C3: noTokenVotes('2025-12-24'),
};
