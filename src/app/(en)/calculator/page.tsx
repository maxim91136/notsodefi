'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, VaultDial } from '@/components/ui';
import { scoreGlow } from '@/components/ui/ScoreRing';
import {
  getAllCriteria,
  getCriteriaByCategory,
  calculateProjectScores,
  CATEGORIES,
} from '@/lib/framework';
import { getScoreTextColor } from '@/lib/utils';
import { useLang } from '@/components/layout/LangProvider';
import { CATEGORIES_DE, localizeCriterion } from '@/lib/i18n/de-framework';
import { fmt1, localePath, type Lang } from '@/lib/i18n';

export default function CalculatorPage() {
  const lang = useLang();
  const de = lang === 'de';
  const CAT = de ? CATEGORIES_DE : CATEGORIES;
  const [values, setValues] = useState<Record<string, number>>({});

  const chainCriteria = getCriteriaByCategory('chain');
  const controlCriteria = getCriteriaByCategory('control');
  const fairnessCriteria = getCriteriaByCategory('fairness');

  const handleChange = (id: string, value: number) => {
    setValues((prev) => ({ ...prev, [id]: value }));
  };

  const scores = calculateProjectScores(values);
  const hasAnyValue = Object.keys(values).length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <h1 className="text-4xl font-bold mb-4">{de ? 'Rechner für den Dreier-DeFi-Score' : 'Dreier DeFi Score Calculator'}</h1>
      <p className="text-white/60 max-w-2xl mb-8">
        {de
          ? 'Gib für jedes Kriterium den Rohwert ein und berechne den Dreier-DeFi-Score. Die Werte aktualisieren sich sofort.'
          : 'Enter raw values for each criterion to calculate the Dreier DeFi Score. Scores update in real time.'}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Input Forms */}
        <div className="lg:col-span-3 space-y-6">
          <CriteriaForm
            title="Chain Score"
            description={CAT.chain.description}
            lang={lang}
            criteria={chainCriteria}
            values={values}
            onChange={handleChange}
            color="blue"
          />
          <CriteriaForm
            title="Control Score"
            description={CAT.control.description}
            lang={lang}
            criteria={controlCriteria}
            values={values}
            onChange={handleChange}
            color="purple"
          />
          <CriteriaForm
            title="Fairness Score"
            description={CAT.fairness.description}
            lang={lang}
            criteria={fairnessCriteria}
            values={values}
            onChange={handleChange}
            color="green"
          />
        </div>

        {/* Handy: Ergebnis als feste Leiste unten, damit es beim Ausfüllen sichtbar bleibt */}
        {hasAnyValue && (
          <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-black/90 backdrop-blur px-4 py-3" aria-live="polite">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="font-mono text-white/70">{de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'}</span>
              <span className="text-white/50 text-xs">
                Chain {fmt1(lang, scores.chainScore)} · Control {fmt1(lang, scores.controlScore)} · Fairness {fmt1(lang, scores.fairnessScore)}
              </span>
              <span className={`font-mono text-xl font-semibold ${getScoreTextColor(scores.totalScore)}`}>{fmt1(lang, scores.totalScore)}</span>
            </div>
          </div>
        )}

        {/* Results Sidebar */}
        <div className="lg:col-span-1 pb-16 lg:pb-0">
          <div className="sticky top-24">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-white">{de ? 'Ergebnis' : 'Results'}</h2>
              </CardHeader>
              <CardContent className="space-y-6">
                {hasAnyValue ? (
                  <>
                    <div>
                      <VaultDial
                        value={fmt1(lang, scores.totalScore)}
                        caption={de ? 'Dein Tresor · /10' : 'Your vault · /10'}
                        label={`${de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'}: ${fmt1(lang, scores.totalScore)} ${de ? 'von' : 'out of'} 10`}
                        arc={scores.totalScore / 10}
                        arcColor={scoreGlow(scores.totalScore)}
                        detail="small"
                        className="max-w-[220px] mx-auto"
                      />
                      <p className="mt-3 text-center text-xs text-white/60">
                        {de
                          ? 'Eigene Einschätzung mit dem NotSoDeFi-Baukasten, keine Bewertung von NotSoDeFi.'
                          : 'Your own estimate with the NotSoDeFi toolkit, not a NotSoDeFi rating.'}
                      </p>
                    </div>
                    <div className="space-y-3">
                      <ScoreRow label="Chain" score={scores.chainScore} color="blue" lang={lang} />
                      <ScoreRow
                        label="Control"
                        score={scores.controlScore}
                        color="purple"
                        lang={lang}
                      />
                      <ScoreRow
                        label="Fairness"
                        score={scores.fairnessScore}
                        color="green"
                        lang={lang}
                      />
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <p className="text-xs text-white/40 text-center">
                        {de ? '0,4 × Chain + 0,4 × Control + 0,2 × Fairness' : '0.4 × Chain + 0.4 × Control + 0.2 × Fairness'}
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-white/40 text-center py-8">
                    {de ? 'Gib Werte ein, um den Dreier-DeFi-Score zu sehen' : 'Enter values to see the Dreier DeFi Score'}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function CriteriaForm({
  title,
  description,
  criteria,
  values,
  onChange,
  color,
  lang,
}: {
  lang: Lang;
  title: string;
  description: string;
  criteria: ReturnType<typeof getAllCriteria>;
  values: Record<string, number>;
  onChange: (id: string, value: number) => void;
  color: 'blue' | 'purple' | 'green';
}) {
  const de = lang === 'de';
  const borderColors = {
    blue: 'border-blue-500/30',
    purple: 'border-purple-500/30',
    green: 'border-yellow-500/30',
  };
  const textColors = {
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    green: 'text-yellow-400',
  };

  return (
    <Card className={borderColors[color]}>
      <CardHeader>
        <h2 className={`font-semibold ${textColors[color]}`}>{title}</h2>
        <p className="text-sm text-white/50">{description}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {criteria.map((base) => {
          const criterion = localizeCriterion(base, lang);
          return (
          <div key={criterion.id} className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-white/50 bg-white/5 px-2 py-0.5 rounded">
                {criterion.id}
              </span>
              <label htmlFor={`calc-${criterion.id}`} className="font-medium text-white">{criterion.name}</label>
            </div>
            <p className="text-sm text-white/50">{criterion.description}</p>
            <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
              <div className="relative flex-none">
                <input
                  id={`calc-${criterion.id}`}
                  inputMode="decimal"
                  type="number"
                  min="0"
                  max={criterion.mappings[criterion.mappings.length - 1]?.max ?? 100}
                  step="1"
                  value={values[criterion.id] ?? ''}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    if (!isNaN(val) && val >= 0) {
                      onChange(criterion.id, val);
                    } else if (e.target.value === '') {
                      onChange(criterion.id, 0);
                    }
                  }}
                  className={`w-24 px-3 py-2 bg-white/5 border rounded-lg text-white focus:outline-none ${
                    values[criterion.id] !== undefined && values[criterion.id] < 0
                      ? 'border-red-500/50 focus:border-red-500'
                      : 'border-white/10 focus:border-white/30'
                  }`}
                  placeholder={de ? 'Wert' : 'Value'}
                />
              </div>
              <ul className="flex-1 grid gap-1 text-xs text-white/45" aria-label={de ? 'Stufen' : 'Bands'}>
                {criterion.mappings.map((m, i) => {
                  const v = values[criterion.id];
                  const hit = v !== undefined && v >= m.min && v < m.max;
                  const sc = Array.isArray(m.score)
                    ? `${fmt1(lang, Math.min(...m.score))}–${fmt1(lang, Math.max(...m.score))}`
                    : fmt1(lang, m.score);
                  return (
                    <li key={i} className={`flex justify-between gap-3 rounded px-2 py-0.5 ${hit ? 'bg-white/10 text-white' : ''}`}>
                      <span>{m.label}</span>
                      <span className="font-mono tabular-nums flex-none">{sc}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

function ScoreRow({
  label,
  score,
  color,
  lang,
}: {
  lang: Lang;
  label: string;
  score: number;
  color: 'blue' | 'purple' | 'green';
}) {
  const textColors = {
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    green: 'text-yellow-400',
  };

  return (
    <div className="flex items-center justify-between">
      <span className={`text-sm ${textColors[color]}`}>{label}</span>
      <span className={`font-bold ${getScoreTextColor(score)}`}>
        {fmt1(lang, score)}
      </span>
    </div>
  );
}
