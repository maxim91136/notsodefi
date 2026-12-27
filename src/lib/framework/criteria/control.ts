// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Control Score Criteria (B1-B6)
 *
 * Measures power and control structures around the protocol.
 */

import type { Criterion } from '../types';

export const controlCriteria: Criterion[] = [
  {
    id: 'B1',
    name: 'Corporate/Foundation Capture',
    description:
      'How many levers does one organisation or closed group hold? (1) It pays the people who merge code into the most used program. (2) It leads the roadmap or the decision process. (3) It holds the treasury of the project. Start at 10, minus 2 for each lever, minus 1 if it is held only in part (at least a third, or the roadmap without the decision process) or only partly documented. Below 4 only if one organisation can demonstrably change or enforce the rules alone.',
    category: 'control',
    mappings: [
      { min: 9, max: 10, score: [9, 10], label: 'No lever, or one only in part' },
      { min: 6, max: 9, score: [6, 8], label: 'One or two levers in one hand' },
      { min: 2, max: 6, score: [2, 5], label: 'Nearly all or all three levers in one hand' },
      { min: 0, max: 2, score: [0, 2], label: 'One organisation can change the rules alone' },
    ],
    sources: [
      'https://fintechmagazine.com/articles/top-10-layer-1-blockchain-networks',
      'https://oakresearch.io/en/reports/sectors/layer-1-report-year-2024',
    ],
  },
  {
    id: 'B2',
    name: 'Repo/Protocol Ownership',
    description:
      'How many people took code into the main branch of the most used program within the last twelve months? Counted twice: by heads (1 person = 2, 3 = 4, 7 = 6, 10 or more = 8, straight lines in between) and by the effective number, which is smaller if one person takes most of it. The value is the average of both. Who pays them counts in B1, further programs count in A3.',
    category: 'control',
    mappings: [
      { min: 8, max: 10, score: [8, 10], label: '10 or more people' },
      { min: 5, max: 8, score: [5, 7], label: 'About 5 to 9 people' },
      { min: 0, max: 5, score: [1, 4], label: 'Fewer than about 5 people' },
    ],
    sources: ['https://oakresearch.io/en/reports/sectors/layer-1-report-year-2024'],
  },
  {
    id: 'B3',
    name: 'Brand & Frontend Control',
    description:
      'Who owns the name and the main website? Start at 9, minus 2 if an organisation has registered the trademark and claims it for the network, minus 1 if one organisation, closed group or unknown operator runs the main website. Below 6 only if the name and all essential ways of access belong to one organisation.',
    category: 'control',
    mappings: [
      { min: 8, max: 10, score: [8, 10], label: 'Name not registered to one organisation' },
      { min: 3, max: 8, score: [3, 7], label: 'One organisation holds the trademark or more' },
      { min: 0, max: 3, score: [1, 3], label: 'Name and all access belong to one organisation' },
    ],
    sources: [
      'https://cryptonews.net/news/defi/32174155/',
    ],
  },
  {
    id: 'B4',
    name: 'Treasury & Upgrade Keys',
    description:
      'Who holds the keys to a treasury or to upgrades with power over the protocol? Not counted if a source shows that there are no such keys. More independent signers is better.',
    category: 'control',
    mappings: [
      { min: 10, max: Infinity, score: [8, 10], label: '≥ 10 independent signers' },
      { min: 5, max: 10, score: [4, 7], label: '5-9 signers, partly team/VC' },
      { min: 0, max: 5, score: [1, 3], label: '2-4 core dev/founder signers' },
    ],
    sources: [
      'https://bbx.com/article/506587',
      'https://oakresearch.io/en/reports/sectors/layer-1-report-year-2024',
    ],
  },
  {
    id: 'B5',
    name: 'Interventions in Balances and Chain',
    description:
      'Have people deliberately frozen or moved balances, reversed valid payments, deliberately stopped the running chain, or discarded or restarted a chain? A restart that keeps all balances is not counted as a stop. Attacks from outside do not count. 0 if one single party can halt or freeze.',
    category: 'control',
    mappings: [
      { min: 10, max: 11, score: 10, label: 'No documented intervention' },
      { min: 6, max: 10, score: [6, 10], label: 'Small circle with only bug or attacker coins, or a broad hard fork on valid balances' },
      { min: 1, max: 6, score: [1, 6], label: 'Small circle reverses valid payments or stops the whole chain' },
      { min: 0, max: 1, score: [0, 1], label: 'Single party can halt or freeze' },
    ],
    sources: [
      'https://arxiv.org/html/2407.10302v1',
    ],
  },
  {
    id: 'B6',
    name: 'Forced Upgrades',
    description:
      'How often did the rules force everyone to move? Half: interventions since launch (consensus or proof of work changed, money schedule changed or burn introduced, split in dispute). Half: planned rule changes that bind all operators, by hard fork or by vote, per five years. 0 changes = 10, 1 = 8, 2 = 6, 3 = 5, 4 = 3, falling to 1 at 10. A value below one change per five years counts as 0. Frozen or moved balances count in B5 only. The launch of a network is not a rule change, even if it started as a split from another chain. A split in dispute counts for the side that changed its rules. Soft forks count for no network.',
    category: 'control',
    mappings: [
      { min: 8, max: 10, score: [8, 10], label: 'Hardly ever forced to switch' },
      { min: 6, max: 8, score: [6, 8], label: 'Rarely' },
      { min: 3, max: 6, score: [3, 6], label: 'Several times' },
      { min: 0, max: 3, score: [0, 3], label: 'Again and again' },
    ],
    sources: [
      'https://ethereum.org/en/history/',
      'https://en.bitcoin.it/wiki/Consensus_versions',
    ],
  },
];
