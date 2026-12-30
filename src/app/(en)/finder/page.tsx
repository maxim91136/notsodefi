'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui';
import { projects } from '@/lib/data/projects';
import { useLang } from '@/components/layout/LangProvider';
import { localePath } from '@/lib/i18n';
import { stand } from '@/lib/data/modell20';
import { fmtRange, mid } from '@/lib/range-format';
import { ModelStatus } from '@/components/scores/ModelStatus';

type Part = 'heute' | 'start' | 'regel';
type Weights = Record<Part, number>;

const SLIDERS: { key: Part; label: string; hint: string; labelDe: string; hintDe: string }[] = [
  { key: 'heute', label: 'Today', hint: 'Who can steer the running network', labelDe: 'Heute', hintDe: 'Wer das laufende Netz steuern kann' },
  { key: 'start', label: 'Launch', hint: 'Lead of the creators at the start', labelDe: 'Start', hintDe: 'Vorsprung der Macher am Start' },
  { key: 'regel', label: 'Rule fidelity', hint: 'Interventions and rule changes', labelDe: 'Regeltreue', hintDe: 'Eingriffe und Regeländerungen' },
];

const EQUAL: Weights = { heute: 0.5, start: 0.5, regel: 0.5 };
const PRESETS: { id: string; label: string; de: string; weights: Weights }[] = [
  { id: 'equal', label: 'All equal', de: 'Alle gleich', weights: EQUAL },
  { id: 'today', label: 'Today first', de: 'Heute zuerst', weights: { heute: 0.7, start: 0.15, regel: 0.15 } },
  { id: 'launch', label: 'Fair launch', de: 'Fairer Start', weights: { heute: 0.2, start: 0.6, regel: 0.2 } },
  { id: 'rules', label: 'Rules first', de: 'Regeltreue zuerst', weights: { heute: 0.2, start: 0.2, regel: 0.6 } },
];

/** Shares that add up to 1; with all sliders at zero everything counts the same. */
function share(w: Weights): Weights {
  const sum = w.heute + w.start + w.regel;
  const x = sum > 0 ? w : EQUAL;
  const n = sum > 0 ? sum : 3;
  return { heute: x.heute / n, start: x.start / n, regel: x.regel / n };
}

export default function FinderPage() {
  const lang = useLang();
  const de = lang === 'de';
  const [weights, setWeights] = useState<Weights>(EQUAL);
  const normalized = share(weights);
  const ranked = useMemo(() => {
    const w = share(weights);
    const figures = stand();
    const mix = (id: string, edge: 'low' | 'high') =>
      Math.round((w.heute * figures[id].heute[edge] + w.start * figures[id].start[edge] + w.regel * figures[id].regelAlle[edge]) * 10) / 10;
    return projects
      .map((project) => ({ project, range: { low: mix(project.id, 'low'), high: mix(project.id, 'high') } }))
      .sort((a, b) => mid(b.range) - mid(a.range) || a.project.name.localeCompare(b.project.name));
  }, [weights]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <h1 className="text-4xl font-bold mb-4">Finder</h1>
      <p className="text-white/60 max-w-2xl mb-8">
        {de
          ? 'Welches Projekt passt zu dem, was dir wichtig ist? Beweg die Regler: Heute, Start und Regeltreue werden nach deinen Gewichten gemischt. Das ist deine persönliche Sicht und keine Note von NotSoDeFi, die Seite selbst zählt die drei Angaben nicht zusammen. Keine Anlageberatung.'
          : 'Which project fits what you care about? Move the sliders: Today, Launch and Rule fidelity are mixed by your weights. This is your personal view and not a score by NotSoDeFi, which does not add the three up. Not financial advice.'}
      </p>

      <ModelStatus lang={lang} className="mb-6" />

      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label={de ? 'Voreinstellungen' : 'Presets'}>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setWeights(p.weights)}
            className="px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-sm text-white/80 hover:bg-white/10"
          >
            {de ? p.de : p.label}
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
                className="w-full accent-[#e8b85a]"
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
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-white/50">{de ? 'Geordnet nach der Mitte der Spanne. Unter- und Obergrenze sind jeweils das gewichtete Mittel der Grenzen aus den drei Angaben.' : 'Ordered by the middle of the range. Its edges are the weighted mean of the edges of the three figures.'}</p>
    </div>
  );
}
