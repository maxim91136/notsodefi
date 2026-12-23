#!/usr/bin/env npx tsx
/**
 * Fetch Bitcoin Network Data
 *
 * Uses Bitnodes + mempool.space APIs to fetch decentralization metrics.
 * Saves results to data/bitcoin.json
 *
 * Usage: npx tsx scripts/fetch-btc.ts [--full]
 */

import * as fs from 'fs';
import * as path from 'path';

import { getBitnodesFetcher } from '../src/lib/data/fetchers/bitnodes';
import { getMempoolPoolsFetcher } from '../src/lib/data/fetchers/mempool';
import { bitcoin } from '../src/lib/data/projects/bitcoin';

interface BitcoinData {
  lastUpdated: string;
  source: string;
  totalScore: number;
  metrics: {
    // Node metrics (Bitnodes)
    totalNodes: number | null;
    cloudPercentage: number | null;
    // Mining metrics (Blockchain.info)
    top5PoolConcentration: number | null;
    largestPoolPercentage: number | null;
    poolDiversity: number | null;
    nakamotoCoefficient: number | null;
    poolUnknownShare: number | null;
    nodesStaleSince?: string | null;
  };
  fetchStatus: 'success' | 'partial' | 'failed';
}

async function main() {
  console.log('Fetching Bitcoin network data...\n');

  const bitnodes = getBitnodesFetcher();
  const blockchain = getMempoolPoolsFetcher(); // pool figures from mempool.space (7 days)

  const data: BitcoinData = {
    lastUpdated: new Date().toISOString(),
    source: 'bitnodes.io, mempool.space',
    totalScore: bitcoin.scores.totalScore,
    metrics: {
      totalNodes: null,
      cloudPercentage: null,
      top5PoolConcentration: null,
      largestPoolPercentage: null,
      poolDiversity: null,
      nakamotoCoefficient: null,
      poolUnknownShare: null,
    },
    fetchStatus: 'failed',
  };

  let successCount = 0;

  // 1. Fetch total nodes (Bitnodes - 1 API call)
  console.log('1. Fetching total nodes (Bitnodes)...');
  try {
    const totalNodes = await bitnodes.getTotalNodes();
    if (totalNodes) {
      data.metrics.totalNodes = totalNodes.value as number;
      console.log(`   Total nodes: ${totalNodes.value}`);
      successCount++;
    }
  } catch (e) {
    console.log('   Error:', e);
  }

  // Bitnodes unreachable: carry over the last known node values from KV (marked, not hidden).
  if (data.metrics.totalNodes === null) {
    const { CF_ACCOUNT_ID, CF_API_TOKEN, CF_KV_ID } = process.env;
    if (CF_ACCOUNT_ID && CF_API_TOKEN && CF_KV_ID) {
      try {
        const res = await fetch(
          `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/storage/kv/namespaces/${CF_KV_ID}/values/metrics:bitcoin`,
          { headers: { Authorization: `Bearer ${CF_API_TOKEN}` } },
        );
        if (res.ok) {
          const prev = (await res.json()) as BitcoinData;
          if (typeof prev.metrics?.totalNodes === 'number') {
            data.metrics.totalNodes = prev.metrics.totalNodes;
            data.metrics.cloudPercentage = data.metrics.cloudPercentage ?? prev.metrics.cloudPercentage ?? null;
            data.metrics.nodesStaleSince = prev.metrics.nodesStaleSince ?? prev.lastUpdated.slice(0, 10);
            console.log(`   Bitnodes unreachable, carrying over ${prev.metrics.totalNodes} nodes from ${data.metrics.nodesStaleSince}`);
          }
        }
      } catch (e) {
        console.log('   Could not read previous value:', e);
      }
    }
  }

  // 2. Fetch mining pool data (mempool.space, 7 days, one request)
  console.log('\n2. Fetching mining pool data (mempool.space)...');
  try {
    const top5 = await blockchain.getTop5PoolConcentration();
    if (top5) {
      data.metrics.top5PoolConcentration = top5.value as number;
      console.log(`   Top 5 pool concentration: ${top5.value}%`);
      successCount++;
    }
  } catch (e) {
    console.log('   Error:', e);
  }

  try {
    const largest = await blockchain.getLargestPoolPercentage();
    if (largest) {
      data.metrics.largestPoolPercentage = largest.value as number;
      console.log(`   Largest pool: ${largest.value}%`);
      successCount++;
    }
  } catch (e) {
    console.log('   Error:', e);
  }

  try {
    const diversity = await blockchain.getPoolDiversity();
    if (diversity) {
      data.metrics.poolDiversity = diversity.value as number;
      console.log(`   Pool diversity: ${diversity.value} significant pools`);
      successCount++;
    }
    const nakamoto = await blockchain.getNakamotoCoefficient();
    if (nakamoto) {
      data.metrics.nakamotoCoefficient = nakamoto.value as number;
      console.log(`   Nakamoto coefficient (pools): ${nakamoto.value}`);
      successCount++;
    } else {
      console.log('   Nakamoto coefficient (pools): not reachable with known pools');
    }
    const unknown = await blockchain.getUnknownShare();
    if (unknown) {
      data.metrics.poolUnknownShare = unknown.value as number;
      console.log(`   Blocks without known pool: ${unknown.value}%`);
    }
  } catch (e) {
    console.log('   Error:', e);
  }

  // 3. Cloud percentage (optional - uses 40 API calls from Bitnodes)
  if (process.argv.includes('--full')) {
    console.log('\n3. Fetching cloud percentage (sampling ~40 nodes)...');
    try {
      const cloudPct = await bitnodes.getCloudPercentageSampled(40);
      if (cloudPct) {
        data.metrics.cloudPercentage = cloudPct.value as number;
        console.log(`   Cloud nodes: ${cloudPct.value}%`);
        successCount++;
      }
    } catch (e) {
      console.log('   Error:', e);
    }
  }

  // Determine status
  data.fetchStatus = successCount === 0 ? 'failed' : successCount >= 4 ? 'success' : 'partial';

  // Save to file
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const outputPath = path.join(dataDir, 'bitcoin.json');
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));

  console.log(`\nSaved to ${outputPath}`);
  console.log(`Status: ${data.fetchStatus} (${successCount} metrics)`);

  if (data.fetchStatus === 'failed') process.exit(1);
}

main().catch((e) => {
  console.error('Fatal error:', e);
  process.exit(1);
});
