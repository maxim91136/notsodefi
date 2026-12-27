import { formatDate } from '@/lib/utils/formatting';
import type { Lang } from '@/lib/i18n';

/** Date from which model 1.0 was frozen (YYYY-MM-DD). */
export const FROZEN_SINCE = '2026-12-26';
/** Date of the rules of model 1.2. */
export const RULES_DATE = '2026-12-27';

/** Short notice next to the scores: since when the rules are fixed and how findings get in. */
export function ModelStatus({ lang, className = '' }: { lang: Lang; className?: string }) {
  const de = lang === 'de';
  return (
    <p className={`text-sm ${className}`}>
      <span className="inline-block border-l-2 border-[#e8b85a] pl-2 text-[#e8c477]">
        {de
          ? `Modell 1.2, Regeln vom ${formatDate(RULES_DATE, lang)}. Funde werden gesammelt und kommen als nächste Version mit Datum und Begründung.`
          : `Model 1.2, rules of ${formatDate(RULES_DATE, lang)}. Findings are collected and will come as the next version with date and reason.`}
      </span>
    </p>
  );
}
