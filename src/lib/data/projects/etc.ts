// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Ethereum Classic (ETC) - Decentralization Assessment
 *
 * The original Ethereum chain that continued after the 2016 DAO Fork.
 * Proof of Work (Etchash) with “Code is Law” philosophy.
 * Maintained by ETC Cooperative and community.
 */

import type { Project } from '@/lib/framework';
import { projectFields } from '@/lib/data/evidence';

export const etc: Project = {
  id: 'etc',
  name: 'Ethereum Classic',
  symbol: 'ETC',
  category: 'L1',
  consensusType: 'pow',
  website: 'https://ethereumclassic.org',
  description:
    'The original Ethereum chain that continued after the 2016 DAO Fork. Maintains “Code is Law” philosophy with immutable ledger and Proof-of-Work consensus.',
  ...projectFields('etc'),
};
