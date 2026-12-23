/**
 * Ethereum Classic Fetcher
 *
 * Reads the chain itself through public JSON-RPC endpoints listed on
 * https://ethereumclassic.org/network/endpoints (no key needed).
 * ETC uses Proof of Work (Etchash).
 *
 * Blockscout, the source until Dec 22, 2026, now answers only with an API key. A node does not
 * count all transactions or addresses, so those two stay null (shown as a gap, never estimated).
 */

export const ETC_RPC_ENDPOINTS = ['https://etc.rivet.link', 'https://etc.etcdesktop.com/'];

const ETC_CHAIN_ID = 61;
/** Blocks between the two timestamps the average block time is measured from (about 4 hours). */
const BLOCK_WINDOW = 1000;
/** A node whose newest block is older than this is out of sync. */
const MAX_AGE_SECONDS = 3600;
const TIMEOUT_MS = 20_000;

export interface ETCStats {
  source: string;
  blocks: number | null;
  transactions: number | null;
  addresses: number | null;
  /** Milliseconds */
  avgBlockTime: number | null;
}

interface RpcBlock {
  number: string;
  timestamp: string;
}

export class ETCFetcher {
  private endpoints: string[];

  constructor(endpoint?: string) {
    this.endpoints = endpoint ? [endpoint] : ETC_RPC_ENDPOINTS;
  }

  /** Stats from the first endpoint that answers with a current ETC block, otherwise null. */
  async getNetworkStats(): Promise<ETCStats | null> {
    for (const endpoint of this.endpoints) {
      try {
        return await this.readChain(endpoint);
      } catch (error) {
        console.error(`ETC node ${new URL(endpoint).hostname}:`, error instanceof Error ? error.message : error);
      }
    }
    return null;
  }

  private async readChain(endpoint: string): Promise<ETCStats> {
    const chainId = Number(await this.call<string>(endpoint, 'eth_chainId', []));
    if (chainId !== ETC_CHAIN_ID) throw new Error(`wrong chain ${chainId}`);

    const latest = await this.call<RpcBlock>(endpoint, 'eth_getBlockByNumber', ['latest', false]);
    const height = Number(latest.number);
    const time = Number(latest.timestamp);
    if (!(height > BLOCK_WINDOW) || !(Date.now() / 1000 - time < MAX_AGE_SECONDS)) {
      throw new Error('newest block missing or too old');
    }

    let avgBlockTime: number | null = null;
    try {
      const from = '0x' + (height - BLOCK_WINDOW).toString(16);
      const earlier = await this.call<RpcBlock>(endpoint, 'eth_getBlockByNumber', [from, false]);
      const ms = Math.round(((time - Number(earlier.timestamp)) / BLOCK_WINDOW) * 1000);
      if (ms > 0) avgBlockTime = ms;
    } catch (error) {
      console.error('ETC block time:', error instanceof Error ? error.message : error);
    }

    return { source: new URL(endpoint).hostname, blocks: height, transactions: null, addresses: null, avgBlockTime };
  }

  private async call<T>(endpoint: string, method: string, params: unknown[]): Promise<T> {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`${method}: HTTP ${response.status}`);
    const body = await response.json();
    if (body.result === undefined || body.result === null) throw new Error(`${method}: ${body.error?.message ?? 'no result'}`);
    return body.result as T;
  }
}

export function getETCFetcher(endpoint?: string): ETCFetcher {
  return new ETCFetcher(endpoint);
}
