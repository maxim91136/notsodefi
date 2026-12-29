import Link from 'next/link';
import { nachHeute } from '@/lib/data/modell20';
import { RangeChart } from '@/components/scores/RangeChart';
import { fmtRange, mid } from '@/lib/range-format';
import { scoreGlow } from '@/components/ui/ScoreRing';
import { VaultDial } from '@/components/ui/VaultDial';
import { localePath, type Lang } from '@/lib/i18n';
import { ConsensusChip, ConsensusLegend } from './Consensus';

/**
 * The vault wall: every project is a vault, ordered by the middle of its range; above them all ranges on one scale.
 * Each card links to the project page; the last card invites visitors to check their own coin.
 */
export function VaultWall({ lang = 'en' }: { lang?: Lang }) {
  const de = lang === 'de';
  return (
    <div className="mt-6 space-y-6">
      <RangeChart lang={lang} />
      <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 wide-list">
      {nachHeute().map((p) => {
        const s = p.stand;
        const werte = [
          [de ? 'Heute' : 'Today', s.heute, fmtRange(lang, s.heute)],
          [de ? 'Start (max. 9)' : 'Launch (max. 9)', s.start, fmtRange(lang, s.start)],
          [de ? 'Regeltreue' : 'Rule fidelity', s.regelAlle, fmtRange(lang, s.regelAlle)],
        ] as const;
        return (
          <li key={p.id}>
            <Link
              href={localePath(lang, `/projects/${p.id}`)}
              className="safe group grid h-full items-center gap-1.5 px-2.5 pt-3.5 pb-2.5 text-center sm:grid-cols-[118px_1fr] sm:gap-4 sm:p-[18px] sm:text-left"
            >
              <VaultDial
                value=""
                label={`${p.name}, ${de ? 'Heute' : 'Today'}: ${fmtRange(lang, s.heute)} ${de ? 'von' : 'out of'} 10`}
                arc={s.heute.low / 10}
                arcTo={s.heute.high / 10}
                arcColor={scoreGlow(mid(s.heute))}
                detail="small"
                className="max-w-[84px] mx-auto sm:max-w-none"
              />
              <span className="block">
                <span className="block font-display text-[20px] sm:text-[27px] leading-none text-[#f6ead2] ">{p.name}</span>
                <span className="block mt-0.5 font-mono text-[11px] text-[#b9a684]">
                  {p.symbol}
                </span>
                <span className="block mt-1.5"><ConsensusChip type={p.consensusType} /></span>
                <span className="grid mt-2.5 gap-1.5 font-mono text-[11px] text-[#b9a684] text-left">
                  {werte.map(([k, r, text]) => (
                    <span key={k} className="grid gap-0.5">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-2">
                        {k}
                        <span className="text-[14px] sm:text-[15px] whitespace-nowrap text-[#f0c56c]">{text}</span>
                      </span>
                      <span className="relative h-1 rounded-sm bg-[#3a2c1a]" aria-hidden="true">
                        <span className="absolute inset-y-0 left-0 rounded-sm bg-gradient-to-r from-[#f0c56c] to-[#b07a2c]" style={{ width: `${Math.min(100, r.low * 10)}%` }} />
                        <span className="absolute inset-y-0 rounded-sm bg-[#f0c56c]/40" style={{ left: `${r.low * 10}%`, width: `${(r.high - r.low) * 10}%` }} />
                      </span>
                    </span>
                  ))}
                  <span className="flex flex-wrap items-baseline justify-between gap-x-2 text-[10px] sm:text-[11px]">
                    {de ? 'Regeltreue, letzte 10 Jahre' : 'Rule fidelity, last 10 years'}
                    <span className="whitespace-nowrap">{fmtRange(lang, s.regelZehn)}</span>
                  </span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
        <li className="col-span-2 lg:col-span-1">
          <Link
          href={localePath(lang, '/calculator')}
          className="safe safe-mine grid h-full items-center gap-1.5 px-2.5 pt-3.5 pb-2.5 text-center sm:grid-cols-[118px_1fr] sm:gap-4 sm:p-[18px] sm:text-left"
        >
          <svg viewBox="0 0 640 640" className="w-full max-w-[84px] mx-auto sm:max-w-none" aria-hidden="true">
            <circle cx="320" cy="320" r="300" fill="none" stroke="#8a6a35" strokeWidth="10" strokeDasharray="30 22" />
            <text x="320" y="410" textAnchor="middle" fontFamily="var(--font-display)" fontSize="260" fontWeight="400" fill="#e8b85a">+</text>
          </svg>
          <span className="block">
            <span className="block font-display text-[20px] sm:text-[27px] leading-none text-[#e8b85a]">{de ? 'Dein Coin' : 'Your coin'}</span>
            <span className="block mt-0.5 font-mono text-[11px] text-[#b9a684]">{de ? 'Nicht dabei? Selbst prüfen' : 'Not listed? Check it yourself'}</span>
            <span className="hidden sm:block mt-2.5 text-[13px] text-[#d9c9a8]">{de ? 'Dieselbe Rechnung, Ergebnis sofort.' : 'The same calculation, result right away.'}</span>
          </span>
        </Link>
        </li>
      </ul>
      <ConsensusLegend lang={lang} />
    </div>
  );
}
