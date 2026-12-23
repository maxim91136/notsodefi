// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Ethereum (ETH) - Decentralization Assessment
 *
 * Smart contract platform, launched 2015.
 * Transitioned to Proof-of-Stake in 2022 (The Merge).
 */

import type { Project } from '@/lib/framework';
import { projectFields } from '@/lib/data/evidence';

export const ethereum: Project = {
  id: 'ethereum',
  name: 'Ethereum',
  symbol: 'ETH',
  category: 'L1',
  consensusType: 'pos',
  website: 'https://ethereum.org',
  description:
    'Decentralized platform for smart contracts. Transitioned from PoW to PoS in 2022.',
  ...projectFields('ethereum'),
};
