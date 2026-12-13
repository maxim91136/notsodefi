import Link from 'next/link';
import { getProjectsByScore } from '@/lib/data';
import { getScoreTextColor } from '@/lib/utils';
import { scoreGlow } from '@/components/ui/ScoreRing';
import { fmt1, localePath, type Lang } from '@/lib/i18n';

/** Home page ranking: every project with its total score, best first. */
export function Leaderboard({ lang = 'en' }: { lang?: Lang }) {
  const de = lang === 'de';
  const ranked = getProjectsByScore('totalScore', 'desc');
  return (
    <section aria-labelledby="ranking-heading" className="mb-8">
      <div className="flex items-baseline justify-between mb-3">
        <h2 id="ranking-heading" className="text-sm font-mono uppercase tracking-[0.18em] text-white/70">{de ? 'Rangliste nach Dreier-DeFi-Score' : 'Ranking by Dreier DeFi Score'}</h2>
        <Link href={localePath(lang, '/projects')} className="text-sm text-blue-400 hover:text-blue-300">{de ? 'Ganze Tabelle' : 'Full table'} &rarr;</Link>
      </div>
      <ol className="border-t border-white/15 [&_li]:max-w-none">
        {ranked.map((p, i) => (
          <li key={p.id} className="border-b border-white/10">
            <Link
              href={localePath(lang, `/projects/${p.id}`)}
              className="group grid grid-cols-[1.75rem_1fr_auto] items-center gap-x-4 gap-y-1.5 py-3.5 px-1 hover:bg-white/[0.04] transition-colors"
            >
              <span className="font-mono text-sm text-white/55">{i + 1}</span>
              <span className="font-medium">
                {p.name} <span className="font-mono text-sm text-white/55">{p.symbol}</span>
                {p.scores.killSwitchActive && <span className="ml-2 text-xs text-amber-400/90">{de ? 'Kill-Switch' : 'kill switch'}</span>}
              </span>
              <span className={`font-[family-name:var(--font-display)] text-3xl font-bold tabular-nums ${getScoreTextColor(p.scores.totalScore)}`}>{fmt1(lang, p.scores.totalScore)}</span>
              <span aria-hidden="true" />
              <span className="col-span-2 h-1 rounded-full bg-white/10" aria-hidden="true">
                <span
                  className="block h-1 rounded-full"
                  style={{
                    width: `${Math.min(100, p.scores.totalScore * 10)}%`,
                    backgroundColor: scoreGlow(p.scores.totalScore),
                    boxShadow: `0 0 10px ${scoreGlow(p.scores.totalScore)}`,
                  }}
                />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-white/40">{de ? 'Dreier-DeFi-Score von 0 bis 10. Bildungsanalyse, keine Anlageberatung.' : 'Dreier DeFi Score from 0 to 10. Educational analysis, not financial advice.'}</p>
    </section>
  );
}
