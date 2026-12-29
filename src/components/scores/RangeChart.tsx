import Link from 'next/link';
import { byRange, lead } from '@/lib/data/ranges';
import { nachHeute } from '@/lib/data/modell20';
import { ModelStatus } from './ModelStatus';
import { fmtRange } from '@/lib/range-format';
import { localePath, type Lang } from '@/lib/i18n';

const pct = (n: number, lang: Lang) => n.toLocaleString(lang === 'de' ? 'de-DE' : 'en-US', { maximumFractionDigits: 1 });

/** "Only Bitcoin is clearly ahead of all others", with the share of runs, as long as the numbers say so. */
export function leadSentence(lang: Lang): string {
  const l = lead();
  const de = lang === 'de';
  if (!l) return de ? 'Kein Netz liegt klar vor allen anderen.' : 'No network is clearly ahead of all others.';
  const name = byRange().find((p) => p.id === l.id)!.name;
  const share = pct(Math.floor(l.first * 1000) / 10, lang);
  return de
    ? `Nur ${name} liegt klar vor allen anderen: in ${share}\u00a0% der Durchläufe vor jedem einzelnen.`
    : `Only ${name} is clearly ahead of all others: ahead of every one of them in ${share}% of the runs.`;
}

/** All ranges as bars on one scale from 0 to 10. Where bars overlap, the order says little. */
export function RangeChart({ lang, highlight }: { lang: Lang; highlight?: string }) {
  const de = lang === 'de';
  return (
    <figure className="mb-6">
      {!highlight && <ModelStatus lang={lang} className="mb-3" />}
      <ul className="wide-list space-y-1.5">
        {nachHeute().map((p) => {
          const on = !highlight || highlight === p.id;
          return (
            <li key={p.id} className="!mt-0 !max-w-none">
              <Link
                href={localePath(lang, `/projects/${p.id}`)}
                aria-current={highlight === p.id ? 'page' : undefined}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 py-0.5 sm:grid-cols-[9.5rem_1fr_5rem]"
              >
                <span className={`text-sm group-hover:text-blue-300 ${on ? 'text-white' : 'text-white/55'}`}>{p.name}</span>
                <span className={`text-right font-mono text-sm sm:order-3 ${on ? 'text-[#f0c56c]' : 'text-white/55'}`}>{fmtRange(lang, p.stand.heute)}</span>
                <span className="relative col-span-2 h-2 rounded-sm bg-white/10 sm:order-2 sm:col-span-1" aria-hidden="true">
                  <span
                    className={`absolute inset-y-0 rounded-sm ${on ? 'bg-gradient-to-r from-[#f0c56c] to-[#b07a2c]' : 'bg-white/30'}`}
                    style={{ left: `${p.stand.heute.low * 10}%`, width: `${(p.stand.heute.high - p.stand.heute.low) * 10}%` }}
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-1 flex justify-between font-mono text-[11px] text-white/45 sm:ml-[10.25rem] sm:mr-[5.75rem]" aria-hidden="true">
        <span>0</span><span>5</span><span>10</span>
      </div>
      <figcaption className="mt-2 text-sm text-white/65">
        {de ? 'Die Balken zeigen „Heute“. Wo sie sich überlappen, sagt die Reihenfolge wenig.' : 'The bars show “Today”. Where they overlap, the order says little.'}
      </figcaption>
    </figure>
  );
}
