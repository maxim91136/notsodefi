'use client';

import { useDeferredValue, useMemo, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui';
import { projects } from '@/lib/data/projects';
import { useLang } from '@/components/layout/LangProvider';
import { localePath } from '@/lib/i18n';
import { rangesForWeights, ratings } from '@/lib/data/ranges';
import { fmtRange, mid } from '@/lib/range-format';
import { ModelStatus } from '@/components/scores/ModelStatus';
import { DEFAULT_WEIGHTS, PRESETS, normalizeWeights, isOfficial, type Weights } from '@/lib/finder';

const SLIDERS: { key: keyof Weights; label: string; hint: string; labelDe: string; hintDe: string; color: string }[] = [
  { key: 'chain', label: 'Network', hint: 'Nodes, miners or validators, client diversity', labelDe: 'Netzwerk', hintDe: 'Nodes, Miner oder Validatoren, Client-Vielfalt', color: 'accent-[#e8b85a]' },
  { key: 'control', label: 'Control', hint: 'Who can change, stop or steer the project', labelDe: 'Kontrolle', hintDe: 'Wer das Projekt ändern, stoppen oder steuern kann', color: 'accent-[#e8b85a]' },
  { key: 'fairness', label: 'Fair launch', hint: 'Premine, token concentration, governance', labelDe: 'Fairer Start', hintDe: 'Premine, Token-Konzentration, Governance', color: 'accent-[#e8b85a]' },
];

export default function FinderPage() {
  const lang = useLang();
  const de = lang === 'de';
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const normalized = normalizeWeights(weights);
  const deferred = useDeferredValue(weights);
  const ranked = useMemo(() => {
    const w = normalizeWeights(deferred);
    // The official mix shows exactly the published ranges; own weights replace the varied weights.
    const ranges = isOfficial(w) ? ratings() : rangesForWeights(w);
    return projects
      .map((project) => ({ project, range: ranges[project.id] }))
      .sort((a, b) => mid(b.range) - mid(a.range) || a.project.name.localeCompare(b.project.name));
  }, [deferred]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <h1 className="text-4xl font-bold mb-4">Finder</h1>
      <p className="text-white/60 max-w-2xl mb-8">
        {de
          ? 'Welches Projekt passt zu dem, was dir wichtig ist? Bewege die Regler, und die Spannen verschieben sich. Das ist deine persönliche Sicht auf dieselben Kriterien. Der offizielle Dreier-DeFi-Score und seine Gewichte bleiben auf den Projektseiten unverändert. Keine Anlageberatung.'
          : 'Which project fits what you care about? Move the sliders and the ranges shift. This is your personal view of the same criteria. The official Dreier DeFi Score and its weights stay as they are on the project pages. Not financial advice.'}
      </p>

      <ModelStatus lang={lang} className="mb-6" />

      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label={de ? 'Voreinstellungen' : 'Presets'}>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            title={de && p.de ? p.de.description : p.description}
            onClick={() => setWeights(p.weights)}
            className="px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-sm text-white/80 hover:bg-white/10"
          >
            {de && p.de ? p.de.label : p.label}
          </button>
        ))}
      </div>

      <Card className="mb-8">
        <CardContent className="space-y-5">
          {SLIDERS.map((s) => (
            <div key={s.key}>
              <div className="flex items-baseline justify-between mb-1">
                <label htmlFor={`w-${s.key}`} className="font-medium text-white/90">
                  {de ? s.labelDe : s.label}
                </label>
                <span className="font-mono text-sm text-white/60">{Math.round(normalized[s.key] * 100)}{de ? '\u00a0%' : '%'}</span>
              </div>
              <input
                id={`w-${s.key}`}
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round(weights[s.key] * 100)}
                onChange={(e) => setWeights({ ...weights, [s.key]: Number(e.target.value) / 100 })}
                className={`w-full ${s.color}`}
              />
              <p className="text-xs text-white/40">{de ? s.hintDe : s.hint}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <ul className="space-y-2 wide-list" aria-label={de ? 'Spannen nach deinen Gewichten' : 'Ranges by your weights'}>
        {ranked.map((r) => (
          <li key={r.project.id} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <div className="flex items-center gap-3">
              <Link href={localePath(lang, `/projects/${r.project.id}`)} className="flex-1 font-medium text-white hover:text-blue-300">
                {r.project.name} <span className="text-white/40 text-sm font-mono">{r.project.symbol}</span>
              </Link>
              <span className="font-mono text-lg whitespace-nowrap">{fmtRange(lang, r.range)}</span>
            </div>
            <div className="relative mt-2 h-1.5 rounded bg-white/10" aria-hidden="true">
              <div className="absolute inset-y-0 rounded bg-gradient-to-r from-[#f0c56c] to-[#b07a2c]" style={{ left: `${r.range.low * 10}%`, width: `${(r.range.high - r.range.low) * 10}%` }} />
            </div>
            {r.project.scores.killSwitchActive && (
              <p className="mt-1 text-xs text-amber-400/80">{de ? 'Admin-Kill-Switch: auf 1,0 begrenzt, egal welche Gewichte.' : 'Admin kill switch: capped at 1.0 whatever the weights.'}</p>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-white/50">{de ? 'Geordnet nach der Mitte der Spanne. Bei eigenen Gewichten 4.000 Durchläufe.' : 'Ordered by the middle of the range. With own weights 4,000 runs.'}</p>
    </div>
  );
}
