// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTreasury, noTokenVotes, type ProjectEvidence } from './types';

export const ethereumEvidence: ProjectEvidence = {
  A1: {
    value: 3,
    kind: 'measured',
    asOf: '2026-11-06',
    why: {
      en: 'Staking operators that together hold more than half of the attributed stake: Lido 21.8%, Binance 7.4%, ether.fi 4.0%. For 39.1% of the stake no operator is known; these shares are left out. Lido itself spreads its stake over many operators.',
      de: 'Staking-Anbieter, die zusammen mehr als die Hälfte des zugeordneten Stakes halten: Lido 21,8 %, Binance 7,4 %, ether.fi 4,0 %. Bei 39,1 % des Stakes ist kein Anbieter bekannt, dieser Teil bleibt außen vor. Lido selbst verteilt seinen Stake auf viele Betreiber.',
    },
    secondHand: {
      en: 'The assignment of stake to operators comes from the analyst hildobby on Dune. The share of Lido matches a direct reading of the blockchain (21.7%).',
      de: 'Die Zuordnung des Stakes zu Anbietern stammt vom Analysten hildobby auf Dune. Der Anteil von Lido deckt sich mit einer direkten Auslesung der Blockchain (21,7 %).',
    },
    sources: [
      { label: 'Who stakes Ethereum? (Dune data, read Nov 6, 2026)', url: 'https://katemgrey.substack.com/p/who-stakes-ethereum' },
    ],
  },
  A2: {
    value: 66,
    kind: 'measured',
    asOf: '2026-11-06',
    why: {
      en: 'Share of the five largest staking operators in the attributed stake. Measured against the whole stake, including the unknown part, it is 40%.',
      de: 'Anteil der fünf größten Staking-Anbieter am zugeordneten Stake. Gemessen am gesamten Stake samt unbekanntem Teil sind es 40 %.',
    },
    secondHand: {
      en: 'The assignment of stake to operators comes from the analyst hildobby on Dune. The share of Lido matches a direct reading of the blockchain (21.7%).',
      de: 'Die Zuordnung des Stakes zu Anbietern stammt vom Analysten hildobby auf Dune. Der Anteil von Lido deckt sich mit einer direkten Auslesung der Blockchain (21,7 %).',
    },
    sources: [
      { label: 'Who stakes Ethereum? (Dune data, read Nov 6, 2026)', url: 'https://katemgrey.substack.com/p/who-stakes-ethereum' },
    ],
  },
  A3: {
    value: 3,
    kind: 'measured',
    asOf: '2026-12-15',
    why: {
      en: 'Three independent execution clients clearly above 10%: Geth 58.2%, Nethermind 19.0%, Reth 11.9% of the blocks that name their client (about six in ten). Besu is at the limit with 10.0% and has only 6.6% of the nodes, so it is left out. The best value on this list.',
      de: 'Drei unabhängige Ausführungs-Clients liegen klar über 10 %: Geth 58,2 %, Nethermind 19,0 %, Reth 11,9 % der Blöcke, die ihren Client nennen (rund sechs von zehn). Besu liegt mit 10,0 % an der Grenze und stellt nur 6,6 % der Nodes, zählt also nicht mit. Der beste Wert auf dieser Liste.',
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
      en: 'Share of nodes that run at hosting companies, from a study of the University of Cambridge.',
      de: 'Anteil der Nodes bei Hosting-Firmen, aus einer Studie der Universität Cambridge.',
    },
    sources: [
      { label: 'Cambridge Centre for Alternative Finance, July 2026', url: 'https://www.jbs.cam.ac.uk/faculty-research/centres/alternative-finance/publications/ethereum-after-the-merge-a-change-in-power/' },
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
    value: 4,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'The Ethereum Foundation funds research and coordinates upgrades. By its own account it is neither owner nor ruler and cannot force protocol changes; in June 2026 it cut about 20% of its staff.',
      de: 'Die Ethereum Foundation finanziert Forschung und stimmt Upgrades ab. Nach eigener Aussage ist sie weder Eigentümer noch Herrscher und kann Protokolländerungen nicht erzwingen; im Juni 2026 baute sie rund 20 % ihrer Stellen ab.',
    },
    sources: [
      { label: 'Ethereum Foundation, mandate', url: 'https://ethereum.org/foundation/mandate/' },
      { label: 'Ethereum Foundation, new structure', url: 'https://blog.ethereum.org/2026/06/23/ef-structure' },
    ],
  },
  B2: {
    value: 5,
    kind: 'assessed',
    asOf: '2025-12-24',
    why: {
      en: 'Several teams from different organizations maintain their own clients. Geth, the largest one, is maintained by a small team close to the foundation.',
      de: 'Mehrere Teams aus verschiedenen Organisationen pflegen eigene Clients. Geth, der größte, wird von einem kleinen Team im Umfeld der Stiftung gepflegt.',
    },
    sources: [
      { label: 'go-ethereum repository', url: 'https://github.com/ethereum/go-ethereum' },
    ],
  },
  B3: {
    value: 6,
    kind: 'assessed',
    asOf: '2025-12-24',
    why: {
      en: 'The foundation runs ethereum.org. Next to it there are many independent wallets, explorers and interfaces.',
      de: 'Die Stiftung betreibt ethereum.org. Daneben gibt es viele unabhängige Wallets, Explorer und Oberflächen.',
    },
    sources: [
      { label: 'ethereum.org', url: 'https://ethereum.org' },
    ],
  },
  B4: noTreasury('2025-12-24'),
  B5: {
    value: 10,
    kind: 'assessed',
    asOf: '2025-12-24',
    why: {
      en: 'No admin key and no pause function. Validators that together hold a third of the stake could delay finality; how concentrated they are is measured in A1 and A2.',
      de: 'Kein Admin-Schlüssel und keine Pausenfunktion. Validatoren mit zusammen einem Drittel des Stakes könnten die Endgültigkeit von Blöcken verzögern; wie konzentriert sie sind, messen A1 und A2.',
    },
    sources: [
      { label: 'ethereum.org, proof of stake', url: 'https://ethereum.org/developers/docs/consensus-mechanisms/pos/' },
    ],
  },
  B6: {
    value: 5,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'Several major changes: the DAO fork (2016), two cuts of the block reward (2017 and 2019), a new fee model (2021) and the switch to proof of stake (2022).',
      de: 'Mehrere große Änderungen: der DAO-Fork (2016), zwei Senkungen der Blockbelohnung (2017 und 2019), ein neues Gebührenmodell (2021) und der Wechsel zu Proof of Stake (2022).',
    },
    sources: [
      { label: 'ethereum.org, history of upgrades', url: 'https://ethereum.org/ethereum-forks/' },
    ],
  },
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
  C3: noTokenVotes('2025-12-24'),
};
