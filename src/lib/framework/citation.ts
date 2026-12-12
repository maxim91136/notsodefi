// How to credit the Dreier-DeFi-Score (CC BY 4.0, see LICENSE-METHODOLOGY). One place for every page and the AI prompt.
import type { Lang } from '@/lib/i18n';

export const SCORE_NAME = 'Dreier-DeFi-Score';
export const SCORE_NAME_EN = 'Dreier DeFi Score';
export const AUTHOR = 'Steve Dreier (Dreier Labs)';
export const LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/';

/** Citation line to copy, in the reader's language. */
export function citation(lang: Lang): string {
  return lang === 'de'
    ? `${SCORE_NAME} von ${AUTHOR}, https://notsodefi.com/de/methodology, CC BY 4.0`
    : `${SCORE_NAME_EN} by ${AUTHOR}, https://notsodefi.com/methodology, CC BY 4.0`;
}
