// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';

export const ethereumEvidence: ProjectEvidence = {
  A1: {
    value: 3,
    kind: 'measured',
    asOf: '2026-12-11',
    why: {
      en: 'Staking operators that together hold more than half of the attributed stake: Lido, Binance and ether.fi (54%). Shares of the whole stake: Lido 21.8%, Binance 6.3%, ether.fi 4.0%, Kraken 3.1%, Coinbase 3.1%, Figment 3.0%, Blockdaemon 2.1%, Kiln 1.9%, Everstake 1.8%, OKX 1.8%, Upbit 1.6%, P2P.org 1.0%. For 40.6% of the stake no operator is known; these shares are left out. Measured against the whole stake it takes eleven operators. Lido itself spreads its stake over many operators.',
      de: 'Staking-Anbieter, die zusammen mehr als die Hälfte des zugeordneten Stakes halten: Lido, Binance und ether.fi (54 %). Anteile am gesamten Stake: Lido 21,8 %, Binance 6,3 %, ether.fi 4,0 %, Kraken 3,1 %, Coinbase 3,1 %, Figment 3,0 %, Blockdaemon 2,1 %, Kiln 1,9 %, Everstake 1,8 %, OKX 1,8 %, Upbit 1,6 %, P2P.org 1,0 %. Bei 40,6 % des Stakes ist kein Anbieter bekannt, dieser Teil bleibt außen vor. Gemessen am gesamten Stake braucht es elf Anbieter. Lido selbst verteilt seinen Stake auf viele Betreiber.',
    },
    secondHand: {
      en: 'The assignment of stake to operators comes from the analyst hildobby on Dune. The share of Lido matches a direct reading of the blockchain (21.7%).',
      de: 'Die Zuordnung des Stakes zu Anbietern stammt vom Analysten hildobby auf Dune. Der Anteil von Lido deckt sich mit einer direkten Auslesung der Blockchain (21,7 %).',
    },
    sources: [
      { label: 'Dune, hildobby: ETH staking (data of Dec 11, 2026)', url: 'https://dune.com/hildobby/eth2-staking' },
    ],
  },
  A2: {
    value: 65,
    kind: 'measured',
    asOf: '2026-12-11',
    why: {
      en: 'Share of the five largest staking operators in the attributed stake (all shares at A1). Measured against the whole stake, including the unknown part, it is 38%. The one-decimal shares shown allow 64 to 65%; 65% is used, the ranges are the same with 64%.',
      de: 'Anteil der fünf größten Staking-Anbieter am zugeordneten Stake (alle Anteile bei A1). Gemessen am gesamten Stake samt unbekanntem Teil sind es 38 %. Die auf eine Stelle gerundeten Anteile erlauben 64 bis 65 %; gerechnet wird mit 65 %, mit 64 % sind die Spannen gleich.',
    },
    secondHand: {
      en: 'The assignment of stake to operators comes from the analyst hildobby on Dune. The share of Lido matches a direct reading of the blockchain (21.7%).',
      de: 'Die Zuordnung des Stakes zu Anbietern stammt vom Analysten hildobby auf Dune. Der Anteil von Lido deckt sich mit einer direkten Auslesung der Blockchain (21,7 %).',
    },
    sources: [
      { label: 'Dune, hildobby: ETH staking (data of Dec 11, 2026)', url: 'https://dune.com/hildobby/eth2-staking' },
    ],
  },
  A3: {
    value: 4,
    kind: 'measured',
    asOf: '2026-12-15',
    why: {
      en: 'Four independent execution clients reach 10%: Geth 58.2%, Nethermind 19.0%, Reth 11.9% of the blocks that name their client (about six in ten), and Besu exactly 10.0% (6.6% of the nodes). A client counts from 10% of the nodes or blocks. The best value on this list.',
      de: 'Vier unabhängige Ausführungs-Clients erreichen 10 %: Geth 58,2 %, Nethermind 19,0 %, Reth 11,9 % der Blöcke, die ihren Client nennen (rund sechs von zehn), und Besu genau 10,0 % (6,6 % der Nodes). Ein Client zählt ab 10 % der Nodes oder Blöcke. Der beste Wert auf dieser Liste.',
    },
    sources: [
      { label: 'stake.fish, client diversity Dec 8–15, 2026', url: 'https://blog.stake.fish/ethereum-client-diversity-2026/' },
      { label: 'Ethernodes, clients by node', url: 'https://ethernodes.org' },
    ],
  },
  A4: {
    value: 64,
    kind: 'measured',
    asOf: '2026-07',
    why: {
      en: 'Share of nodes that run at hosting companies, from a study of the University of Cambridge. A second measurement from the last two years finds 79%; it goes into the range.',
      de: 'Anteil der Nodes bei Hosting-Firmen, aus einer Studie der Universität Cambridge. Eine zweite Messung aus den letzten zwei Jahren findet 79 %; sie geht in die Spanne ein.',
    },
    sources: [
      { label: 'Cambridge Centre for Alternative Finance, July 2026', url: 'https://www.jbs.cam.ac.uk/faculty-research/centres/alternative-finance/publications/ethereum-after-the-merge-a-change-in-power/' },
      { label: 'arXiv 2511.15388, table 2 (second measurement)', url: 'https://arxiv.org/html/2511.15388' },
    ],
  },
  A5: {
    value: 8522,
    kind: 'measured',
    asOf: '2026-07',
    why: {
      en: 'Full nodes found by the Cambridge study. Ethernodes counts about as many (8,204).',
      de: 'Full Nodes, die die Studie aus Cambridge gefunden hat. Ethernodes zählt ähnlich viele (8.204).',
    },
    sources: [
      { label: 'Cambridge Centre for Alternative Finance, July 2026', url: 'https://www.jbs.cam.ac.uk/faculty-research/centres/alternative-finance/publications/ethereum-after-the-merge-a-change-in-power/' },
      { label: 'Ethernodes, clients by node', url: 'https://ethernodes.org' },
    ],
  },
  B1: {
    value: 3,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'Three levers with the Ethereum Foundation: the team behind Geth, the most used client, is part of it; it coordinates the upgrades that every client then ships; and it holds the treasury from the launch. By its own account it is neither owner nor ruler and cannot force protocol changes.',
      de: 'Drei Hebel bei der Ethereum Foundation: Das Team hinter Geth, dem meistgenutzten Programm, gehört zu ihr, sie koordiniert die Upgrades, die dann jeder Client ausliefert, und sie hält die Kasse aus der Startzeit. Nach eigener Aussage ist sie weder Eigentümer noch Herrscher und kann Protokolländerungen nicht erzwingen.',
    },
    sources: [
      { label: 'Ethereum Foundation, report 2024 (Geth, treasury)', url: 'https://ethereum.foundation/report-2024.pdf' },
      { label: 'Ethereum Foundation, mandate', url: 'https://ethereum.org/foundation/mandate/' },
      { label: 'Ethereum Foundation, protocol update, May 2026', url: 'https://blog.ethereum.org/2026/05/11/protocol-update-may-26' },
    ],
  },
  B2: {
    value: 6.37,
    kind: 'measured',
    basis: 'measured',
    asOf: '2026-12-27',
    why: {
      en: 'All 1,022 merges into the main branch of go-ethereum in the period read, by 11 accounts; counted by shares 4.48 people. By heads 8, by shares 4.74; the value is the average.',
      de: 'Alle 1.022 Übernahmen in den Hauptzweig von go-ethereum im Zeitraum gelesen, von 11 Konten; nach Anteilen 4,48 Personen. Nach Köpfen 8, nach Anteilen 4,74; der Wert ist das Mittel.',
    },
    sources: [{ label: 'go-ethereum, pull requests', url: 'https://github.com/ethereum/go-ethereum/pulls?q=is%3Apr+is%3Amerged' }],
  },
  B3: {
    value: 6,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The foundation holds trademark filings for “Ethereum” in the USA and runs ethereum.org.',
      de: 'Die Stiftung hält in den USA Markenanmeldungen für „Ethereum“ und betreibt ethereum.org.',
    },
    sources: [
      { label: 'US trademark filings of the foundation', url: 'https://trademarks.justia.com/owners/stiftung-ethereum-foundation-ethereum-3479392' },
      { label: 'ethereum.org, about', url: 'https://ethereum.org/content/about/index.md' },
    ],
  },
  B4: noTreasury('2026-12-27', [
    { label: 'ethereum.org, governance', url: 'https://ethereum.org/en/governance/' },
  ]),
  B5: b5Evidence('ethereum'),
  B6: b6Evidence('ethereum'),
  C1: {
    value: 16.7,
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: '12.0 of about 72 million ETH at the start went to the foundation and early contributors. The rest was sold in a public sale in 2014.',
      de: '12,0 von rund 72 Millionen ETH zum Start gingen an die Stiftung und frühe Mitwirkende. Der Rest wurde 2014 öffentlich verkauft.',
    },
    sources: [
      { label: 'Galaxy Research, supply since genesis', url: 'https://www.galaxy.com/insights/research/breakdown-of-ethereum-supply-distribution-since-genesis' },
    ],
  },
  C2: {
    value: 10,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'The coins once given to the foundation and early contributors equal about 10% of today\'s supply. Many were sold since; the foundation itself holds well under 1%. How much insiders bought in the public sale is not known.',
      de: 'Die einst an Stiftung und frühe Mitwirkende vergebenen Coins entsprechen rund 10 % der heutigen Menge. Viele wurden seither verkauft, die Stiftung selbst hält deutlich unter 1 %. Wie viel Insider beim öffentlichen Verkauf kauften, ist nicht bekannt.',
    },
    sources: [
      { label: 'Galaxy Research, supply since genesis', url: 'https://www.galaxy.com/insights/research/breakdown-of-ethereum-supply-distribution-since-genesis' },
    ],
  },
  C3: noTokenVotes('2026-12-27', [
    { label: 'ethereum.org, governance', url: 'https://ethereum.org/en/governance/' },
  ], { en: 'validators', de: 'Validatoren' }),
};
