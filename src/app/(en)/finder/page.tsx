'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui';
import { projects } from '@/lib/data/projects';
import { useLang } from '@/components/layout/LangProvider';
import { fmt1, localePath } from '@/lib/i18n';
import { DEFAULT_WEIGHTS, PRESETS, normalizeWeights, rankProjects, type Weights } from '@/lib/finder';

const SLIDERS: { key: keyof Weights; label: string; hint: string; labelDe: string; hintDe: string; color: string }[] = [
  { key: 'chain', label: 'Network', hint: 'Nodes, miners or validators, client diversity', labelDe: 'Netzwerk', hintDe: 'Nodes, Miner oder Validatoren, Client-Vielfalt', color: 'accent-blue-400' },
  { key: 'control', label: 'Control', hint: 'Who can change, stop or steer the project', labelDe: 'Kontrolle', hintDe: 'Wer das Projekt ändern, stoppen oder steuern kann', color: 'accent-purple-400' },
  { key: 'fairness', label: 'Fair launch', hint: 'Premine, token concentration, governance', labelDe: 'Fairer Start', hintDe: 'Premine, Token-Konzentration, Governance', color: 'accent-green-400' },
];

export default function FinderPage() {
  const lang = useLang();
  const de = lang === 'de';
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const normalized = normalizeWeights(weights);
  const ranked = useMemo(() => rankProjects(projects, weights), [weights]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link href={localePath(lang, '/')} className="text-blue-400 hover:text-blue-300 text-sm">
          &larr; {de ? 'Startseite' : 'Home'}
        </Link>
      </div>

      <h1 className="text-4xl font-bold mb-4">Finder</h1>
      <p className="text-white/60 max-w-2xl mb-8">
        {de
          ? 'Welches Projekt passt zu dem, was dir wichtig ist? Bewege die Regler, und die Rangliste ändert sich. Das ist deine persönliche Sicht auf dieselben Kriterien. Die offizielle Wertung und ihre Gewichte bleiben auf den Projektseiten unverändert. Keine Anlageberatung.'
          : 'Which project fits what you care about? Move the sliders and the ranking changes. This is your personal view of the same criteria. The official score and its weights stay as they are on the project pages. Not financial advice.'}
      </p>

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
                <span className="font-mono text-sm text-white/60">{Math.round(normalized[s.key] * 100)} %</span>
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

      <ol className="space-y-2" aria-label={de ? 'Rangliste' : 'Ranking'}>
        {ranked.map((r) => {
          const move = r.officialRank - r.rank;
          return (
            <li key={r.project.id} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="w-6 text-right font-mono text-white/40">{r.rank}</span>
                <Link href={localePath(lang, `/projects/${r.project.id}`)} className="flex-1 font-medium text-white hover:text-blue-300">
                  {r.project.name} <span className="text-white/40 text-sm font-mono">{r.project.symbol}</span>
                </Link>
                {move !== 0 && (
                  <span className={`text-xs font-mono ${move > 0 ? 'text-emerald-400' : 'text-amber-400'}`} title={de ? 'Plätze im Vergleich zur offiziellen Rangliste' : 'Places compared with the official ranking'}>
                    {move > 0 ? '▲' : '▼'} {Math.abs(move)}
                  </span>
                )}
                <span className="w-12 text-right font-mono text-lg">{fmt1(lang, r.score)}</span>
              </div>
              <div className="mt-2 h-1.5 rounded bg-white/10" aria-hidden="true">
                <div className="h-1.5 rounded bg-white/60" style={{ width: `${Math.min(100, r.score * 10)}%` }} />
              </div>
              {r.project.scores.killSwitchActive && (
                <p className="mt-1 text-xs text-amber-400/80">{de ? 'Admin-Kill-Switch: auf 1,0 begrenzt, egal welche Gewichte.' : 'Admin kill switch: capped at 1.0 whatever the weights.'}</p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
