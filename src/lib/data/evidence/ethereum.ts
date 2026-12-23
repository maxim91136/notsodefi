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
    sources: [
      { label: 'Who stakes Ethereum? (Dune data, read Nov 6, 2026)', url: 'https://katemgrey.substack.com/p/who-stakes-ethereum' },
    ],
  },
  A3: {
    value: 4,
    kind: 'measured',
    asOf: '2026-12-15',
    why: {
      en: 'Four independent execution clients with at least 10% of the blocks: Geth 58.2%, Nethermind 19.0%, Reth 11.9%, Besu 10.0%. The best value on this list.',
      de: 'Vier unabhängige Ausführungs-Clients mit mindestens 10 % der Blöcke: Geth 58,2 %, Nethermind 19,0 %, Reth 11,9 %, Besu 10,0 %. Der beste Wert auf dieser Liste.',
    },
    sources: [
      { label: 'stake.fish, client diversity Dec 8–15, 2026', url: 'https://blog.stake.fish/ethereum-client-diversity-2026/' },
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
      en: 'Full nodes found by the Cambridge study.',
      de: 'Full Nodes, die die Studie aus Cambridge gefunden hat.',
    },
    sources: [
      { label: 'Cambridge Centre for Alternative Finance, July 2026', url: 'https://www.jbs.cam.ac.uk/faculty-research/centres/alternative-finance/publications/ethereum-after-the-merge-a-change-in-power/' },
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
    kind: 'measured',
    asOf: '2026-12-22',
    why: {
      en: 'Upper limit: the coins once given to the foundation and early contributors equal about 10% of today\'s supply. How many they still hold is not known.',
      de: 'Obergrenze: Die einst an Stiftung und frühe Mitwirkende vergebenen Coins entsprechen rund 10 % der heutigen Menge. Wie viele davon sie noch halten, ist nicht bekannt.',
    },
    sources: [
      { label: 'Galaxy Research, supply since genesis', url: 'https://www.galaxy.com/insights/research/breakdown-of-ethereum-supply-distribution-since-genesis' },
    ],
  },
  C3: noTokenVotes('2025-12-24'),
};
