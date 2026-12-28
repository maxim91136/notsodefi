// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Model 1.0: a range instead of one number, and no places.
 *
 * Model 1.2 (rules of 27 December 2026) draws second readings as whole sets (`readings`): values that rest on the
 * same distribution or the same attribution change together in a run, never one without the other. Where
 * only bounds are documented, every bound has the same chance in a run. What is unknown is not counted.
 *
 * A single number depends on settings that reasonable people would make differently. So the score is
 * calculated RUNS times while these settings are varied, with a fixed start value (SEED), so that anyone
 * gets the same numbers:
 *
 *   - weights: Chain 0.3 to 0.5, Control 0.3 to 0.5, Fairness 0.1 to 0.3, then scaled to a sum of 1
 *   - scale: every criterion score s becomes 10 × (s/10)^k with k from 0.7 to 1.4 (same k for all networks)
 *   - judgements B1 to B3: the value is moved by up to 1 point either way
 *   - disputed inputs: the sets passed as `readings`
 *   - B5: with all events since launch, or only those of the last ten years
 *
 * The range is the 5th to the 95th percentile. A is clearly ahead of B if A scores higher than B in at
 * least 95% of the runs.
 *
 * Model 1.3 (rules of 28 December 2026): B1 never goes above 9 in a run, because its count starts at 9.
 * Two networks that share their early history (`origin`) take the reading of that history from the same
 * draw: in a run both use the same value, never one the low and the other the high one.
 *
 * Dropped: the first draft also sorted the networks into three groups. The rule was fixed before the
 * first calculation and dropped after its result was seen: it put Litecoin behind although its range
 * almost matched that of Dogecoin, one group higher, and it could not be explained in plain words.
 */
import { getAllCriteria, getScoreFromMapping, isBounds, pointsOf } from './scoring';
import type { RawValue } from './types';

export const SEED = 20261226;
export const RUNS = 20_000;
export const CLEAR = 0.95;
export const WINDOW_START = '2016-12-26';

/** Values of one or more criteria that belong together. */
export type Reading = Record<string, number>;

/** The settings of a run, as published in /scores.json so that anyone can recalculate. */
export const SETTINGS = {
  weights: { chain: [0.3, 0.5], control: [0.3, 0.5], fairness: [0.1, 0.3] },
  exponent: [0.7, 1.4],
  judgements: ['B1', 'B2', 'B3'],
  judgementShift: 1,
  /** Highest value a judgement can take in a run, where its counting rule ends below 10. */
  judgementCap: { B1: 9 } as Record<string, number>,
  recentShare: 0.5,
  percentiles: [0.05, 0.95],
} as const;

export interface RangeInput {
  id: string;
  values: Record<string, RawValue | undefined>;
  /** Second readings: every group is drawn once per run, every set in it with the same chance. */
  readings?: Reading[][];
  /** B5 if only events since WINDOW_START counted. */
  b5Recent?: number;
  /** Shared early history: these criteria take the value drawn for `input` in the same run, times the factor. */
  origin?: { input: RangeInput; share: Record<string, number> };
}

export interface Range {
  low: number;
  high: number;
}

/** mulberry32: small seeded generator, the same numbers everywhere. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** FNV-1a: every network draws from its own stream, so its range does not depend on which others are listed. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

const JITTER: readonly string[] = SETTINGS.judgements;
const CATEGORY = ['chain', 'control', 'fairness'] as const;

/** All totals of one network, one per run (not rounded). */
export function simulate({ id, values, b5Recent, readings = [], origin }: RangeInput, runs = RUNS, weights?: Record<(typeof CATEGORY)[number], number>, trace?: Reading[]): Float64Array {
  const criteria = getAllCriteria();
  const shared = rng(SEED);
  const own = rng(SEED ^ hash(id));
  const out = new Float64Array(runs);
  const drawnAtOrigin: Reading[] = [];
  if (origin) simulate(origin.input, runs, weights, drawnAtOrigin);

  // Score of each fixed input, looked up once; only varied inputs are mapped again in every run.
  const fixed = criteria.map((c) => {
    const v = values[c.id];
    return v === undefined ? null : pointsOf(v, c);
  });

  for (let r = 0; r < runs; r++) {
    const between = ([low, high]: readonly [number, number]) => low + (high - low) * shared();
    const drawn = { chain: between(SETTINGS.weights.chain), control: between(SETTINGS.weights.control), fairness: between(SETTINGS.weights.fairness) };
    const w = weights ?? drawn;
    const k = criteria.map(() => between(SETTINGS.exponent));
    const recent = shared() < SETTINGS.recentShare;

    const sum = { chain: 0, control: 0, fairness: 0 };
    const count = { chain: 0, control: 0, fairness: 0 };
    let halted = false;
    const read: Reading = Object.assign({}, ...readings.map((sets) => sets[Math.floor(own() * sets.length)]));
    trace?.push({ ...read });
    if (origin) for (const [c, factor] of Object.entries(origin.share)) if (drawnAtOrigin[r][c] !== undefined) read[c] = drawnAtOrigin[r][c] * factor;

    criteria.forEach((c, i) => {
      const raw = values[c.id];
      let score = fixed[i];
      if (typeof raw === 'number' || isBounds(raw)) {
        const value = read[c.id] ?? (isBounds(raw) ? raw[Math.floor(own() * raw.length)] : raw);
        if (JITTER.includes(c.id)) {
          const move = (own() * 2 - 1) * SETTINGS.judgementShift;
          score = getScoreFromMapping(Math.min(SETTINGS.judgementCap[c.id] ?? 10, Math.max(0, value + move)), c.mappings);
        } else if (value !== raw) score = getScoreFromMapping(value, c.mappings);
      }
      if (c.id === 'B5' && recent && b5Recent !== undefined) score = getScoreFromMapping(b5Recent, c.mappings);
      if (score === null) return;
      if (c.id === 'B5' && score < 1) halted = true;
      sum[c.category] += 10 * (score / 10) ** k[i];
      count[c.category] += 1;
    });

    let total = 0;
    let weight = 0;
    for (const cat of CATEGORY) {
      if (!count[cat]) continue;
      total += (w[cat] * sum[cat]) / count[cat];
      weight += w[cat];
    }
    total = weight ? total / weight : 0;
    out[r] = halted ? Math.min(total, 1) : total;
  }
  return out;
}

export function rangeOfRuns(runs: Float64Array): Range {
  const sorted = Float64Array.from(runs).sort();
  const at = (p: number) => Math.round(sorted[Math.floor(p * (sorted.length - 1))] * 10) / 10;
  return { low: at(SETTINGS.percentiles[0]), high: at(SETTINGS.percentiles[1]) };
}

/** Share of runs in which a scores higher than b. */
export function share(a: Float64Array, b: Float64Array): number {
  let n = 0;
  for (let i = 0; i < a.length; i++) if (a[i] > b[i]) n++;
  return n / a.length;
}

export interface Rated extends Range {
  id: string;
}

export interface Lead {
  id: string;
  /** Share of runs in which this network is ahead of all others at once. */
  first: number;
}

/** Ranges of a set of networks, and the one that is clearly ahead of every other, if there is one. */
export function rate(inputs: RangeInput[]): { ranges: Record<string, Rated>; lead: Lead | null } {
  const runs = inputs.map((i) => ({ id: i.id, t: simulate(i) }));
  const ranges = Object.fromEntries(runs.map((x) => [x.id, { id: x.id, ...rangeOfRuns(x.t) }]));
  const top = runs.find((a) => runs.every((b) => a === b || share(a.t, b.t) >= CLEAR));
  if (!top || runs.length < 2) return { ranges, lead: null };
  let first = 0;
  for (let r = 0; r < top.t.length; r++) if (runs.every((b) => b === top || top.t[r] > b.t[r])) first++;
  return { ranges, lead: { id: top.id, first: first / top.t.length } };
}
