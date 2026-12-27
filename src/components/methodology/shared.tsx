import type { ScoreMapping } from '@/lib/framework';
import type { Lang } from '@/lib/i18n';

export const link = 'text-blue-400 hover:text-blue-300 underline underline-offset-2';

export const num = (lang: Lang, x: number) => x.toLocaleString(lang === 'de' ? 'de-DE' : 'en-US', { maximumFractionDigits: 2 });

export interface Band {
  from: number;
  below: number | null;
  points: number[];
}

export const bandsOf = (mappings: ScoreMapping[]): Band[] =>
  [...mappings]
    .sort((a, b) => a.min - b.min)
    .map((m) => ({ from: m.min, below: Number.isFinite(m.max) ? m.max : null, points: ([] as number[]).concat(m.score) }));

/** "From value to points", in the words of one language. A band without an upper end has one number. */
export function BandTable({ lang, bands, unit }: { lang: Lang; bands: Band[]; unit?: string }) {
  const de = lang === 'de';
  const n = (x: number) => num(lang, x);
  return (
    <table className="w-full max-w-md text-sm">
      <thead>
        <tr className="border-b border-white/20 text-white/60">
          <th className="py-1 pr-4 text-left font-normal">{de ? 'Wert' : 'Value'}{unit ? ` (${unit})` : ''}</th>
          <th className="py-1 text-right font-normal">{de ? 'Punkte' : 'Points'}</th>
        </tr>
      </thead>
      <tbody>
        {bands.map((b) => {
          const [first, last = first] = b.points;
          return (
            <tr key={b.from} className="border-b border-white/10">
              <td className="py-1 pr-4">
                {b.below === null ? (de ? `ab ${n(b.from)}` : `${n(b.from)} and more`) : b.below === 101 ? (de ? `${n(b.from)} bis 100` : `${n(b.from)} to 100`) : de ? `${n(b.from)} bis unter ${n(b.below)}` : `${n(b.from)} to below ${n(b.below)}`}
              </td>
              <td className="py-1 text-right font-mono">{first === last || b.below === null ? n(first) : de ? `${n(first)} bis ${n(last)}` : `${n(first)} to ${n(last)}`}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
