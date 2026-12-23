/**
 * "Since your last visit": compares the live network metrics with a snapshot the visitor's
 * own browser saved earlier. Pure functions only; the snapshot never leaves the browser.
 */

export type MetricKind = 'count' | 'percent' | 'rate';

interface WatchedMetric {
  label: string;
  kind: MetricKind;
  /** Smallest change worth showing: relative (0.05 = 5 %) for count/rate, percentage points for percent. */
  min: number;
}

/** Only metrics whose day-to-day change means something (no block heights or slot numbers). */
export const WATCHED: Record<string, WatchedMetric> = {
  totalNodes: { label: 'Reachable nodes', kind: 'count', min: 0.03 },
  nodes: { label: 'Reachable nodes', kind: 'count', min: 0.03 },
  connectedPeers: { label: 'Connected peers', kind: 'count', min: 0.1 },
  cloudPercentage: { label: 'Nodes in cloud hosting', kind: 'percent', min: 1 },
  top5PoolConcentration: { label: 'Top 5 mining pools share', kind: 'percent', min: 2 },
  largestPoolPercentage: { label: 'Largest mining pool share', kind: 'percent', min: 2 },
  poolDiversity: { label: 'Mining pool diversity', kind: 'count', min: 0.1 },
  nakamotoCoefficient: { label: 'Nakamoto coefficient (mining pools)', kind: 'count', min: 0.1 },
  hashrate: { label: 'Hashrate', kind: 'rate', min: 0.1 },
  hashrate24h: { label: 'Hashrate (24 h)', kind: 'rate', min: 0.1 },
  difficulty: { label: 'Mining difficulty', kind: 'rate', min: 0.1 },
};

export type ProjectValues = Record<string, number>;

export interface Snapshot {
  savedAt: number;
  projects: Record<string, ProjectValues>;
}

export interface Change {
  projectKey: string;
  metric: string;
  label: string;
  kind: MetricKind;
  from: number;
  to: number;
  /** Relative change for count/rate, percentage points for percent. */
  delta: number;
}

type RawMetrics = Record<string, { metrics?: Record<string, unknown> } | null | undefined>;

/** Takes the API response (`/api/all-metrics`) and keeps only the watched, numeric, fresh values. */
export function pickWatched(all: RawMetrics): Record<string, ProjectValues> {
  const out: Record<string, ProjectValues> = {};
  for (const [projectKey, entry] of Object.entries(all ?? {})) {
    const m = entry?.metrics;
    if (!m || typeof m !== 'object') continue;
    const values: ProjectValues = {};
    for (const key of Object.keys(WATCHED)) {
      const v = m[key];
      if (typeof v !== 'number' || !Number.isFinite(v)) continue;
      // Node values carried over from an earlier day are not a change.
      if ((key === 'totalNodes' || key === 'nodes') && m.nodesStaleSince) continue;
      values[key] = v;
    }
    if (Object.keys(values).length > 0) out[projectKey] = values;
  }
  return out;
}

/** Notable changes between two snapshots, biggest first. */
export function diffSnapshots(
  prev: Record<string, ProjectValues>,
  next: Record<string, ProjectValues>,
): Change[] {
  const changes: Change[] = [];
  for (const [projectKey, values] of Object.entries(next)) {
    const before = prev[projectKey];
    if (!before) continue;
    for (const [metric, to] of Object.entries(values)) {
      const from = before[metric];
      const spec = WATCHED[metric];
      if (typeof from !== 'number' || !spec) continue;
      const delta = spec.kind === 'percent' ? to - from : from === 0 ? 0 : (to - from) / Math.abs(from);
      if (Math.abs(delta) < spec.min) continue;
      changes.push({ projectKey, metric, label: spec.label, kind: spec.kind, from, to, delta });
    }
  }
  // Compare changes of different kinds on a common scale: how many times the threshold was exceeded.
  const weight = (c: Change) => Math.abs(c.delta) / WATCHED[c.metric].min;
  return changes.sort((a, b) => weight(b) - weight(a));
}

/** Metrics that swing from day to day by chance; they rank behind everything about who runs the network. */
const NOISY = new Set(['hashrate', 'hashrate24h', 'difficulty']);

/**
 * The changes worth a line in the public log: at most one per project and subject (hashrate and
 * hashrate 24 h say the same), decentralization metrics first, chance swings last.
 */
export function headlineChanges(changes: Change[], max = 5): Change[] {
  const seen = new Set<string>();
  const unique = changes.filter((c) => {
    const key = `${c.projectKey}:${NOISY.has(c.metric) ? 'mining' : c.metric}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return [...unique.filter((c) => !NOISY.has(c.metric)), ...unique.filter((c) => NOISY.has(c.metric))].slice(0, max);
}

/** Real minus sign and a space that does not break, so "−17 %" stays on one line. */
const typo = (t: string) => t.replace('-', '\u2212').replace(' ', '\u00a0');

export function formatDelta(c: Change, lang: 'en' | 'de' = 'en'): string {
  if (c.kind === 'percent') {
    const pp = Math.round(c.delta * 10) / 10;
    const t = `${pp > 0 ? '+' : ''}${pp}`;
    return typo(`${lang === 'de' ? t.replace('.', ',') : t} ${lang === 'de' ? 'Pkt.' : 'pp'}`);
  }
  const pct = Math.round(c.delta * 100);
  return typo(`${pct > 0 ? '+' : ''}${pct}${lang === 'de' ? ' ' : ''}%`);
}

/** True when the saved snapshot is old enough to be replaced (a reload must not wipe the baseline). */
export function shouldSave(prev: Snapshot | null, now: number, minAgeMs = 12 * 60 * 60 * 1000): boolean {
  return !prev || now - prev.savedAt >= minAgeMs;
}

/** Reads a stored snapshot defensively: anything unexpected counts as "no snapshot". */
export function parseSnapshot(raw: string | null): Snapshot | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw);
    if (!v || typeof v.savedAt !== 'number' || typeof v.projects !== 'object' || v.projects === null) return null;
    const projects: Record<string, ProjectValues> = {};
    for (const [k, vals] of Object.entries(v.projects as Record<string, unknown>)) {
      if (!vals || typeof vals !== 'object') continue;
      const clean: ProjectValues = {};
      for (const [m, n] of Object.entries(vals as Record<string, unknown>)) {
        if (typeof n === 'number' && Number.isFinite(n) && m in WATCHED) clean[m] = n;
      }
      projects[k] = clean;
    }
    return { savedAt: v.savedAt, projects };
  } catch {
    return null;
  }
}

export function daysBetween(then: number, now: number): number {
  return Math.max(0, Math.floor((now - then) / (24 * 60 * 60 * 1000)));
}
