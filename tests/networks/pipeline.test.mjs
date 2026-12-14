// The daily networks pipeline (networks/pipeline/run.ts) end to end, in a temporary data folder:
// stand-in APIs for Bitnodes, mempool.space and Onionoo, a stand-in NIP-66 monitor over WebSocket,
// and an ASN cache that already knows every address (no whois query leaves the machine).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readdirSync, readFileSync, writeFileSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fakeFetch } from '../fake-apis.mjs';

const REPO = path.resolve(import.meta.dirname, '..', '..');
const TMP = mkdtempSync(path.join(tmpdir(), 'networks-pipeline-'));
process.on('exit', () => rmSync(TMP, { recursive: true, force: true }));

// Last two weeks of real snapshots, so averages and the layout have history to work with.
mkdirSync(path.join(TMP, 'snapshots'));
const days = readdirSync(path.join(REPO, 'data', 'networks', 'snapshots')).filter((f) => f.endsWith('.json')).sort().slice(-14);
for (const f of days) copyFileSync(path.join(REPO, 'data', 'networks', 'snapshots', f), path.join(TMP, 'snapshots', f));

const IPS = ['1.2.3.4', '5.6.7.8', '2001:db8::1', '2001:db8::2', '203.0.113.5', '198.51.100.7'];
const cache = Object.fromEntries(IPS.map((ip, i) => [ip, { asn: i % 2 ? 'AS16509' : 'AS24940', asName: i % 2 ? 'AMAZON-02 - Amazon.com, Inc., US' : 'HETZNER-AS - Hetzner Online GmbH, DE', cc: i % 2 ? 'US' : 'DE', resolvedAt: '2026-12-01T00:00:00Z' }]));
writeFileSync(path.join(TMP, 'asn-cache.json'), JSON.stringify(cache));

/** NIP-66 monitor: answers the subscription with two relay reports, then EOSE. */
class FakeMonitor extends EventTarget {
  constructor(url) {
    super();
    this.url = url;
    setImmediate(() => this.dispatchEvent(new Event('open')));
  }
  send(raw) {
    const [kind, sub] = JSON.parse(raw);
    assert.equal(kind, 'REQ');
    const ev = (d) => ({ kind: 30166, tags: [['d', d], ['n', 'clearnet']] });
    for (const msg of [['EVENT', sub, ev('wss://203.0.113.5/')], ['EVENT', sub, ev('wss://198.51.100.7')], ['EVENT', sub, ev('wss://10.0.0.1')], ['EOSE', sub]]) {
      setImmediate(() => { const e = new Event('message'); e.data = JSON.stringify(msg); this.dispatchEvent(e); });
    }
  }
  close() {}
}

test('pipeline writes snapshot, rolling averages and layout for today', async () => {
  const real = { fetch: globalThis.fetch, ws: globalThis.WebSocket, log: console.log, warn: console.warn };
  process.env.NETWORKS_DATA = TMP;
  globalThis.fetch = fakeFetch();
  globalThis.WebSocket = FakeMonitor;
  console.log = () => {};
  console.warn = () => {};
  const layoutFile = path.join(TMP, 'layout', 'asn-positions.json');
  try {
    await import('../../networks/pipeline/run.ts');
    for (let i = 0; i < 2000 && !existsSync(layoutFile); i++) await new Promise((r) => setTimeout(r, 5));
  } finally {
    Object.assign(globalThis, { fetch: real.fetch, WebSocket: real.ws });
    console.log = real.log;
    console.warn = real.warn;
  }
  assert.ok(existsSync(layoutFile), 'layout written');
  const today = new Date().toISOString().slice(0, 10);
  const snap = JSON.parse(readFileSync(path.join(TMP, 'snapshots', `${today}.json`), 'utf8'));
  assert.equal(snap.bitcoin.node_count, 4, 'all snapshot keys, onion included');
  assert.deepEqual(snap.bitcoin.asn_distribution, { AS24940: 2, AS16509: 1 }, 'clearnet nodes by ASN');
  assert.equal(snap.tor.relay_count, 4);
  assert.equal(snap.tor.nakamoto_network, 1, 'family A+B holds most weight');
  assert.equal(snap.nostr.relays_listed, 2, 'private address left out');
  assert.equal(snap.lightning.node_count, 90);
  assert.ok(existsSync(path.join(TMP, 'scores', 'latest.json')), 'rolling averages');
  const layout = JSON.parse(readFileSync(layoutFile, 'utf8'));
  assert.ok(layout.asn_count >= 2);
});

test('sources fail loudly on HTTP errors; Bitcoin falls back to the last snapshot', async () => {
  const real = globalThis.fetch;
  globalThis.fetch = fakeFetch({ status: 503 });
  try {
    const { fetchBitcoinNodes } = await import('../../networks/pipeline/sources/bitnodes.ts');
    const { fetchPoolShares } = await import('../../networks/pipeline/sources/miningPools.ts');
    const { fetchTorRelays } = await import('../../networks/pipeline/sources/onionoo.ts');
    const { fetchLightning } = await import('../../networks/pipeline/sources/lightning.ts');
    for (const f of [fetchBitcoinNodes, fetchPoolShares, fetchTorRelays, fetchLightning]) {
      await assert.rejects(f(), /failed: 503/);
    }
  } finally {
    globalThis.fetch = real;
  }
  const { latestBitcoinStandIn } = await import('../../networks/pipeline/snapshot.ts');
  const standIn = latestBitcoinStandIn();
  assert.ok(standIn.node_count > 0 && /^\d{4}-\d{2}-\d{2}$/.test(standIn.stale_since));
});

test('Nostr: no answering monitor is an error, not an empty network', async () => {
  const real = globalThis.WebSocket;
  globalThis.WebSocket = class extends EventTarget {
    constructor() { super(); setImmediate(() => this.dispatchEvent(new Event('error'))); }
    send() {}
    close() {}
  };
  try {
    const { fetchNostrRelays } = await import('../../networks/pipeline/sources/nostr.ts');
    await assert.rejects(fetchNostrRelays(), /no NIP-66 monitor answered/);
  } finally {
    globalThis.WebSocket = real;
  }
});

test('mempool.space down: pools and Lightning come from the mirror mempool.emzy.de', async () => {
  const real = globalThis.fetch;
  const backing = fakeFetch();
  const calls = [];
  globalThis.fetch = async (url, init) => {
    const u = String(url);
    calls.push(u);
    if (u.startsWith('https://mempool.space/')) throw new TypeError('fetch failed');
    return backing(u.replace('https://mempool.emzy.de/', 'https://mempool.space/'), init);
  };
  try {
    const { fetchPoolShares } = await import('../../networks/pipeline/sources/miningPools.ts');
    const { fetchLightning } = await import('../../networks/pipeline/sources/lightning.ts');
    assert.equal((await fetchPoolShares()).length, 6);
    assert.equal((await fetchLightning()).node_count, 90);
  } finally {
    globalThis.fetch = real;
  }
  assert.ok(calls.some((u) => u.startsWith('https://mempool.emzy.de/api/v1/mining/pools/1w')));
  assert.ok(calls.some((u) => u.startsWith('https://mempool.emzy.de/api/v1/lightning/nodes/isp-ranking')));
});
