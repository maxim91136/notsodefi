// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Litecoin (LTC) - Decentralization Assessment
 *
 * Bitcoin fork launched in 2011 by Charlie Lee.
 * Proof of Work (Scrypt) - ASIC resistant originally, now ASIC mining.
 * Fair launch with no premine.
 */

import type { Project } from '@/lib/framework';
import { projectFields } from '@/lib/data/evidence';

export const litecoin: Project = {
  id: 'litecoin',
  name: 'Litecoin',
  symbol: 'LTC',
  category: 'L1',
  consensusType: 'pow',
  website: 'https://litecoin.org',
  description:
    'Bitcoin fork with faster block times and Scrypt PoW. Fair launch, no premine. No kill switch.',
  ...projectFields('litecoin'),
};
