// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/** Ranges and groups of the listed networks. Calculated once, on first use. */
import { projects } from './projects';
import { b5Value } from './evidence/events';
import { rate, simulate, rangeOfRuns, WINDOW_START, type Group, type Range, type RangeInput, type Rated } from '@/lib/framework/range';
import type { Project } from '@/lib/framework';

export type { Group, Range, Rated };
export const GROUPS: Group[] = ['front', 'middle', 'behind'];

export function inputOf(p: Project): RangeInput {
  return {
    id: p.id,
    values: Object.fromEntries(p.scores.criterionScores.map((c) => [c.criterionId, typeof c.rawValue === 'number' ? c.rawValue : null])),
    b5Recent: b5Value(p.id, WINDOW_START),
  };
}

let cache: Record<string, Rated> | null = null;

export function ratings(): Record<string, Rated> {
  return (cache ??= rate(projects.map(inputOf)));
}

/** Projects of one group, by name: within a group there is no order. */
export function inGroup(group: Group): (Project & { range: Rated })[] {
  const all = ratings();
  return projects
    .filter((p) => all[p.id].group === group)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((p) => ({ ...p, range: all[p.id] }));
}

/** Range of values entered in the calculator. Exactly the values of a listed network give exactly its range. */
export function rangeOfValues(values: Record<string, number>): Range {
  const listed = projects.map(inputOf).find((i) => {
    const own = Object.entries(i.values).filter(([, v]) => v !== null);
    return own.length === Object.keys(values).length && own.every(([id, v]) => values[id] === v);
  });
  return rangeOfRuns(simulate(listed ?? { id: 'own', values }));
}
