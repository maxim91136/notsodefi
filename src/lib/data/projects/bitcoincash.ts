// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Bitcoin Cash (BCH) - Decentralization Assessment
 *
 * Bitcoin fork launched in 2017 during the block size war.
 * Proof of Work (SHA-256), inherited Bitcoin's fair launch.
 * No additional premine, community-driven after Roger Ver era.
 */

import type { Project } from '@/lib/framework';
import { projectFields } from '@/lib/data/evidence';

export const bitcoincash: Project = {
  id: 'bitcoincash',
  name: 'Bitcoin Cash',
  symbol: 'BCH',
  category: 'L1',
  consensusType: 'pow',
  website: 'https://bitcoincash.org',
  description:
    'Bitcoin fork focused on larger blocks. SHA-256 PoW, inherited fair launch. No kill switch.',
  ...projectFields('bitcoincash'),
};
