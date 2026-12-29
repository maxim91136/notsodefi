/**
 * Mining-pool numbers from a block count per pool (Blockchain.info "pools" response).
 * Pure functions, no network. Same basis as the fetcher: "Unknown" is not a pool,
 * but its blocks stay in the total, so shares are shares of all blocks.
 */
export type PoolDistribution = Record<string, number>;

function sortedPools(pools: PoolDistribution): { total: number; counts: number[] } {
  const counts = Object.entries(pools)
    .filter(([name, n]) => name !== 'Unknown' && Number.isFinite(n) && n > 0)
    .map(([, n]) => n)
    .sort((a, b) => b - a);
  const total = Object.values(pools).reduce((sum, n) => (Number.isFinite(n) && n > 0 ? sum + n : sum), 0);
  return { total, counts };
}

/** Smallest number of pools whose combined share of all blocks is more than 50 %. Null if not reachable. */
export function nakamotoCoefficient(pools: PoolDistribution): number | null {
  const { total, counts } = sortedPools(pools);
  if (total <= 0) return null;
  let sum = 0;
  for (let i = 0; i < counts.length; i++) {
    sum += counts[i];
    if (sum * 2 > total) return i + 1;
  }
  return null;
}

/** Share of the five largest pools, rounded to whole percent. */
export function top5Share(pools: PoolDistribution): number | null {
  const { total, counts } = sortedPools(pools);
  if (total <= 0) return null;
  return Math.round((counts.slice(0, 5).reduce((a, b) => a + b, 0) / total) * 100);
}

/** Share of all blocks without a known pool, rounded up to whole percent, so 10.4 % does not pass a limit of 10. */
export function unknownShare(pools: PoolDistribution): number | null {
  const { total, counts } = sortedPools(pools);
  if (total <= 0) return null;
  const known = counts.reduce((a, b) => a + b, 0);
  return Math.ceil(((total - known) * 100) / total);
}
