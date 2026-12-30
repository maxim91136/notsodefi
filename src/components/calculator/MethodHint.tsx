'use client';

import { useState } from 'react';
import Link from 'next/link';
import { localePath, type Lang } from '@/lib/i18n';
import { securityOf } from '@/lib/data/coin-names';
import type { SecurityKind } from '@/lib/data/coin-security';

type Method = SecurityKind | 'unsure';
/** The buttons for a coin that is not on the list. */
const CHOICES: Method[] = ['pow', 'pos', 'other', 'token', 'unsure'];

const HINTS: Record<Method, { label: [string, string]; lines: [string, string][] }> = {
  pow: {
    label: ['Proof of work', 'Proof of Work'],
    lines: [
      ['A1 and A2: count mining pools by their share of the blocks of about seven days. A1 is the smallest number above half.', 'A1 und A2: Zähle Mining-Pools nach ihrem Anteil an den Blöcken von rund sieben Tagen. A1 ist die kleinste Zahl über der Hälfte.'],
      ['B6: count planned rule changes and interventions since launch.', 'B6: Zähle geplante Regeländerungen und Eingriffe seit dem Start.'],
    ],
  },
  pos: {
    label: ['Proof of stake', 'Proof of Stake'],
    lines: [
      ['A1 and A2: count staking providers by stake, not validator slots. A1 is the smallest number above half; write down the number above one third as well.', 'A1 und A2: Zähle Staking-Anbieter nach Stake, nicht Validator-Plätze. A1 ist die kleinste Zahl über der Hälfte; notiere auch die Zahl über einem Drittel.'],
      ['Stake that belongs to no known provider: note its share. The value counts the attributed part.', 'Stake ohne bekannten Anbieter: Notiere den Anteil. Der Wert zählt den zugeordneten Teil.'],
      ['B6: rule changes by vote count like hard forks if they bind all operators.', 'B6: Regeländerungen per Abstimmung zählen wie Hard Forks, wenn sie alle Betreiber binden.'],
    ],
  },
  other: {
    label: ['Something else or a hybrid', 'Anderes oder Mischform'],
    lines: [
      ['The method has a counting rule for mining pools and staking providers only. Here count the operators who decide on blocks, say how you counted, and treat A1 and A2 as unsure.', 'Eine Zählregel hat die Methode nur für Mining-Pools und Staking-Anbieter. Zähle hier die Betreiber, die über Blöcke entscheiden, schreib dazu, wie du gezählt hast, und behandle A1 und A2 als unsicher.'],
      ['B6: rule changes count like hard forks if they bind all operators.', 'B6: Regeländerungen zählen wie Hard Forks, wenn sie alle Betreiber binden.'],
    ],
  },
  layer2: {
    label: ['Layer 2', 'Layer 2'],
    lines: [
      ['The method has no counting rule of its own for a layer 2. For A1 to A5 say whether you mean the layer 2 itself or the chain underneath, and treat them as unsure.', 'Für eine Layer 2 hat die Methode keine eigene Zählregel. Schreib bei A1 bis A5 dazu, ob du die Layer 2 selbst oder die Chain darunter meinst, und behandle die Werte als unsicher.'],
      ['B1 to B5, C3 and the launch questions mean the project itself; B6 counts its upgrades.', 'B1 bis B5, C3 und die Fragen zum Start meinen das Projekt selbst; B6 zählt seine Upgrades.'],
    ],
  },
  both: {
    label: ['Token and own chain', 'Token und eigene Chain'],
    lines: [
      ['Say which of the two you rate. For the own chain A1 and A2 count staking providers by stake; for the token A1 to A5 describe the chain underneath.', 'Schreib dazu, was von beidem du bewertest. Bei der eigenen Chain zählen A1 und A2 Staking-Anbieter nach Stake; beim Token beschreiben A1 bis A5 die Chain darunter.'],
    ],
  },
  unsure: {
    label: ['Not sure', 'Weiß ich nicht'],
    lines: [
      ['Copy the AI prompt below: it asks the AI to find out first. Check the source it names.', 'Kopier den KI-Prompt unten: Er lässt die KI das zuerst klären. Prüf die Quelle, die sie nennt.'],
    ],
  },
  token: {
    label: ['Token without own chain', 'Token ohne eigene Chain'],
    lines: [
      ['A1 to A5 describe the chain underneath. Say so next to your result.', 'A1 bis A5 beschreiben die Chain darunter. Sag das zu deinem Ergebnis dazu.'],
      ['B1 to B5, C3 and the launch questions mean the project itself: above all, who can pause, freeze or upgrade the contracts.', 'B1 bis B5, C3 und die Fragen zum Start meinen das Projekt selbst: vor allem, wer die Verträge anhalten, einfrieren oder austauschen kann.'],
      ['B6 counts the upgrades of the protocol.', 'B6 zählt die Upgrades des Protokolls.'],
    ],
  },
};

/** What is counted depends on how a network is secured. Listed coins bring that along. Only a hint, it changes no number. */
export function MethodHint({ lang, coin }: { lang: Lang; coin: string }) {
  const i = lang === 'de' ? 1 : 0;
  const [chosen, setChosen] = useState<Method | null>(null);
  const known = securityOf(coin);
  const method = known ? known.kind : chosen;
  return (
    <div className="mb-6 rounded-sm border border-white/15 p-4">
      {known ? (
        <p className="text-sm text-white" role="status">
          <span className="block font-semibold">{[`How ${coin} is secured`, `So ist ${coin} gesichert`][i]}</span>
          <span className="mt-1 block text-base text-[#ffe2a0]">{known.label[lang]}</span>
          <a href={known.source} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-xs text-blue-400 underline hover:text-blue-300">
            {[`Source, read on 30 December 2026: ${new URL(known.source).hostname}`, `Quelle, gelesen am 30.12.2026: ${new URL(known.source).hostname}`][i]}
          </a>
        </p>
      ) : (
        <>
          <p id="method-question" className="text-sm font-semibold text-white">{['First: how is it secured?', 'Zuerst: Wie ist es gesichert?'][i]}</p>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="method-question">
            {CHOICES.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={chosen === m}
                onClick={() => setChosen(chosen === m ? null : m)}
                className={`min-h-11 rounded-sm border px-3 text-sm ${chosen === m ? 'border-[#e8b85a] bg-[#e8b85a]/10 text-[#ffe2a0]' : 'border-white/20 text-white/80'}`}
              >
                {HINTS[m].label[i]}
              </button>
            ))}
          </div>
        </>
      )}
      {method && (
        <>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/80">
            {HINTS[method].lines.map((l) => <li key={l[0]}>{l[i]}</li>)}
          </ul>
          <p className="mt-2 text-xs text-white/60">
            {['Also worth noting, not scored: what a node costs and what it takes to help decide. ', 'Auch wichtig, ohne Note: was eine Node kostet und was es zum Mitbestimmen braucht. '][i]}
            <Link href={localePath(lang, '/keys')} className="text-blue-400 underline hover:text-blue-300">{['The rated networks as an example', 'Die bewerteten Netze als Beispiel'][i]}</Link>
          </p>
        </>
      )}
    </div>
  );
}
