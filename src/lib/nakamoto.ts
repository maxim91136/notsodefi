/** Nakamoto coefficient helpers for the interactive guide: how few parties does it take to control a network? */

/** Smallest number of the biggest parties whose shares together exceed `threshold` of the total (default: a majority). */
export function nakamotoCoefficient(shares: number[], threshold = 0.5): number {
  const clean = shares.filter((s) => Number.isFinite(s) && s > 0).sort((a, b) => b - a);
  const total = clean.reduce((a, b) => a + b, 0);
  if (total === 0) return 0;
  let sum = 0;
  for (let i = 0; i < clean.length; i++) {
    sum += clean[i];
    if (sum / total > threshold) return i + 1;
  }
  return clean.length;
}

/** Share (0-100) held by the chosen parties. */
export function controlledShare(shares: number[], taken: ReadonlySet<number>): number {
  const total = shares.reduce((a, b) => a + (Number.isFinite(b) && b > 0 ? b : 0), 0);
  if (total === 0) return 0;
  let sum = 0;
  taken.forEach((i) => {
    const s = shares[i];
    if (Number.isFinite(s) && s > 0) sum += s;
  });
  return (sum / total) * 100;
}
