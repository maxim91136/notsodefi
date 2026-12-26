// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/** Ranges of the listed networks. Calculated once, on first use. */
import { projects } from './projects';
import { b5Value } from './evidence/events';
import { rate, simulate, rangeOfRuns, WINDOW_START, type Lead, type Range, type RangeInput, type Rated } from '@/lib/framework/range';
import type { Project } from '@/lib/framework';
import { mid } from '@/lib/range-format';

export type { Lead, Range, Rated };

export function inputOf(p: Project): RangeInput {
  return {
    id: p.id,
    values: Object.fromEntries(p.scores.criterionScores.map((c) => [c.criterionId, typeof c.rawValue === 'number' ? c.rawValue : null])),
    b5Recent: b5Value(p.id, WINDOW_START),
  };
}

let cache: { ranges: Record<string, Rated>; lead: Lead | null } | null = null;
const all = () => (cache ??= rate(projects.map(inputOf)));

export const ratings = (): Record<string, Rated> => all().ranges;
export const lead = (): Lead | null => all().lead;

/** All projects ordered by the middle of their range, then by name. An order for reading, not a ranking. */
export function byRange(): (Project & { range: Rated })[] {
  const r = ratings();
  return projects.map((p) => ({ ...p, range: r[p.id] })).sort((a, b) => mid(b.range) - mid(a.range) || a.name.localeCompare(b.name));
}

/** Ranges under a visitor's own category weights (finder). Fewer runs, so that the sliders stay quick. */
export function rangesForWeights(weights: { chain: number; control: number; fairness: number }, runs = 4000): Record<string, Range> {
  return Object.fromEntries(projects.map((p) => [p.id, rangeOfRuns(simulate(inputOf(p), runs, weights))]));
}

/** Range of values entered in the calculator. Exactly the values of a listed network give exactly its range. */
export function rangeOfValues(values: Record<string, number>): Range {
  const listed = projects.map(inputOf).find((i) => {
    const own = Object.entries(i.values).filter(([, v]) => v !== null);
    return own.length === Object.keys(values).length && own.every(([id, v]) => values[id] === v);
  });
  return rangeOfRuns(simulate(listed ?? { id: 'own', values }));
}
