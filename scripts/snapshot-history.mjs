// Adds today's public network numbers to data/history.json (one entry per UTC day).
// Input: the JSON of /api/all-metrics. Only a small list of meaningful metrics is kept (no block heights).
// Plain Node, no dependencies. Usage: node scripts/snapshot-history.mjs <all-metrics.json> [history.json] [YYYY-MM-DD]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Keep in step with WATCHED in src/lib/changes.ts (a test checks this).
export const KEYS = [
  'totalNodes', 'nodes', 'connectedPeers', 'cloudPercentage', 'top5PoolConcentration',
  'largestPoolPercentage', 'poolDiversity', 'nakamotoCoefficient', 'hashrate', 'hashrate24h', 'difficulty',
];
export const MAX_DAYS = 800;

// Measured values that feed the score (model v0.2, node counts since v0.3). Criterion id -> metric key, per project.
export const AUTO_CRITERIA = {
  bitcoin: { A1: 'nakamotoCoefficient', A2: 'top5PoolConcentration', A5: 'totalNodes' },
  litecoin: { A1: 'nakamotoCoefficient', A2: 'top5PoolConcentration', A5: 'nodes' },
  dogecoin: { A5: 'nodes' },
  bitcoincash: { A5: 'nodes' },
};
const POOL_CRITERIA = ['A1', 'A2'];

// Pool figures only count if at most this share of blocks has no known pool (otherwise shares are too low).
export const MAX_UNKNOWN_SHARE = 10;

/** The small file the score reads at build time: latest measured values for the auto criteria. */
export function autoValues(date, apiJson) {
  const today = pick(apiJson);
  const values = {};
  for (const [project, map] of Object.entries(AUTO_CRITERIA)) {
    const unknown = apiJson?.metrics?.[project]?.metrics?.poolUnknownShare;
    const poolsUsable = typeof unknown === 'number' && Number.isFinite(unknown) && unknown <= MAX_UNKNOWN_SHARE;
    const got = {};
    for (const [criterion, key] of Object.entries(map)) {
      if (POOL_CRITERIA.includes(criterion) && !poolsUsable) continue;
      const v = today[project]?.[key];
      if (typeof v === 'number') got[criterion] = v;
    }
    if (Object.keys(got).length > 0) values[project] = got;
  }
  return { version: 1, date, values };
}

export function pick(apiJson) {
  const out = {};
  for (const [project, entry] of Object.entries(apiJson?.metrics ?? {})) {
    const m = entry?.metrics;
    if (!m || typeof m !== 'object') continue;
    const values = {};
    for (const key of KEYS) {
      const v = m[key];
      if (typeof v !== 'number' || !Number.isFinite(v)) continue;
      if ((key === 'totalNodes' || key === 'nodes') && m.nodesStaleSince) continue; // carried-over value, not a measurement
      values[key] = v;
    }
    if (Object.keys(values).length > 0) out[project] = values;
  }
  return out;
}

export function addSnapshot(history, date, apiJson) {
  const days = { ...(history?.days ?? {}) };
  const today = pick(apiJson);
  if (Object.keys(today).length > 0) days[date] = today;
  const keep = Object.keys(days).sort().slice(-MAX_DAYS);
  const trimmed = {};
  for (const d of keep) trimmed[d] = days[d];
  return { version: 1, days: trimmed };
}

function main() {
  const [metricsFile, historyFile = 'data/history.json', dateArg] = process.argv.slice(2);
  if (!metricsFile) {
    console.error('usage: node scripts/snapshot-history.mjs <all-metrics.json> [history.json] [YYYY-MM-DD]');
    process.exit(2);
  }
  const date = dateArg ?? new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('bad date');
  const api = JSON.parse(readFileSync(metricsFile, 'utf8'));
  const history = existsSync(historyFile) ? JSON.parse(readFileSync(historyFile, 'utf8')) : { version: 1, days: {} };
  const next = addSnapshot(history, date, api);
  if (!next.days[date]) {
    console.error('no usable metrics, history unchanged');
    process.exit(1);
  }
  writeFileSync(historyFile, JSON.stringify(next, null, 1) + '\n');
  const auto = autoValues(date, api);
  const autoFile = join(dirname(historyFile), 'auto-values.json');
  writeFileSync(autoFile, JSON.stringify(auto, null, 1) + '\n'); // also when empty: an unreliable day must not keep an old value alive
  console.log(`snapshot ${date}: ${Object.keys(next.days[date]).length} projects, ${Object.keys(next.days).length} days total`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
