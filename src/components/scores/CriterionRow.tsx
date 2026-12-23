'use client';

import { Criterion, CriterionScore } from '@/lib/framework';
import { getScoreTextColor, getScoreBgColor } from '@/lib/utils';
import { useLang } from '@/components/layout/LangProvider';
import { localizeCriterion } from '@/lib/i18n/de-framework';
import { fmt1 } from '@/lib/i18n';

interface CriterionRowProps {
  criterion: Criterion;
  score?: CriterionScore;
}

/** One criterion: name and score; opens to the description. Native <details>, so keyboard and screen readers know it. */
export function CriterionRow({ criterion: base, score }: CriterionRowProps) {
  const lang = useLang();
  const de = lang === 'de';
  const criterion = localizeCriterion(base, lang);
  const value = score?.score ?? null;

  return (
    <details className="group border-b border-white/10 last:border-0">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-1 py-2.5 hover:bg-white/5 [&::-webkit-details-marker]:hidden">
        <span className="w-7 flex-none font-mono text-sm text-white/60">{criterion.id}</span>
        <h3 className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-white">{criterion.name}</h3>
        {value === null ? (
          <span className="flex-none rounded-sm bg-white/5 px-2.5 py-0.5 font-mono text-white/60">{de ? 'k. A.' : 'N/A'}</span>
        ) : (
          <span className={`flex-none rounded-sm px-2.5 py-0.5 font-mono font-bold ${getScoreBgColor(value)} ${getScoreTextColor(value)}`}>{fmt1(lang, value)}</span>
        )}
        <span aria-hidden="true" className="w-3 flex-none text-center font-mono text-[#e8b85a] transition-transform group-open:rotate-45">+</span>
      </summary>
      <p className="pb-4 pl-11 pr-1 text-sm text-white/70">{criterion.description}</p>
    </details>
  );
}
