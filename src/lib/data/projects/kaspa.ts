// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Kaspa (KAS) - Decentralization Assessment
 *
 * Launched November 2021. GHOSTDAG consensus (PoW blockDAG).
 * kHeavyHash algorithm (ASIC mining).
 *
 * "FAIR LAUNCH" CONTROVERSY:
 * - No technical premine (coins weren't pre-created)
 * - BUT: DAGlabs ($8M Polychain funding) mined at most 3% of max supply post-launch (Kaspa wiki, not independently verified)
 * - Founder Sompolinsky (Dec 2020, before the start): "Kaspa is neither attempting nor
 *   pretending to be a 'fair launch' coin"
 * - "DAGlabs is a for-profit entity whose business model is based on mining Kaspa"
 * - Source: https://hashdag.medium.com/in-which-i-love-my-truly-truly-fair-60e74cbaaf7b
 *
 * After launch, DAGlabs dissolved and IP was waived. Now community-run.
 */

import type { Project } from '@/lib/framework';
import { projectFields } from '@/lib/data/evidence';

export const kaspa: Project = {
  id: 'kaspa',
  name: 'Kaspa',
  symbol: 'KAS',
  category: 'L1',
  consensusType: 'pow',
  website: 'https://kaspa.org',
  description:
    'PoW blockDAG with GHOSTDAG consensus. No technical premine, but VC-funded DAGlabs (about $8M, mainly Polychain) mined up to 3% of the maximum supply after the start, according to the Kaspa wiki. Founder Sompolinsky in December 2020, before the start: “Kaspa is neither attempting nor pretending to be a fair launch coin” (see sources).',
  ...projectFields('kaspa'),
};
