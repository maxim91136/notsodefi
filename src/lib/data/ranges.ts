// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/** Ranges of the listed networks. Calculated once, on first use. */
import { projects } from './projects';
import { b5Value } from './evidence/events';
import { ORIGIN, readingsOf } from './evidence/readings';
import { rate, simulate, rangeOfRuns, WINDOW_START, type Lead, type Range, type RangeInput, type Rated, type Reading } from '@/lib/framework/range';
import { isBounds, type Project, type RawValue } from '@/lib/framework';
import { mid } from '@/lib/range-format';

export type { Lead, Range, Rated };

export function inputOf(p: Project): RangeInput {
  const values = Object.fromEntries(p.scores.criterionScores.map((c) => [c.criterionId, c.rawValue]));
  const origin = ORIGIN[p.id];
  return {
    id: p.id,
    values,
    readings: readingsOf(p.id, values.A1),
    b5Recent: b5Value(p.id, WINDOW_START),
    ...(origin && { origin: { input: inputOf(projects.find((x) => x.id === origin.from)!), share: origin.share } }),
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

/** Second readings of a network for display: one list per group that is drawn together, bounds included. */
export function secondReadings(p: Project): { id: string; values: readonly number[] }[][] {
  const { values, readings = [] } = inputOf(p);
  const groups = readings.map((sets) => Object.keys(sets[0]).map((id) => ({ id, values: sets.map((set) => set[id]) })));
  const grouped = new Set(groups.flat().map((g) => g.id));
  const bounds = Object.entries(values).flatMap(([id, v]) => (isBounds(v) && !grouped.has(id) ? [[{ id, values: v }]] : []));
  return [...groups, ...bounds];
}

/** Readings without the criteria that no longer have the value they belong to. */
function keep(readings: Reading[][], same: (id: string) => boolean): Reading[][] {
  return readings.map((sets) => sets.map((set) => Object.fromEntries(Object.entries(set).filter(([id]) => same(id)))));
}

/**
 * Range of values entered in the calculator. Exactly the values of a listed network give exactly its range.
 * For a variant of a listed network its unchanged values keep their second readings, so that both ranges compare.
 * `own` holds the reader's own second readings (B2 by heads and by shares).
 */
export function rangeOfValues(values: Record<string, RawValue>, variantOf?: string, own: Reading[][] = []): Range {
  const inputs = projects.map(inputOf);
  const same = (i: RangeInput) => (id: string) => String(values[id]) === String(i.values[id]);
  const listed = inputs.find((i) => Object.keys(values).length === Object.keys(i.values).length && Object.keys(i.values).every(same(i)));
  if (listed) return rangeOfRuns(simulate(listed));
  const start = inputs.find((i) => i.id === variantOf);
  if (!start) return rangeOfRuns(simulate({ id: 'own', values, readings: own }));
  const shared = start.origin && { input: start.origin.input, share: Object.fromEntries(Object.entries(start.origin.share).filter(([id]) => same(start)(id))) };
  return rangeOfRuns(simulate({ id: start.id, values, readings: [...keep(start.readings!, same(start)), ...own], b5Recent: same(start)('B5') ? start.b5Recent : undefined, origin: shared }));
}
