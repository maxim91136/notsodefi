import { formatDate } from '@/lib/utils/formatting';
import type { Lang } from '@/lib/i18n';

/** Date from which model 1.0 is frozen (YYYY-MM-DD). Null as long as it is being worked on. */
export const FROZEN_SINCE: string | null = null;

/** Short notice next to the scores: whether rules and scores can still change. */
export function ModelStatus({ lang, className = '' }: { lang: Lang; className?: string }) {
  const de = lang === 'de';
  return (
    <p className={`text-sm ${className}`}>
      <span className="inline-block border-l-2 border-[#e8b85a] pl-2 text-[#e8c477]">
        {FROZEN_SINCE
          ? `${de ? 'Modell 1.0, fest seit' : 'Model 1.0, frozen since'} ${formatDate(FROZEN_SINCE, lang)}`
          : de ? 'Modell in Arbeit: Regeln und Noten können sich noch ändern.' : 'Model in progress: rules and scores can still change.'}
      </span>
    </p>
  );
}
