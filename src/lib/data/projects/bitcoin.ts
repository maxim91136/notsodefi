// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Bitcoin (BTC) - Decentralization Assessment
 *
 * The original cryptocurrency, launched in 2009.
 * Fair launch with no premine. Proof of Work.
 */

import type { Project } from '@/lib/framework';
import { projectFields } from '@/lib/data/evidence';

export const bitcoin: Project = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'BTC',
  category: 'L1',
  consensusType: 'pow',
  website: 'https://bitcoin.org',
  description:
    'The first decentralized cryptocurrency. Proof-of-Work consensus with no central authority.',
  ...projectFields('bitcoin'),
  notes: [
    'Bitcoin currently scores highest based on framework criteria.',
    'Node count shows only publicly reachable nodes (current daily value in the history above). Actual total estimated 50–100k (non-listening, Tor, NAT).',
    'Pool concentration ≠ miner concentration. Miners can switch pools instantly.',
  ],
};
