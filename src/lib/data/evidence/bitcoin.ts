// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';
import { b2Evidence } from './readings';

export const bitcoinEvidence: ProjectEvidence = {
  A1: {
    value: 3,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Fewest mining pools that together found more than half of all blocks of the last seven days. Measured every day. Miners can switch pools at any time. Several pools use the block templates of another pool; read as one party, the number drops by one. No current share is documented, so this reading only goes into the range.',
      de: 'Die kleinste Zahl von Mining-Pools, die zusammen mehr als die Hälfte aller Blöcke der letzten sieben Tage fanden. Täglich gemessen. Miner können den Pool jederzeit wechseln. Mehrere Pools verwenden die Blockvorlagen eines anderen Pools; als ein Beteiligter gelesen, sinkt die Zahl um eins. Ein aktueller Anteil ist nicht belegt, deshalb geht diese Lesart nur in die Spanne ein.',
    },
    sources: [
      { label: 'mempool.space, blocks per pool, 7 days', url: 'https://mempool.space/mining' },
      { label: 'b10c, mining centralization, April 2025', url: 'https://b10c.me/blog/015-bitcoin-mining-centralization/' },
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
    value: 8,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'One organisation funds two of the five people who can merge code today: one lever in part. None leads a roadmap for the network or holds a treasury.',
      de: 'Eine Organisation bezahlt zwei der fünf Personen, die heute Code übernehmen können: ein Hebel zum Teil. Keine führt einen Fahrplan für das Netz oder hält eine Kasse.',
    },
    sources: [
      { label: 'Brink, programs', url: 'https://brink.dev/programs' },
      { label: 'bitcoin.org, FAQ', url: 'https://bitcoin.org/en/faq' },
    ],
  },
  B2: b2Evidence('bitcoin', [{ label: 'Bitcoin Core repository', url: 'https://github.com/bitcoin/bitcoin' }]),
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
  B4: noTreasury('2026-12-27', [
    { label: 'bitcoin.org, FAQ', url: 'https://bitcoin.org/en/faq' },
  ]),
  B5: b5Evidence('bitcoin'),
  B6: b6Evidence('bitcoin'),
  C1: {
    value: 0,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'No coins were created or sold before the start. In the second reading the coins the founder probably mined at the start count as a head start (see C2).',
      de: 'Vor dem Start wurden keine Coins erzeugt oder verkauft. In der zweiten Lesart zählen die Coins, die der Gründer am Anfang vermutlich selbst schürfte, als Vorsprung (siehe C2).',
    },
    sources: [
      { label: 'Bitcoin whitepaper', url: 'https://bitcoin.org/bitcoin.pdf' },
      { label: 'Bitcoin Magazine on the BitMEX Research estimate', url: 'https://bitcoinmagazine.com/business/new-research-claims-satoshi-mined-far-fewer-bitcoins-previously-thought' },
    ],
  },
  C2: {
    value: null,
    bounds: [4.967, 3, 0],
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'No share was set aside for a team, investors or a foundation. How much the founder mined is only estimated: about one million coins (4.967% of today\'s supply) in the older estimate, 600,000 to 700,000 (about 3%) in the newer one; hard evidence is missing (0%). All three readings go into the range alike.',
      de: 'Für Team, Geldgeber oder Stiftung wurde kein Anteil reserviert. Wie viel der Gründer selbst schürfte, ist nur geschätzt: rund eine Million Coins (4,967 % der heutigen Menge) nach der älteren, 600.000 bis 700.000 (rund 3 %) nach der neueren Schätzung; ein harter Beleg fehlt (0 %). Alle drei Lesarten gehen gleichberechtigt in die Spanne ein.',
    },
    secondHand: {
      en: 'The estimates come from a report on the research, not from the blockchain itself.',
      de: 'Die Schätzungen stammen aus einem Bericht über die Untersuchung, nicht aus der Blockchain selbst.',
    },
    sources: [
      { label: 'Coin Metrics, supply on 27 December 2026: 20,130,848 BTC (one million is 4.967%)', url: 'https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=btc&metrics=SplyCur&frequency=1d&start_time=2026-12-27&end_time=2026-12-27' },
      { label: 'Bitcoin Magazine on the BitMEX Research estimate', url: 'https://bitcoinmagazine.com/business/new-research-claims-satoshi-mined-far-fewer-bitcoins-previously-thought' },
    ],
  },
  C3: noTokenVotes('2026-12-27', [
    { label: 'bitcoin.org, FAQ', url: 'https://bitcoin.org/en/faq' },
  ]),
};
