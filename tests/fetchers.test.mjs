// Data fetchers (src/lib/data/fetchers) against stand-in APIs: what they compute from a response,
// and that a failing API gives null instead of a made-up value.
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { fakeFetch, fastClock, POOLS } from './fake-apis.mjs';

const realFetch = globalThis.fetch;
const realError = console.error;
let restoreClock;
beforeEach(() => { restoreClock = fastClock(); console.error = () => {}; });
afterEach(() => { globalThis.fetch = realFetch; restoreClock(); console.error = realError; });

const F = await import('../src/lib/data/fetchers/index.ts');
const { getMempoolPoolsFetcher, MempoolPoolsFetcher, toDistribution } = await import('../src/lib/data/fetchers/mempool.ts');
const { getLitecoinFetcher } = await import('../src/lib/data/fetchers/litecoin.ts');
const { getMoneroFetcher } = await import('../src/lib/data/fetchers/monero.ts');
const { getDogecoinFetcher } = await import('../src/lib/data/fetchers/dogecoin.ts');
const { getBitcoinCashFetcher } = await import('../src/lib/data/fetchers/bitcoincash.ts');

const total = Object.values(POOLS).reduce((a, b) => a + b, 0);

test('Blockchain.info pools: top 5, largest pool, diversity, Nakamoto, unknown share', async () => {
  globalThis.fetch = fakeFetch();
  const f = F.getBlockchainFetcher();
  assert.equal(f.getProvider(), 'blockchain');
  assert.equal((await f.getTop5PoolConcentration()).value, Math.round((800 / total) * 100));
  assert.equal((await f.getLargestPoolPercentage()).value, Math.round((300 / total) * 100));
  assert.equal((await f.getPoolDiversity()).value, 5, 'pools with at least 1 %, without Unknown');
  assert.equal(typeof (await f.getNakamotoCoefficient()).value, 'number');
  assert.equal(typeof (await f.getUnknownShare()).value, 'number');
  assert.equal((await f.fetch({})).value, (await f.fetch({ metric: 'top5_concentration' })).value);
  assert.ok(await f.fetch({ metric: 'largest_pool' }));
  assert.ok(await f.fetch({ metric: 'pool_diversity' }));
  assert.equal(await f.fetch({ metric: 'nope' }), null);
});

test('pool fetchers return null when the API fails', async () => {
  globalThis.fetch = fakeFetch({ status: 500 });
  const f = new F.BlockchainFetcher();
  for (const m of ['getTop5PoolConcentration', 'getLargestPoolPercentage', 'getPoolDiversity', 'getNakamotoCoefficient', 'getUnknownShare']) {
    assert.equal(await f[m](), null, m);
  }
  globalThis.fetch = fakeFetch({ down: true });
  assert.equal(await f.fetchPoolDistribution(), null);
});

test('mempool.space: blocks without a named pool count as Unknown, request made once', async () => {
  const dist = toDistribution({ blockCount: 10, pools: [{ name: 'A', blockCount: 6 }, { name: 'A', blockCount: 1 }, { name: 7, blockCount: 1 }] });
  assert.deepEqual(dist, { A: 7, Unknown: 3 });
  assert.equal(toDistribution({ blockCount: 0, pools: [] }), null);
  assert.equal(toDistribution(null), null);
  const fetch = fakeFetch();
  globalThis.fetch = fetch;
  const f = new MempoolPoolsFetcher();
  assert.equal((await f.fetchPoolDistribution()).Unknown, 195);
  await f.getTop5PoolConcentration();
  assert.equal(fetch.calls.length, 1);
  assert.equal(getMempoolPoolsFetcher(), getMempoolPoolsFetcher());
});

test('Bitnodes: total nodes, cloud share and country concentration from a sample', async () => {
  globalThis.fetch = fakeFetch();
  const f = new F.BitnodesFetcher();
  assert.equal((await f.getTotalNodes()).value, 21000);
  assert.equal((await f.getCloudPercentageSampled(10)).value, 33, '1 of 3 clearnet nodes at Hetzner');
  assert.equal((await f.getGeographicConcentrationSampled(10)).value, 100, 'top 5 countries cover the sample');
  assert.equal((await f.fetch({})).value, 21000);
  assert.ok(await f.fetch({ metric: 'cloud_percentage' }));
  assert.ok(await f.fetch({ metric: 'geographic_concentration' }));
  assert.equal(await f.fetch({ metric: 'x' }), null);
  assert.equal(F.getBitnodesFetcher(), F.getBitnodesFetcher());
  globalThis.fetch = fakeFetch({ status: 503 });
  assert.equal(await f.getTotalNodes(), null);
  assert.equal(await f.getCloudPercentageSampled(), null);
  assert.equal(await f.getGeographicConcentrationSampled(), null);
});

test('Ethereum beacon: peers, finality, sync, validators', async () => {
  globalThis.fetch = fakeFetch();
  const f = F.getEthereumBeaconFetcher();
  assert.equal((await f.getConnectedPeers()).value, 80);
  assert.equal((await f.fetch()).value, 80);
  assert.equal((await f.getFinalizedEpoch()).value, 400);
  assert.equal((await f.getSyncDistance()).value, 0);
  assert.equal((await f.getHeadSlot()).value, 12345);
  assert.equal((await f.getActiveValidators()).value, 3);
  assert.equal((await f.getValidatorCount()).value, 3, 'falls back to the validator list');
  assert.equal((await f.getNodeVersion()).data.data.version, 'Lighthouse/v6');
  globalThis.fetch = fakeFetch({ status: 500 });
  for (const m of ['getConnectedPeers', 'getFinalizedEpoch', 'getSyncDistance', 'getHeadSlot', 'getActiveValidators', 'getValidatorCount']) {
    assert.equal(await f[m](), null, m);
  }
});

test('Kaspa: metrics converted to whole units, nulls on failure', async () => {
  globalThis.fetch = fakeFetch();
  const m = await F.getKaspaFetcher().getAllMetrics();
  assert.equal(m.blockCount, 123456);
  assert.equal(m.hashrate, 250);
  assert.equal(m.circulatingSupply, 26000000000);
  assert.equal(m.blockReward, 4.36);
  globalThis.fetch = fakeFetch({ status: 500 });
  const n = await new F.KaspaFetcher('https://api.kaspa.org').getAllMetrics();
  assert.ok(Object.values(n).every((v) => v === null));
});

test('Blockchair (Litecoin, Monero, Dogecoin, Bitcoin Cash) and Blockscout (ETC)', async () => {
  globalThis.fetch = fakeFetch();
  for (const f of [getLitecoinFetcher(), getDogecoinFetcher(), getBitcoinCashFetcher()]) {
    const s = await f.getNetworkStats();
    assert.equal(s.blocks, 3000000);
    assert.equal(s.hashrate24h, 1500000);
    assert.equal(s.nodes, 1200);
  }
  assert.equal((await getMoneroFetcher().getNetworkStats()).mempoolTxs, 42);
  assert.equal((await F.getETCFetcher().getNetworkStats()).blocks, 21000000);
  for (const status of [500]) {
    globalThis.fetch = fakeFetch({ status });
    for (const f of [getLitecoinFetcher(), getMoneroFetcher(), getDogecoinFetcher(), getBitcoinCashFetcher(), F.getETCFetcher()]) {
      assert.equal(await f.getNetworkStats(), null);
    }
  }
  globalThis.fetch = fakeFetch({ down: true });
  for (const f of [getLitecoinFetcher(), getMoneroFetcher(), getDogecoinFetcher(), getBitcoinCashFetcher(), F.getETCFetcher()]) {
    assert.equal(await f.getNetworkStats(), null);
  }
  globalThis.fetch = async () => new Response('{}', { status: 200 });
  for (const f of [getLitecoinFetcher(), getMoneroFetcher(), getDogecoinFetcher(), getBitcoinCashFetcher()]) {
    assert.equal(await f.getNetworkStats(), null, 'no data block, no numbers');
  }
});
