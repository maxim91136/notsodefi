import Link from 'next/link';
import { GROUPS, inGroup } from '@/lib/data/ranges';
import { GROUP_NAME, GROUP_RULE, fmtRange, mid } from '@/lib/range-format';
import { scoreGlow } from '@/components/ui/ScoreRing';
import { VaultDial } from '@/components/ui/VaultDial';
import { fmt1, localePath, type Lang } from '@/lib/i18n';

/**
 * The vault wall: every project is a vault, in three groups, by name within a group.
 * Each card links to the project page; the last card invites visitors to check their own coin.
 */
export function VaultWall({ lang = 'en' }: { lang?: Lang }) {
  const de = lang === 'de';
  return (
    <div className="mt-8 space-y-7">
      {GROUPS.map((group) => {
        const members = inGroup(group);
        if (members.length === 0) return null;
        return (
          <section key={group} aria-labelledby={`group-${group}`}>
            <div className="mb-2.5 flex flex-wrap items-baseline gap-x-3 border-b border-[#e8b85a]/30 pb-1.5">
              <h3 id={`group-${group}`} className="font-display text-[26px] leading-none text-[#e8b85a]">{GROUP_NAME[group][lang]}</h3>
              <span className="text-[13px] text-[#b9a684]">{GROUP_RULE[group][lang]}</span>
            </div>
            <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 wide-list">
      {members.map((p) => {
        const s = p.scores;
        return (
          <li key={p.id}>
            <Link
              href={localePath(lang, `/projects/${p.id}`)}
              className="safe group grid h-full items-center gap-1.5 px-2.5 pt-3.5 pb-2.5 text-center sm:grid-cols-[118px_1fr] sm:gap-4 sm:p-[18px] sm:text-left"
            >
              <VaultDial
                value=""
                label={`${p.name}: ${de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'} ${fmtRange(lang, p.range)} ${de ? 'von' : 'out of'} 10`}
                arc={p.range.low / 10}
                arcTo={p.range.high / 10}
                arcColor={scoreGlow(mid(p.range))}
                detail="small"
                className="max-w-[84px] mx-auto sm:max-w-none"
              />
              <span className="block">
                <span className="block font-mono text-[17px] sm:text-[20px] leading-tight text-[#f0c56c]">{fmtRange(lang, p.range)}</span>
                <span className="block font-display text-[20px] sm:text-[27px] leading-none text-[#f6ead2] ">{p.name}</span>
                <span className="block mt-0.5 font-mono text-[11px] text-[#b9a684]">
                  {p.symbol}
                  <span className="hidden sm:inline"> · {de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'}</span>
                </span>
                {s.killSwitchActive && <span className="block mt-1 text-xs text-amber-400/90">{de ? 'Kill-Switch' : 'kill switch'}</span>}
                <span className="hidden sm:grid mt-2.5 gap-[5px] font-mono text-[11px] text-[#b9a684]">
                  {([
                    ['Chain', s.chainScore],
                    ['Control', s.controlScore],
                    ['Fairness', s.fairnessScore],
                  ] as const).map(([k, v]) => (
                    <span key={k} className="grid grid-cols-[60px_1fr_28px] items-center gap-1.5">
                      {k}
                      <span className="relative h-1 rounded-sm bg-[#3a2c1a]">
                        <span className="absolute inset-y-0 left-0 rounded-sm bg-gradient-to-r from-[#f0c56c] to-[#b07a2c]" style={{ width: `${Math.min(100, v * 10)}%` }} />
                      </span>
                      <span className="text-right">{fmt1(lang, v)}</span>
                    </span>
                  ))}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
            </ul>
          </section>
        );
      })}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
      <div className="col-span-2 lg:col-span-1">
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
            <span className="hidden sm:block mt-2.5 text-[13px] text-[#d9c9a8]">{de ? '14 Kriterien, dieselbe Formel, Ergebnis sofort.' : '14 criteria, the same formula, result right away.'}</span>
          </span>
        </Link>
      </div>
      </div>
    </div>
  );
}
