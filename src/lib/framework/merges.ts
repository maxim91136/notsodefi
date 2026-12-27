// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * B2 since model 1.2: how many people took code into the main branch of the most used program within twelve months.
 * Input is the number of merges per person, as plain numbers without names.
 */

/** People → value; straight lines in between, 8 from the last point on. */
export const MERGE_CURVE: readonly (readonly [number, number])[] = [[1, 2], [3, 4], [7, 6], [10, 8]];

export function mergeCurve(people: number): number {
  const [first] = MERGE_CURVE;
  if (people <= first[0]) return first[1];
  for (let i = 1; i < MERGE_CURVE.length; i++) {
    const [x0, y0] = MERGE_CURVE[i - 1];
    const [x1, y1] = MERGE_CURVE[i];
    if (people <= x1) return y0 + ((people - x0) / (x1 - x0)) * (y1 - y0);
  }
  return MERGE_CURVE[MERGE_CURVE.length - 1][1];
}

/** Effective number of people: 1 divided by the sum of the squared shares. One person with nearly all merges gives about 1. */
export function effectivePeople(merges: readonly number[]): number {
  const total = merges.reduce((a, b) => a + b, 0);
  return 1 / merges.reduce((a, b) => a + (b / total) ** 2, 0);
}

export interface Merges {
  /** Average of both readings, as shown. */
  value: number;
  /** Counted by heads, then by shares. */
  readings: [number, number];
}

const round = (n: number) => Math.round(n * 100) / 100;

export function mergeValue(merges: readonly number[]): Merges {
  const readings: [number, number] = [round(mergeCurve(merges.length)), round(mergeCurve(effectivePeople(merges)))];
  return { value: round((readings[0] + readings[1]) / 2), readings };
}
