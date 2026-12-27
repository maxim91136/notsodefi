import { Criterion, CriterionScore } from '@/lib/framework';
import type { Evidence } from '@/lib/data/evidence';
import { getScoreTextColor, getScoreBgColor } from '@/lib/utils';
import { formatDate } from '@/lib/utils/formatting';
import { localizeCriterion } from '@/lib/i18n/de-framework';
import { unitOf } from '@/lib/calculator';
import { fmt1, type Lang } from '@/lib/i18n';
import { KIND, BASIS } from './EvidenceBar';
import { basisOf } from '@/lib/data/evidence/types';

interface CriterionRowProps {
  criterion: Criterion;
  score?: CriterionScore;
  evidence?: Evidence;
  lang: Lang;
}

/** The measured value in words, e.g. "79 % held by the top 5"; judgements say so instead of showing their input points. */
function valueLine(id: string, e: Evidence, lang: Lang): string {
  if (e.bounds) return `${e.bounds.map((n) => n.toLocaleString(lang === 'de' ? 'de-DE' : 'en-US')).join(' / ')} ${unitOf(id, lang)} (${lang === 'de' ? 'belegte Grenzen' : 'documented bounds'})`;
  if (e.value === null) return KIND[e.kind][lang];
  if (e.kind === 'assessed' && !id.startsWith('A') && id.startsWith('B')) return `${e.value.toLocaleString(lang === 'de' ? 'de-DE' : 'en-US')} ${lang === 'de' ? 'von 10 Punkten' : 'of 10 points'}`;
  if (id === 'B5' || id === 'B6') return `${KIND.documented[lang]}: ${lang === 'de' ? 'Wert' : 'value'} ${e.value.toLocaleString(lang === 'de' ? 'de-DE' : 'en-US')}`;
  let unit = unitOf(id, lang);
  if (id === 'A3' && e.value === 1) unit = lang === 'de' ? 'unabhängiger Client' : 'independent client';
  if (id === 'A1' && e.value === 1) unit = lang === 'de' ? 'Beteiligter' : 'party';
  return `${e.value.toLocaleString(lang === 'de' ? 'de-DE' : 'en-US')}${unit.startsWith('%') ? (lang === 'de' ? '\u00a0' : '') : ' '}${unit}`;
}

/** One criterion: name, value and score; opens to reason, sources and date. Native <details>, so it works without JavaScript. */
export function CriterionRow({ criterion: base, score, evidence, lang }: CriterionRowProps) {
  const de = lang === 'de';
  const criterion = localizeCriterion(base, lang);
  const value = score?.score ?? null;

  return (
    <details className="group border-b border-white/10 last:border-0">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-2.5 lg:px-6 hover:bg-white/5 [&::-webkit-details-marker]:hidden">
        <span className="w-7 flex-none font-mono text-sm text-white/60">{criterion.id}</span>
        <span className="min-w-0 flex-1">
          <h4 className="text-[15px] font-medium leading-snug text-white">{criterion.name}</h4>
          {evidence && <span className="block text-sm leading-snug text-white/70">{valueLine(criterion.id, evidence, lang) !== BASIS[basisOf(criterion.id, evidence)][lang] && valueLine(criterion.id, evidence, lang)}{evidence.secondHand && (de ? ', Sekundärquelle' : ', secondary source')}</span>}
          {evidence && (
            <span className="mt-0.5 flex items-center gap-1.5 text-xs text-white/55">
              <span aria-hidden="true" className={`h-2 w-2 rounded-[1px] ${BASIS[basisOf(criterion.id, evidence)].dot}`} />
              {BASIS[basisOf(criterion.id, evidence)][lang]}
            </span>
          )}
        </span>
        {value === null ? (
          <span className="flex-none rounded-sm bg-white/5 px-2.5 py-0.5 font-mono text-white/60">{evidence?.kind === 'unknown' ? '?' : '–'}</span>
        ) : (
          <span className={`flex-none rounded-sm px-2.5 py-0.5 font-mono font-bold ${getScoreBgColor(value)} ${getScoreTextColor(value)}`}>{fmt1(lang, value)}</span>
        )}
        <span aria-hidden="true" className="w-3 flex-none text-center font-mono text-[#e8b85a] transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="space-y-2.5 pb-5 pl-14 pr-4 text-sm lg:px-6">
        {evidence && (
          <>
            <p className="text-[15px] leading-relaxed text-white/90">{evidence.why[lang]}</p>
            {evidence.secondHand && (
              <p className="text-white/80">
                <strong className="font-medium text-[#e8a07a]">{de ? 'Sekundärquelle.' : 'Secondary source.'}</strong> {evidence.secondHand[lang]}
              </p>
            )}
            <p className="text-white/70">
              {BASIS[basisOf(criterion.id, evidence)][lang]}{evidence.kind === 'dated' && ` (${KIND.dated[lang]})`}, {de ? 'Stand' : 'as of'} {formatDate(evidence.asOf, lang)}
              {evidence.sources.length > 0 && (
                <>
                  {'. '}
                  {evidence.sources.length > 1 ? (de ? 'Quellen: ' : 'Sources: ') : de ? 'Quelle: ' : 'Source: '}
                  {evidence.sources.map((s, i) => (
                    <span key={s.url}>
                      {i > 0 && ', '}
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">{s.label}</a>
                    </span>
                  ))}
                </>
              )}
            </p>
          </>
        )}
        <p className="border-l-2 border-white/20 pl-3 text-white/60">{criterion.description}</p>
      </div>
    </details>
  );
}
