// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Second readings of the listed networks (model 1.2): inputs where the sources allow more than one value.
 * Each group is drawn once per run, every set with the same chance, and gives the values of all its criteria.
 * The first set is what the site shows.
 */
import { mergeValue } from '@/lib/framework/merges';
import type { Reading } from '@/lib/framework/range';

const SETS: Record<string, Reading[][]> = {
  monero: [[{ A1: 2, A2: 92 }, { A1: 3, A2: 76 }]],
  dogecoin: [[{ A1: 2, A2: 96 }, { A1: 2, A2: 83 }]],
  bitcoincash: [[{ A1: 3, A2: 83 }, { A1: 4, A2: 59 }]],
  kaspa: [[{ A1: 2, A2: 91 }, { A1: 3, A2: 71 }], [{ C1: 30 }, { C1: 3 }], [{ C2: 25 }, { C2: 10 }, { C2: 30 }]],
  // half attributed (shown), half whole, third attributed, third whole
  ethereum: [[{ A1: 3, A2: 66 }, { A1: 10, A2: 40 }, { A1: 1, A2: 66 }, { A1: 4, A2: 40 }], [{ C2: 10 }, { C2: 5 }, { C2: 20 }]],
};

/** Networks where some pools use the block templates of another pool: the second reading of A1 is one party less. */
const SHARED_TEMPLATES: readonly string[] = [];

/** B2: merges into the main branch of the most used program per person, within twelve months. Numbers only. */
export const MERGES: Record<string, readonly number[]> = {};

/** All groups of a network. `a1` is the value shown, which can come from the daily measurement. */
export function readingsOf(id: string, a1?: unknown): Reading[][] {
  const groups = [...(SETS[id] ?? [])];
  if (SHARED_TEMPLATES.includes(id) && typeof a1 === 'number') groups.push([{ A1: a1 }, { A1: Math.max(1, a1 - 1) }]);
  if (MERGES[id]) groups.push(mergeValue(MERGES[id]).readings.map((B2) => ({ B2 })));
  return groups;
}
