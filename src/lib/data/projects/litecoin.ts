// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Litecoin (LTC) - Decentralization Assessment
 *
 * Bitcoin fork launched in 2011 by Charlie Lee.
 * Proof of Work (Scrypt) - ASIC resistant originally, now ASIC mining.
 * No team allocation documented; 150 LTC premined according to the announcement.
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
    'Bitcoin fork with faster block times and Scrypt PoW. No team allocation documented; 150 LTC premined according to the announcement. No kill switch.',
  ...projectFields('litecoin'),
};
