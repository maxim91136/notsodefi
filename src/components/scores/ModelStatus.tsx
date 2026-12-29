import { formatDate } from '@/lib/utils/formatting';
import type { Lang } from '@/lib/i18n';

/** Date from which model 1.0 was frozen (YYYY-MM-DD). */
export const FROZEN_SINCE = '2026-12-26';
/** Date of the rules of model 2.0. */
export const RULES_DATE = '2026-12-29';

/** Short notice next to the scores: since when the rules are fixed and how findings get in. */
export function ModelStatus({ lang, className = '' }: { lang: Lang; className?: string }) {
  const de = lang === 'de';
  return (
    <p className={`text-sm ${className}`}>
      <span className="inline-block border-l-2 border-[#e8b85a] pl-2 text-[#e8c477]">
        {de
          ? 'Modell 2.0 seit 29. Dez. 2026. Mit 1.3 nicht direkt vergleichbar.'
          : 'Model 2.0 since 29 Dec 2026. Not directly comparable with 1.3.'}
      </span>
    </p>
  );
}
