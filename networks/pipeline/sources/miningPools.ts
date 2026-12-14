import { fetchMempool } from "./mempool.js";

const POOLS_PATH = "/api/v1/mining/pools/1w";

export interface PoolShare {
  poolName: string;
  blockCount: number;
}

interface MempoolPoolsResponse {
  pools: Array<{ name: string; blockCount: number }>;
}

/** Mining pool block shares over the trailing 7 days. */
export async function fetchPoolShares(): Promise<PoolShare[]> {
  const body = await fetchMempool<MempoolPoolsResponse>(POOLS_PATH, "pools");

  return body.pools.map((p) => ({ poolName: p.name, blockCount: p.blockCount }));
}
