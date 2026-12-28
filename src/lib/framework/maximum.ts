// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * The highest points the rules allow, and why the total never reaches 10.
 * B1, B2 and B3 end below 10 by their counting rules (the human factor), A3 by its table.
 */
import { mergeCurve } from './merges';
import { getAllCriteria, getScoreFromMapping } from './scoring';
import { SCORE_WEIGHTS } from './types';

/** Highest value the counting rules give: B1 and B3 start at 9, B2 follows the curve of model 1.2. */
export const VALUE_CAPS: Record<string, number> = { B1: 9, B2: mergeCurve(1000), B3: 9 };

/** Criteria that do not apply to the listed networks; counting them would only lower the maximum. */
const NOT_COUNTED = ['B4', 'C3'];

export function maxPoints(id: string): number {
  const c = getAllCriteria().find((x) => x.id === id)!;
  if (id in VALUE_CAPS) return getScoreFromMapping(VALUE_CAPS[id], c.mappings);
  return Math.max(...c.mappings.flatMap((m) => [m.min, Number.isFinite(m.max) ? m.max - 1e-9 : m.min]).map((v) => getScoreFromMapping(v, c.mappings)));
}

/** Best possible total with every other criterion known and at its best. */
export function maxTotal(): number {
  const mean = (category: string) => {
    const points = getAllCriteria().filter((c) => c.category === category && !NOT_COUNTED.includes(c.id)).map((c) => maxPoints(c.id));
    return points.reduce((a, b) => a + b, 0) / points.length;
  };
  return SCORE_WEIGHTS.chain * mean('chain') + SCORE_WEIGHTS.control * mean('control') + SCORE_WEIGHTS.fairness * mean('fairness');
}
