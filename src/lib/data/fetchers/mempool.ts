/**
 * Mining-pool block counts from mempool.space (last 7 days).
 * Replaces Blockchain.info as pool source (model v0.2): mempool.space attributes almost every block to a pool
 * (checked 2026-12-11: 932 blocks, 1 % unknown; Blockchain.info left so many blocks unattributed that the
 * known pools never reached 50 %). Same derived figures as the Blockchain.info fetcher.
 *
 * litecoinspace.org runs the same software for Litecoin and answers in the same format (model v0.3).
 *
 * API: https://mempool.space/docs/api/rest#get-mining-pools
 */
import { BlockchainFetcher } from './blockchain';
import type { PoolDistribution } from '../pools';

interface MempoolPools {
  blockCount: number;
  pools: { name: string; blockCount: number }[];
}

/** Turn the mempool.space answer into block counts per pool name. Blocks not listed under a pool count as "Unknown". */
export function toDistribution(res: MempoolPools): PoolDistribution | null {
  if (!res || !Array.isArray(res.pools) || !(res.blockCount > 0)) return null;
  const out: PoolDistribution = {};
  let listed = 0;
  for (const p of res.pools) {
    if (!p || typeof p.name !== 'string' || !(p.blockCount >= 0)) continue;
    out[p.name] = (out[p.name] ?? 0) + p.blockCount;
    listed += p.blockCount;
  }
  // More blocks listed than counted: the source contradicts itself, so no pool figures.
  if (listed > res.blockCount) return null;
  if (res.blockCount > listed) out.Unknown = (out.Unknown ?? 0) + (res.blockCount - listed);
  return out;
}

export class MempoolPoolsFetcher extends BlockchainFetcher {
  private cached: Promise<PoolDistribution | null> | null = null;

  constructor(baseUrl = 'https://mempool.space') {
    super({ baseUrl, rateLimit: 10 });
  }

  /** One request per run; the window argument is ignored (always 7 days). */
  async fetchPoolDistribution(): Promise<PoolDistribution | null> {
    if (!this.cached) {
      this.cached = this.request<MempoolPools>('/api/v1/mining/pools/1w').then((r) =>
        r.success && r.data ? toDistribution(r.data) : null,
      );
    }
    return this.cached;
  }
}

let instance: MempoolPoolsFetcher | null = null;

export function getMempoolPoolsFetcher(): MempoolPoolsFetcher {
  if (!instance) instance = new MempoolPoolsFetcher();
  return instance;
}

/** Litecoin pools: same request, read by litecoinspace.org from the Litecoin blockchain itself. */
export function getLitecoinPoolsFetcher(): MempoolPoolsFetcher {
  return new MempoolPoolsFetcher('https://litecoinspace.org');
}
