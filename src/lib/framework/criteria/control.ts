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
      'Is there a dominant company/foundation controlling roadmap, marketing, and hiring? Can the project survive without them?',
    category: 'control',
    mappings: [
      { min: 9, max: 10, score: [9, 10], label: 'No corporate owner (Bitcoin-style)' },
      { min: 6, max: 9, score: [6, 8], label: 'Multiple orgs, none dominant' },
      { min: 2, max: 6, score: [2, 5], label: 'One entity controls de facto' },
      { min: 0, max: 2, score: [0, 2], label: 'Run like a company with a boss' },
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
      'Distribution of merge rights in core repositories (clients, specs). More distributed is better.',
    category: 'control',
    mappings: [
      { min: 8, max: 10, score: [8, 10], label: 'Many maintainers from different orgs' },
      { min: 5, max: 8, score: [5, 7], label: 'Mix of company + community' },
      { min: 0, max: 5, score: [1, 4], label: 'Almost only one company team' },
    ],
    sources: ['https://oakresearch.io/en/reports/sectors/layer-1-report-year-2024'],
  },
  {
    id: 'B3',
    name: 'Brand & Frontend Control',
    description:
      'Who owns brand, domains, main frontends, official wallets/apps? Decentralized ownership is better.',
    category: 'control',
    mappings: [
      { min: 8, max: 10, score: [8, 10], label: 'Brand in DAO/community + multiple frontends' },
      { min: 3, max: 8, score: [3, 7], label: 'Foundation holds brand & main frontend' },
      { min: 0, max: 3, score: [1, 3], label: 'Single corporate frontend, no alternatives' },
    ],
    sources: [
      'https://cryptonews.net/news/defi/32174155/',
    ],
  },
  {
    id: 'B4',
    name: 'Treasury & Upgrade Keys',
    description:
      'Composition of treasury/upgrade multisigs and admin keys. More independent signers is better.',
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
      'How often did the rules force everyone to move? Half: interventions since launch (consensus or proof of work changed, money schedule changed or burn introduced, split in dispute). Half: planned rule changes that bind all operators, by hard fork or by vote, per five years. 0 changes = 10, 1 = 8, 2 = 6, 3 = 5, 4 = 3, falling to 1 at 10. A value below one change per five years counts as 0. Frozen or moved balances count in B5 only. The launch of a network is not a rule change, even if it started as a split from another chain.',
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
