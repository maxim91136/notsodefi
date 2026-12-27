// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';

export const bitcoinEvidence: ProjectEvidence = {
  A1: {
    value: 3,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Fewest mining pools that together found more than half of all blocks of the last seven days. Measured every day. Miners can switch pools at any time.',
      de: 'Die kleinste Zahl von Mining-Pools, die zusammen mehr als die Hälfte aller Blöcke der letzten sieben Tage fanden. Täglich gemessen. Miner können den Pool jederzeit wechseln.',
    },
    sources: [
      { label: 'mempool.space, blocks per pool, 7 days', url: 'https://mempool.space/mining' },
    ],
  },
  A2: {
    value: 79,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Share of the five largest mining pools in the blocks of the last seven days. Measured every day.',
      de: 'Anteil der fünf größten Mining-Pools an den Blöcken der letzten sieben Tage. Täglich gemessen.',
    },
    sources: [
      { label: 'mempool.space, blocks per pool, 7 days', url: 'https://mempool.space/mining' },
    ],
  },
  A3: {
    value: 1,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Bitcoin Core runs on 21,615 of 23,301 reachable nodes (92.8%). Bitcoin Knots has 7.1%, but builds on the Core code; the independent client btcd runs on 22 nodes. Only code bases of their own with at least 10% count.',
      de: 'Bitcoin Core läuft auf 21.615 von 23.301 erreichbaren Nodes (92,8 %). Bitcoin Knots hat 7,1 %, baut aber auf dem Code von Core auf; der eigenständige Client btcd läuft auf 22 Nodes. Gezählt werden nur eigene Codebasen ab 10 %.',
    },
    sources: [
      { label: 'Coin Dance, node versions', url: 'https://coin.dance/nodes' },
    ],
  },
  A4: {
    value: 53,
    kind: 'measured',
    asOf: '2025-11',
    why: {
      en: 'Share of reachable nodes with an IP address that run at hosting companies, from repeated network crawls in 2025. Nodes behind Tor hide their location and are not in this share.',
      de: 'Anteil der erreichbaren Nodes mit IP-Adresse, die bei Hosting-Firmen laufen, aus wiederholten Messungen des Netzes im Jahr 2025. Nodes hinter Tor verbergen ihren Standort und fehlen in diesem Anteil.',
    },
    sources: [
      { label: 'arXiv 2511.15388, node crawls 2025', url: 'https://arxiv.org/abs/2511.15388' },
    ],
  },
  A5: {
    value: 23235,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Publicly reachable full nodes, measured every day. Nodes that do not accept incoming connections are not counted, so the real number is higher.',
      de: 'Öffentlich erreichbare Full Nodes, täglich gemessen. Nodes ohne eingehende Verbindungen fehlen, die wahre Zahl liegt also höher.',
    },
    sources: [
      { label: 'Bitnodes', url: 'https://bitnodes.io' },
    ],
  },
  B1: {
    value: 10,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'No company and no foundation owns the project. The founder left around 2010, development has gone on since with many sponsors.',
      de: 'Keine Firma und keine Stiftung ist Eigentümer. Der Gründer zog sich um 2010 zurück, seither geht die Entwicklung mit vielen Geldgebern weiter.',
    },
    sources: [
      { label: 'bitcoin.org, who owns Bitcoin?', url: 'https://bitcoin.org/en/faq' },
    ],
  },
  B2: {
    value: 4,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'Only a handful of people can merge code into Bitcoin Core, the program behind more than 90% of the nodes: six in January 2026, one of them stepped down in February. The circle is small.',
      de: 'Nur eine Handvoll Personen darf Code in Bitcoin Core übernehmen, dem Programm hinter mehr als 90 % der Nodes: sechs im Januar 2026, eine davon trat im Februar zurück. Der Kreis ist klein.',
    },
    sources: [
      { label: 'Bitcoin++ Insider, new maintainer', url: 'https://insider.btcpp.dev/p/bitcoin-core-adds-new-maintainer' },
      { label: 'DL News, maintainer steps down, Feb 2026', url: 'https://www.dlnews.com/articles/people-culture/gloria-zhao-steps-down-as-bitcoin-core-maintainer/' },
      { label: 'Bitcoin Core repository', url: 'https://github.com/bitcoin/bitcoin' },
    ],
  },
  B3: {
    value: 9,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'Nobody owns the brand, and there are many independent wallets and websites. There is no official app.',
      de: 'Niemandem gehört die Marke, es gibt viele unabhängige Wallets und Webseiten. Eine offizielle App gibt es nicht.',
    },
    sources: [
      { label: 'bitcoin.org, about', url: 'https://bitcoin.org/en/about-us' },
      { label: 'bitcoin.org, who owns Bitcoin?', url: 'https://bitcoin.org/en/faq' },
    ],
  },
  B4: noTreasury('2026-01-09'),
  B5: b5Evidence('bitcoin'),
  B6: b6Evidence('bitcoin'),
  C1: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'No coins were created or sold before the start. The early coins of the founder were mined under the same rules as everyone else\'s.',
      de: 'Vor dem Start wurden keine Coins erzeugt oder verkauft. Die frühen Coins des Gründers entstanden durch Mining nach denselben Regeln wie bei allen anderen.',
    },
    sources: [
      { label: 'Bitcoin whitepaper', url: 'https://bitcoin.org/bitcoin.pdf' },
    ],
  },
  C2: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'No team, investor or foundation was given a share. Large holdings exist, but they were mined or bought on the market.',
      de: 'Weder Team noch Geldgeber noch Stiftung bekamen einen Anteil. Große Bestände gibt es, sie wurden aber geschürft oder am Markt gekauft.',
    },
    sources: [
      { label: 'Bitcoin whitepaper', url: 'https://bitcoin.org/bitcoin.pdf' },
    ],
  },
  C3: noTokenVotes('2026-01-09'),
};
