/** How ranges are written. No data in here, so client components can use it. */
import { fmt1, type Lang } from '@/lib/i18n';
import type { Range } from '@/lib/framework/range';

export const fmtRange = (lang: Lang, r: Range) => (r.low === r.high ? fmt1(lang, r.low) : `${fmt1(lang, r.low)}–${fmt1(lang, r.high)}`);
export const mid = (r: Range) => (r.low + r.high) / 2;
