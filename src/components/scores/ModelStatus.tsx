import { formatDate } from '@/lib/utils/formatting';
import type { Lang } from '@/lib/i18n';

/** Date from which model 1.0 is frozen (YYYY-MM-DD). */
export const FROZEN_SINCE = '2026-12-26';

/** Short notice next to the scores: since when the rules are fixed and how findings get in. */
export function ModelStatus({ lang, className = '' }: { lang: Lang; className?: string }) {
  const de = lang === 'de';
  return (
    <p className={`text-sm ${className}`}>
      <span className="inline-block border-l-2 border-[#e8b85a] pl-2 text-[#e8c477]">
        {de
          ? `Modell 1.0, fest seit ${formatDate(FROZEN_SINCE, lang)}. Funde werden gesammelt und kommen als Version 1.1 mit Datum und Begründung.`
          : `Model 1.0, frozen since ${formatDate(FROZEN_SINCE, lang)}. Findings are collected and will come as version 1.1 with date and reason.`}
      </span>
    </p>
  );
}
