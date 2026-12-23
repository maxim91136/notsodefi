// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Monero (XMR) - Decentralization Assessment
 *
 * Privacy-focused cryptocurrency launched in 2014.
 * Proof of Work (RandomX) - CPU-friendly algorithm.
 * Fair launch with no premine, strong grassroots community.
 */

import type { Project } from '@/lib/framework';
import { projectFields } from '@/lib/data/evidence';

export const monero: Project = {
  id: 'monero',
  name: 'Monero',
  symbol: 'XMR',
  category: 'L1',
  consensusType: 'pow',
  website: 'https://getmonero.org',
  description:
    'Privacy-focused cryptocurrency with RandomX (CPU-friendly) PoW. Fair launch, no premine, community-operated.',
  ...projectFields('monero'),
};
