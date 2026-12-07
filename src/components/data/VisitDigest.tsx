'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useAllMetrics } from '@/hooks';
import { PROJECTS } from '@/lib/config/projects';
import {
  Change,
  daysBetween,
  diffSnapshots,
  formatDelta,
  parseSnapshot,
  pickWatched,
  shouldSave,
  Snapshot,
} from '@/lib/changes';

const STORAGE_KEY = 'nsd:snapshot:v1';
const MAX_SHOWN = 6;

type View =
  | { state: 'loading' }
  | { state: 'first' }
  | { state: 'quiet'; days: number }
  | { state: 'changes'; days: number; changes: Change[] };

function readStorage(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStorage(value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage blocked (private mode etc.): the feature simply stays quiet.
  }
}

// The snapshot is read once per page load. Saving a newer one later does not change what this page view compares against.
const pageLoadedAt = typeof window !== 'undefined' ? Date.now() : 0;
let baseline: Snapshot | null | undefined;

function getBaseline(): Snapshot | null | undefined {
  if (baseline === undefined) baseline = parseSnapshot(readStorage());
  return baseline;
}
const subscribeBaseline = () => () => {};
const getServerBaseline = (): undefined => undefined;

function describeProject(projectKey: string) {
  const p = PROJECTS.find((x) => x.kvKey === projectKey);
  return p ? { id: p.id, symbol: p.symbol } : null;
}

function formatValue(c: Change): string {
  if (c.kind === 'percent') return `${Math.round(c.from * 10) / 10} % → ${Math.round(c.to * 10) / 10} %`;
  if (c.kind === 'count') return `${Math.round(c.from).toLocaleString('en-US')} → ${Math.round(c.to).toLocaleString('en-US')}`;
  return '';
}

/**
 * "Since your last visit": the browser remembers the last metrics it saw (localStorage, never sent anywhere)
 * and shows what moved when the visitor comes back.
 */
export function VisitDigest() {
  const { data } = useAllMetrics();
  const prev = useSyncExternalStore(subscribeBaseline, getBaseline, getServerBaseline);
  const [forgotten, setForgotten] = useState(false);
  const next = useMemo(() => (data?.metrics ? pickWatched(data.metrics) : null), [data]);

  useEffect(() => {
    if (prev === undefined || !next || Object.keys(next).length === 0) return;
    if (shouldSave(prev, pageLoadedAt)) writeStorage(JSON.stringify({ savedAt: pageLoadedAt, projects: next }));
  }, [prev, next]);

  const view = useMemo<View>(() => {
    if (prev === undefined || !next || Object.keys(next).length === 0) return { state: 'loading' };
    if (!prev) return { state: 'first' };
    const changes = diffSnapshots(prev.projects, next);
    const days = daysBetween(prev.savedAt, pageLoadedAt);
    return changes.length > 0 ? { state: 'changes', days, changes } : { state: 'quiet', days };
  }, [prev, next]);

  if (forgotten || view.state === 'loading') return null;

  const forget = () => {
    writeStorage(null);
    setForgotten(true);
  };

  const since = (days: number) => (days === 0 ? 'earlier today' : days === 1 ? 'yesterday' : `${days} days ago`);

  return (
    <section aria-labelledby="digest-heading" className="mb-12 max-w-3xl mx-auto rounded-xl bg-white/5 border border-white/10 p-6">
      <h2 id="digest-heading" className="text-sm font-mono uppercase tracking-wider text-white/60 mb-3">
        Since your last visit
      </h2>

      {view.state === 'first' && (
        <p className="text-white/70 text-sm">
          Welcome. Your browser now remembers today&rsquo;s network numbers. Come back later and this box shows what changed:
          nodes, mining pool shares, cloud hosting and more.
        </p>
      )}

      {view.state === 'quiet' && (
        <p className="text-white/70 text-sm">
          Nothing notable moved since your last visit ({since(view.days)}). The tracked numbers are stable.
        </p>
      )}

      {view.state === 'changes' && (
        <>
          <p className="text-white/50 text-xs mb-3">Compared with your last visit ({since(view.days)}).</p>
          <ul className="divide-y divide-white/10">
            {view.changes.slice(0, MAX_SHOWN).map((c) => {
              const p = describeProject(c.projectKey);
              const up = c.delta > 0;
              return (
                <li key={`${c.projectKey}:${c.metric}`} className="py-2 flex items-baseline justify-between gap-4 text-sm">
                  <span className="text-white/80">
                    {p ? (
                      <Link href={`/projects/${p.id}`} className="text-blue-400 hover:text-blue-300 font-mono mr-2">
                        {p.symbol}
                      </Link>
                    ) : null}
                    {c.label}
                    {formatValue(c) && <span className="text-white/40 ml-2">{formatValue(c)}</span>}
                  </span>
                  <span className={`font-mono ${up ? 'text-emerald-400' : 'text-amber-400'}`}>{formatDelta(c)}</span>
                </li>
              );
            })}
          </ul>
          {view.changes.length > MAX_SHOWN && (
            <p className="text-white/40 text-xs mt-2">+ {view.changes.length - MAX_SHOWN} more small changes</p>
          )}
        </>
      )}

      <p className="text-white/30 text-xs mt-4">
        Stored only in this browser.{' '}
        <button type="button" onClick={forget} className="underline hover:text-white/60">
          Forget it
        </button>
      </p>
    </section>
  );
}
