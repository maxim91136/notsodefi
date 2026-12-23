// Stand-ins for the public APIs the data scripts call (Bitnodes, mempool.space, Blockchain.info,
// Blockchair, Blockscout, Kaspa, Ethereum beacon). Shapes follow the documented responses;
// values are small round numbers so expected results can be worked out by hand.
export const POOLS = { Foundry: 300, AntPool: 200, ViaBTC: 120, F2Pool: 100, MARA: 80, Small: 5, Unknown: 195 };

const NODES = {
  '1.2.3.4:8333': [70016, '/Satoshi:27.0.0/', 0, 0, 0],
  '5.6.7.8:8333': [70016, '/Satoshi:27.0.0/', 0, 0, 0],
  '[2001:db8::1]:8333': [70016, '/Satoshi:26.0.0/', 0, 0, 0],
  'abcdefghij.onion:8333': [70016, '/Satoshi:27.0.0/', 0, 0, 0],
};

function nodeStatus(addr) {
  const cloud = addr.startsWith('1.2.3.4');
  const data = [70016, '/Satoshi:27.0.0/', 0, 0, 0, 'host', null, cloud ? 'DE' : 'US', 0, 0, 'tz', cloud ? 'AS24940' : 'AS7922', 'org'];
  return { address: addr, status: 'UP', data, mbps: '10', rtt: 20 };
}

export const TOR_RELAYS = [
  { fingerprint: 'A', or_addresses: ['1.2.3.4:9001'], effective_family: ['B'], consensus_weight: 100 },
  { fingerprint: 'B', or_addresses: ['[2001:db8::2]:9001'], effective_family: ['A'], consensus_weight: 50 },
  { fingerprint: 'C', or_addresses: ['5.6.7.8:443'], consensus_weight: 25 },
  { fingerprint: 'D', or_addresses: [] },
];

const ROUTES = [
  [/onionoo\.torproject\.org\/details/, () => ({ relays: TOR_RELAYS })],
  [/mempool\.space\/api\/v1\/lightning\/nodes\/isp-ranking/, () => ({
    clearnetCapacity: 900, torCapacity: 100, unknownCapacity: 0,
    ispRanking: [['24940,212317', 'Hetzner Online', 300, 10, 60], ['16509', 'Amazon.com', 500, 10, 30], ['', 'broken', 1, 1, 9]],
  })],
  [/bitnodes\.io\/api\/v1\/snapshots\/latest/, () => ({ timestamp: 1765497600, total_nodes: 21000, latest_height: 930000, nodes: NODES })],
  [/bitnodes\.io\/api\/v1\/nodes\/(.+)\//, (m) => nodeStatus(m[1])],
  [/(mempool\.space|litecoinspace\.org)\/api\/v1\/mining\/pools\/1w/, () => ({
    blockCount: 1000,
    pools: Object.entries(POOLS).filter(([n]) => n !== 'Unknown').map(([name, blockCount]) => ({ name, blockCount })),
  })],
  [/api\.blockchain\.info\/pools/, () => POOLS],
  [/blockchair\.com\/([\w-]+)\/stats/, () => ({ data: { blocks: 3000000, transactions: 1, difficulty: 25.5, hashrate_24h: '1500000', mempool_transactions: 42, nodes: 1200, market_price_usd: 1 } })],
  [/blockscout\.com\/api\/v2\/stats/, () => ({ total_blocks: '21000000', total_transactions: '99', total_addresses: '1234', average_block_time: 13100, transactions_today: '1', gas_used_today: '1' })],
  [/kaspa\.org\/info\/network/, () => ({ networkName: 'kaspa-mainnet', blockCount: '123456', headerCount: '1', difficulty: 7.5, virtualDaaScore: '1' })],
  [/kaspa\.org\/info\/hashrate/, () => ({ hashrate: 250000 })],
  [/kaspa\.org\/info\/coinsupply/, () => ({ circulatingSupply: '2600000000000000000', maxSupply: '2870000000000000000' })],
  [/kaspa\.org\/info\/blockreward/, () => ({ blockreward: 4.36 })],
  [/\/eth\/v1\/node\/peer_count/, () => ({ data: { connected: '80', connecting: '1', disconnected: '2', disconnecting: '0' } })],
  [/\/eth\/v1\/node\/version/, () => ({ data: { version: 'Lighthouse/v6' } })],
  [/\/eth\/v1\/node\/syncing/, () => ({ data: { head_slot: '12345', sync_distance: '0', is_syncing: false, is_optimistic: false, el_offline: false } })],
  [/\/eth\/v1\/beacon\/states\/head\/finality_checkpoints/, () => ({ data: { finalized: { epoch: '400' }, current_justified: { epoch: '401' }, previous_justified: { epoch: '400' } } })],
  [/\/eth\/v1\/beacon\/states\/head\/validators/, () => ({ data: [{ index: '1' }, { index: '2' }, { index: '3' }] })],
];

/** fetch replacement: answers known URLs, 404 for the rest; `down` makes every call fail. */
export function fakeFetch({ down = false, status = 200 } = {}) {
  const calls = [];
  const fn = async (url) => {
    const u = String(url);
    calls.push(u);
    if (down) throw new Error('network down');
    for (const [re, body] of ROUTES) {
      const m = u.match(re);
      if (m) {
        return new Response(JSON.stringify(body(m)), { status, statusText: status === 200 ? 'OK' : 'Error', headers: { 'content-type': 'application/json' } });
      }
    }
    return new Response('not found', { status: 404, statusText: 'Not Found' });
  };
  fn.calls = calls;
  return fn;
}

/** Throttles in the fetchers wait for the clock: make every Date.now() call a minute later. */
export function fastClock() {
  const real = Date.now;
  let t = real();
  Date.now = () => (t += 60_000);
  return () => { Date.now = real; };
}
