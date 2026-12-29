'use client';

import Link from 'next/link';
import { projects } from '@/lib/data/projects';
import { evidenceFor, type Evidence } from '@/lib/data/evidence';
import { useLang } from '@/components/layout/LangProvider';
import { localePath } from '@/lib/i18n';
import { stand } from '@/lib/data/modell20';
import { fmtRange, mid } from '@/lib/range-format';
import { formatDate } from '@/lib/utils/formatting';
import { ModelStatus } from '@/components/scores/ModelStatus';

const link = 'text-blue-400 hover:text-blue-300 underline';

/** Every sentence on this page is the sourced reason of a criterion; nothing is written for this page alone. */
const ROWS = [
  { id: 'B5', en: 'Can one party stop or freeze it?', de: 'Kann es jemand allein anhalten oder sperren?' },
  { id: 'B1', en: 'Who stands behind it?', de: 'Wer steht dahinter?' },
  { id: 'B2', en: 'Who maintains the code?', de: 'Wer pflegt den Code?' },
];

export default function SPOFPage() {
  const lang = useLang();
  const de = lang === 'de';
  const range = stand();
  const list = [...projects].sort((a, b) => mid(range[b.id].heute) - mid(range[a.id].heute));
  // B5 is below 1 only where a single party can halt or freeze.
  const stoppable = list.filter((p) => (evidenceFor(p.id).B5.value ?? 10) < 1);

  const fact = (e: Evidence) => (
    <>
      <p className="text-gray-300">{e.why[lang]}</p>
      <p className="mt-1 text-xs text-white/55">
        {e.kind === 'assessed' ? (de ? 'Einschätzung' : 'Assessment') : de ? 'Belegt' : 'Documented'}, {de ? 'Stand' : 'as of'} {formatDate(e.asOf, lang)}.{' '}
        {e.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && ', '}
            <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>{s.label}</a>
          </span>
        ))}
      </p>
    </>
  );

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">{de ? 'Einzelne Ausfallpunkte' : 'Single points of failure'}</h1>
      <ModelStatus lang={lang} className="mb-4" />
      <p className="text-gray-400 mb-3">
        {de ? 'Hängt ein Netz an einer einzelnen Person, Firma oder Stelle?' : 'Does a network depend on a single person, company or body?'}
      </p>
      <p className="text-white/90 mb-8">
        {stoppable.length === 0
          ? de ? `Bei keinem der ${list.length} Netze kann eine einzelne Stelle das Netz anhalten oder Guthaben sperren. Abhängigkeiten gibt es trotzdem: bei den Menschen und Organisationen, die Code und Betrieb tragen.` : `In none of the ${list.length} networks can a single party stop the chain or freeze balances. Dependencies remain: the people and organizations who carry the code and the work.`
          : de ? `Eine einzelne Stelle kann anhalten oder sperren bei: ${stoppable.map((p) => p.name).join(', ')}.` : `A single party can stop or freeze: ${stoppable.map((p) => p.name).join(', ')}.`}
      </p>

      <ul className="space-y-4 wide-list">
        {list.map((p) => {
          const e = evidenceFor(p.id);
          return (
            <li key={p.id} className="rounded-lg border border-white/10 bg-black/20 p-4">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-xl font-bold">
                  <Link href={localePath(lang, `/projects/${p.id}`)} className="hover:text-blue-400">{p.name} <span className="text-gray-500">({p.symbol})</span></Link>
                </h2>
                <span className="font-mono whitespace-nowrap">{de ? 'Heute' : 'Today'} {fmtRange(lang, range[p.id].heute)}</span>
              </div>
              <dl className="mt-2 divide-y divide-white/10 text-sm">
                {ROWS.map((r) => (
                  <div key={r.id} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[1fr_1.618fr]">
                    <dt className="text-gray-400">{de ? r.de : r.en}</dt>
                    <dd>{fact(e[r.id])}</dd>
                  </div>
                ))}
              </dl>
            </li>
          );
        })}
      </ul>

      <p className="mt-8 text-center text-gray-500 text-sm">
        {de ? 'Du siehst etwas anders? ' : 'Disagree? '}
        <a href="https://github.com/maxim91136/notsodefi" target="_blank" rel="noopener noreferrer" className={link}>
          {de ? 'Korrekturen mit Belegen einreichen' : 'Submit corrections with evidence'}
        </a>
      </p>
    </div>
  );
}
