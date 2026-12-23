// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Dogecoin (DOGE) - Decentralization Assessment
 *
 * Meme cryptocurrency launched in 2013 by Billy Markus & Jackson Palmer.
 * Proof of Work (Scrypt) with merged mining with Litecoin since 2014.
 * Fair launch with no premine, community-driven.
 */

import type { Project } from '@/lib/framework';
import { projectFields } from '@/lib/data/evidence';

export const dogecoin: Project = {
  id: 'dogecoin',
  name: 'Dogecoin',
  symbol: 'DOGE',
  category: 'L1',
  consensusType: 'pow',
  website: 'https://dogecoin.com',
  description:
    'Meme coin turned legitimate cryptocurrency. Scrypt PoW with merged mining with Litecoin. Fair launch, no premine.',
  ...projectFields('dogecoin'),
};
