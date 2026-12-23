'use client';

import { useState } from 'react';
import { controlledShare, nakamotoCoefficient } from '@/lib/nakamoto';
import { useLang } from '@/components/layout/LangProvider';

interface Scenario {
  id: string;
  label: string;
  blurb: string;
  labelDe: string;
  blurbDe: string;
  shares: number[];
}

// Made-up numbers for teaching, not a real project.
const SCENARIOS: Scenario[] = [
  {
    id: 'concentrated',
    label: 'Concentrated network',
    blurb: 'A few big mining pools or validators hold most of the power.',
    labelDe: 'Konzentriertes Netz',
    blurbDe: 'Einige wenige große Mining-Pools oder Validatoren halten den Großteil der Macht.',
    shares: [30, 24, 18, 12, 8, 4, 3, 1],
  },
  {
    id: 'spread',
    label: 'Spread network',
    blurb: 'Power is spread over many similar-sized parties.',
    labelDe: 'Verteiltes Netz',
    blurbDe: 'Die Macht verteilt sich auf viele ähnlich große Beteiligte.',
    shares: [10, 10, 9, 9, 9, 8, 8, 8, 8, 7, 7, 7],
  },
];

export function NakamotoGame() {
  const de = useLang() === 'de';
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [taken, setTaken] = useState<ReadonlySet<number>>(new Set());
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const share = controlledShare(scenario.shares, taken);
  const won = share > 50;
  const best = nakamotoCoefficient(scenario.shares);

  const toggle = (i: number) => {
    const next = new Set(taken);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    setTaken(next);
  };
  const choose = (id: string) => {
    setScenarioId(id);
    setTaken(new Set());
  };

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label={de ? 'Szenario' : 'Scenario'}>
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => choose(s.id)}
            aria-pressed={s.id === scenarioId}
            className={`px-3 py-1.5 rounded-full border text-sm ${
              s.id === scenarioId ? 'bg-white text-black border-white' : 'bg-white/5 text-white/80 border-white/15 hover:bg-white/10'
            }`}
          >
            {de ? s.labelDe : s.label}
          </button>
        ))}
      </div>
      <p className="text-sm text-white/60 mb-4">{de ? scenario.blurbDe : scenario.blurb} {de ? 'Tippe einen Beteiligten an, um ihn zu übernehmen. Ziel: mehr als die Hälfte kontrollieren.' : 'Tap a party to take it over. Goal: control more than half.'}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {scenario.shares.map((s, i) => {
          const on = taken.has(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={on}
              className={`rounded-lg border px-3 py-2 text-left ${
                on ? 'border-red-400/60 bg-red-500/15' : 'border-white/15 bg-white/5 hover:bg-white/10'
              }`}
            >
              <span className="block text-xs text-white/50">{de ? 'Beteiligter' : 'Party'} {i + 1}</span>
              <span className="font-mono text-lg">{s}{de ? '\u00a0%' : '%'}</span>
            </button>
          );
        })}
      </div>

      <div className="mb-2 flex items-baseline justify-between text-sm">
        <span className="text-white/60">{de ? 'Du kontrollierst' : 'You control'}</span>
        <span className={`font-mono ${won ? 'text-red-400' : 'text-white'}`}>{share.toFixed(0)}{de ? '\u00a0%' : '%'}</span>
      </div>
      <div className="relative h-3 rounded bg-white/10" aria-hidden="true">
        <div className={`h-3 rounded ${won ? 'bg-red-500' : 'bg-white/60'}`} style={{ width: `${Math.min(100, share)}%` }} />
        <div className="absolute top-[-3px] h-[18px] w-px bg-white/70" style={{ left: '50%' }} />
      </div>

      <p className="mt-4 text-sm" role="status">
        {won ? (
          <>
            <strong className="text-red-300">
              {de
                ? `Mehrheit erreicht mit ${taken.size} ${taken.size === 1 ? 'Beteiligtem' : 'Beteiligten'}.`
                : `Majority reached with ${taken.size} ${taken.size === 1 ? 'party' : 'parties'}.`}
            </strong>{' '}
            {de
              ? taken.size === best
                ? `Das ist die kleinstmögliche Zahl, der Nakamoto-Koeffizient dieses Netzes: ${best}.`
                : `Die kleinstmögliche Zahl ist ${best} (die größten Beteiligten zuerst). Diese Zahl ist der Nakamoto-Koeffizient.`
              : taken.size === best
                ? `That is the smallest possible number, the Nakamoto coefficient of this network: ${best}.`
                : `The smallest possible number is ${best} (the biggest parties first). That number is the Nakamoto coefficient.`}
          </>
        ) : (
          <span className="text-white/50">
            {de
              ? `Noch keine Mehrheit. In diesem Netz lautet die Antwort ${best} ${best === 1 ? 'Beteiligter' : 'Beteiligte'}, aber finde sie am besten selbst.`
              : `Not yet a majority. In this network the answer is ${best} ${best === 1 ? 'party' : 'parties'}, but try to find it yourself.`}
          </span>
        )}
      </p>
    </div>
  );
}
