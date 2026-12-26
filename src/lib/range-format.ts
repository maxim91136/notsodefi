/** How ranges and groups are written. No data in here, so client components can use it. */
import { fmt1, type Lang } from '@/lib/i18n';
import type { Group, Range } from '@/lib/framework/range';

export const fmtRange = (lang: Lang, r: Range) => `${fmt1(lang, r.low)}–${fmt1(lang, r.high)}`;
export const mid = (r: Range) => (r.low + r.high) / 2;

export const GROUP_NAME: Record<Group, { en: string; de: string }> = {
  front: { en: 'Front', de: 'Vorn' },
  middle: { en: 'Middle', de: 'Mittelfeld' },
  behind: { en: 'Behind', de: 'Dahinter' },
};

export const GROUP_RULE: Record<Group, { en: string; de: string }> = {
  front: { en: 'No network is clearly ahead.', de: 'Kein Netz liegt klar davor.' },
  middle: { en: 'Clearly behind the front group only.', de: 'Klar nur hinter der Spitze.' },
  behind: { en: 'Clearly behind at least one network of the middle group.', de: 'Klar hinter mindestens einem Netz im Mittelfeld.' },
};
