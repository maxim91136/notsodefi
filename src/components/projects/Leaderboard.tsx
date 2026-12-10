import Link from 'next/link';
import { getProjectsByScore } from '@/lib/data';
import { getScoreTextColor } from '@/lib/utils';
import { localePath, type Lang } from '@/lib/i18n';

/** Home page ranking: every project with its total score, best first. */
export function Leaderboard({ lang = 'en' }: { lang?: Lang }) {
  const de = lang === 'de';
  const ranked = getProjectsByScore('totalScore', 'desc');
  return (
    <section aria-labelledby="ranking-heading" className="mb-12 max-w-3xl mx-auto">
      <div className="flex items-baseline justify-between mb-3">
        <h2 id="ranking-heading" className="text-sm font-mono uppercase tracking-wider text-white/60">{de ? 'Die Rangliste' : 'The ranking'}</h2>
        <Link href={localePath(lang, '/projects')} className="text-sm text-blue-400 hover:text-blue-300">{de ? 'Ganze Tabelle' : 'Full table'} &rarr;</Link>
      </div>
      <ol className="space-y-2">
        {ranked.map((p, i) => (
          <li key={p.id}>
            <Link
              href={localePath(lang, `/projects/${p.id}`)}
              className="block rounded-xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="w-5 text-right font-mono text-white/40">{i + 1}</span>
                <span className="flex-1 font-medium">
                  {p.name} <span className="font-mono text-sm text-white/40">{p.symbol}</span>
                  {p.scores.killSwitchActive && <span className="ml-2 text-xs text-amber-400/80">{de ? 'Kill-Switch' : 'kill switch'}</span>}
                </span>
                <span className={`font-mono text-lg ${getScoreTextColor(p.scores.totalScore)}`}>{p.scores.totalScore.toFixed(1)}</span>
              </div>
              <div className="mt-2 h-1.5 rounded bg-white/10" aria-hidden="true">
                <div
                  className="h-1.5 rounded"
                  style={{
                    width: `${Math.min(100, p.scores.totalScore * 10)}%`,
                    backgroundColor: p.scores.totalScore >= 7 ? '#3BB0AA' : p.scores.totalScore >= 4 ? '#F2B544' : '#EE6C2B',
                  }}
                />
              </div>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-white/40">{de ? 'Die Werte reichen von 0 bis 10. Bildungsanalyse, keine Anlageberatung.' : 'Scores run from 0 to 10. Educational analysis, not financial advice.'}</p>
    </section>
  );
}
