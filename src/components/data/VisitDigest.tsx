'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useAllMetrics } from '@/hooks';
import { useLang } from '@/components/layout/LangProvider';
import { tr } from '@/lib/i18n/de-labels';
import { LOCALE_TAG, localePath, type Lang } from '@/lib/i18n';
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

function formatValue(c: Change, lang: Lang): string {
  const dec = (n: number) => (lang === 'de' ? String(n).replace('.', ',') : String(n));
  const pct = lang === 'de' ? '\u00a0%' : '%';
  if (c.kind === 'percent') return `${dec(Math.round(c.from * 10) / 10)}${pct} → ${dec(Math.round(c.to * 10) / 10)}${pct}`;
  if (c.kind === 'count') return `${Math.round(c.from).toLocaleString(LOCALE_TAG[lang])} → ${Math.round(c.to).toLocaleString(LOCALE_TAG[lang])}`;
  return '';
}

/**
 * "Since your last visit": the browser remembers the last metrics it saw (localStorage, never sent anywhere)
 * and shows what moved when the visitor comes back.
 */
export function VisitDigest() {
  const lang = useLang();
  const de = lang === 'de';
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

  const since = (days: number) =>
    de
      ? days === 0 ? 'heute früher' : days === 1 ? 'gestern' : `vor ${days} Tagen`
      : days === 0 ? 'earlier today' : days === 1 ? 'yesterday' : `${days} days ago`;

  return (
    <section aria-labelledby="digest-heading" className="mb-12 max-w-3xl mx-auto rounded-xl bg-white/5 border border-white/10 p-6">
      <h2 id="digest-heading" className="text-sm font-mono uppercase tracking-wider text-white/60 mb-3">
        {de ? 'Seit deinem letzten Besuch' : 'Since your last visit'}
      </h2>

      {view.state === 'first' && (
        <p className="text-white/70 text-sm">
          {de
            ? 'Willkommen. Dein Browser merkt sich jetzt die heutigen Netzwerkzahlen. Komm später wieder, dann zeigt dieser Kasten, was sich geändert hat: Nodes, Anteile der Mining-Pools, Cloud-Hosting und mehr.'
            : <>Welcome. Your browser now remembers today&rsquo;s network numbers. Come back later and this box shows what changed: nodes, mining pool shares, cloud hosting and more.</>}
        </p>
      )}

      {view.state === 'quiet' && (
        <p className="text-white/70 text-sm">
          {de
            ? `Seit deinem letzten Besuch (${since(view.days)}) hat sich nichts Nennenswertes bewegt. Die beobachteten Zahlen sind stabil.`
            : `Nothing notable moved since your last visit (${since(view.days)}). The tracked numbers are stable.`}
        </p>
      )}

      {view.state === 'changes' && (
        <>
          <p className="text-white/50 text-xs mb-3">{de ? `Verglichen mit deinem letzten Besuch (${since(view.days)}).` : `Compared with your last visit (${since(view.days)}).`}</p>
          <ul className="divide-y divide-white/10">
            {view.changes.slice(0, MAX_SHOWN).map((c) => {
              const p = describeProject(c.projectKey);
              const up = c.delta > 0;
              return (
                <li key={`${c.projectKey}:${c.metric}`} className="py-2 flex items-baseline justify-between gap-4 text-sm">
                  <span className="text-white/80">
                    {p ? (
                      <Link href={localePath(lang, `/projects/${p.id}`)} className="text-blue-400 hover:text-blue-300 font-mono mr-2">
                        {p.symbol}
                      </Link>
                    ) : null}
                    {tr(lang, c.label)}
                    {formatValue(c, lang) && <span className="text-white/40 ml-2">{formatValue(c, lang)}</span>}
                  </span>
                  <span className={`font-mono ${up ? 'text-emerald-400' : 'text-amber-400'}`}>{formatDelta(c, lang)}</span>
                </li>
              );
            })}
          </ul>
          {view.changes.length > MAX_SHOWN && (
            <p className="text-white/40 text-xs mt-2">+ {view.changes.length - MAX_SHOWN} {de ? 'weitere kleine Änderungen' : 'more small changes'}</p>
          )}
        </>
      )}

      <p className="text-white/30 text-xs mt-4">
        {de ? 'Nur in diesem Browser gespeichert.' : 'Stored only in this browser.'}{' '}
        <button type="button" onClick={forget} className="underline hover:text-white/60">
          {de ? 'Vergessen' : 'Forget it'}
        </button>
      </p>
    </section>
  );
}
