// The daily data scripts (scripts/fetch-*.ts) end to end against stand-in APIs: each writes its
// data/<chain>.json with the numbers taken from the responses. Runs in a temporary folder.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fakeFetch, fastClock } from './fake-apis.mjs';

const HERE = process.cwd();
const TMP = mkdtempSync(path.join(tmpdir(), 'fetch-scripts-'));
process.on('exit', () => { process.chdir(HERE); rmSync(TMP, { recursive: true, force: true }); });

async function run(script, file) {
  const out = path.join(TMP, 'data', file);
  const realFetch = globalThis.fetch;
  const realLog = console.log;
  const restore = fastClock();
  globalThis.fetch = fakeFetch();
  console.log = () => {};
  process.chdir(TMP);
  try {
    await import(new URL(`../scripts/${script}`, import.meta.url).href);
    for (let i = 0; i < 400 && !existsSync(out); i++) await new Promise((r) => setImmediate(r));
    assert.ok(existsSync(out), `${script} wrote ${file}`);
    return JSON.parse(readFileSync(out, 'utf8'));
  } finally {
    process.chdir(HERE);
    globalThis.fetch = realFetch;
    console.log = realLog;
    restore();
  }
}

test('fetch-btc: nodes from Bitnodes, pools from mempool.space', async () => {
  const d = await run('fetch-btc.ts', 'bitcoin.json');
  assert.equal(d.metrics.totalNodes, 21000);
  assert.equal(typeof d.metrics.nakamotoCoefficient, 'number');
  assert.notEqual(d.fetchStatus, 'failed');
});

test('fetch-ltc: pools from litecoinspace.org', async () => {
  const d = await run('fetch-ltc.ts', 'litecoin.json');
  assert.equal(typeof d.metrics.nakamotoCoefficient, 'number');
  assert.equal(typeof d.metrics.top5PoolConcentration, 'number');
  assert.equal(typeof d.metrics.poolUnknownShare, 'number');
});

test('fetch-eth: beacon chain figures', async () => {
  const d = await run('fetch-eth.ts', 'ethereum.json');
  assert.notEqual(d.fetchStatus, 'failed');
});

for (const [script, file] of [['fetch-doge.ts', 'dogecoin.json'], ['fetch-bch.ts', 'bitcoincash.json'],
  ['fetch-xmr.ts', 'monero.json'], ['fetch-etc.ts', 'etc.json'], ['fetch-kas.ts', 'kaspa.json']]) {
  test(`${script}: writes ${file}`, async () => {
    const d = await run(script, file);
    assert.notEqual(d.fetchStatus, 'failed');
    assert.ok(d.lastUpdated, 'time stamp');
  });
}

test('network-data.ts reads what the scripts wrote', async () => {
  const nd = await import('../src/lib/data/network-data.ts');
  process.chdir(TMP);
  try {
    for (const id of ['bitcoin', 'ethereum', 'litecoin', 'monero', 'dogecoin', 'bitcoincash', 'kaspa', 'etc']) {
      const d = nd.getNetworkDataByProject(id);
      assert.ok(d && d.lastUpdated && ['success', 'partial'].includes(d.fetchStatus), id);
    }
    assert.equal(nd.getNetworkDataByProject('nope'), null);
    const statuses = nd.getAllApiStatuses();
    assert.deepEqual(statuses.map((s) => s.chain), ['BTC', 'ETH', 'LTC', 'XMR', 'DOGE', 'BCH', 'KAS', 'ETC']);
  } finally {
    process.chdir(HERE);
  }
});
