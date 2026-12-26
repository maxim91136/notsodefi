import Link from 'next/link';
import { Card, CardContent } from '@/components/ui';
import { Sparkline } from '@/components/data';
import { PROJECTS } from '@/lib/config/projects';
import { projects } from '@/lib/data/projects';
import { WATCHED, formatDelta, headlineChanges } from '@/lib/changes';
import { tr } from '@/lib/i18n/de-labels';
import { localePath, type Lang } from '@/lib/i18n';
import { changesByDay, formatMetricValue, historyDates, metricsFor, seriesFor, sourceChangeNote } from '@/lib/history';
import { formatDate } from '@/lib/utils/formatting';

export function HistoryView({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const dates = historyDates();
  const days = changesByDay().slice(0, 7);
  const rows = PROJECTS.map((cfg) => ({
    cfg,
    name: projects.find((p) => p.id === cfg.id)?.name ?? cfg.id,
    metrics: metricsFor(cfg.kvKey ?? ''),
  })).filter((r) => r.metrics.length > 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <h1 className="text-4xl font-bold mb-4">{de ? 'Verlauf' : 'History'}</h1>
      <p className="text-white/60 max-w-2xl mb-2">
        {de
          ? 'Neben den von Hand geprüften Kriterien des Dreier-DeFi-Scores misst diese Seite öffentliche Netzwerkzahlen. Einmal am Tag speichert sie die Werte, damit du siehst, in welche Richtung sich ein Netz bewegt: mehr oder weniger Nodes, mehr oder weniger Mining-Macht in wenigen Pools, mehr oder weniger Cloud-Hosting.'
          : 'Next to the hand-reviewed criteria of the Dreier DeFi Score, this site measures public network numbers. Once a day it saves them, so you can see which way a network is moving: more or fewer nodes, more or less mining power in a few pools, more or less cloud hosting.'}
      </p>
      <p className="max-w-2xl border-l-2 border-[#e8b85a] pl-3 mb-3 text-sm text-white/70">
        {de
          ? 'Modellwechsel: Seit Modell 1.0 (26. Dezember 2026, noch nicht eingefroren) steht der Dreier-DeFi-Score als Spanne. Die Netzwerkzahlen auf dieser Seite sind davon nicht betroffen. '
          : 'Model change: since model 1.0 (26 December 2026, not yet frozen) the Dreier DeFi Score is given as a range. The network figures on this page are not affected. '}
        <Link href={localePath(lang, '/methodology')} className="text-blue-400 hover:text-blue-300 underline">{de ? 'Methodik' : 'Methodology'}</Link>
      </p>
      <p className="text-sm text-white/40 mb-8">
        {dates.length > 0
          ? de
            ? `Erfasst seit ${formatDate(dates[0], 'de')}, bisher ${dates.length} ${dates.length === 1 ? 'Tag' : 'Tage'}.`
            : `Tracked since ${formatDate(dates[0], 'en')}, ${dates.length} ${dates.length === 1 ? 'day' : 'days'} so far.`
          : de ? 'Noch keine Daten.' : 'No data yet.'}{' '}
        <a href="/feed.xml" className="underline hover:text-white/70">{de ? 'Atom-Feed' : 'Atom feed'}</a>
        {' · '}
        <a href="/scores.json" className="underline hover:text-white/70">scores.json</a>
      </p>

      <section aria-labelledby="changes-heading" className="mb-10">
        <h2 id="changes-heading" className="text-sm font-mono uppercase tracking-wider text-white/60 mb-3">{de ? 'Letzte nennenswerte Änderungen' : 'Latest notable changes'}</h2>
        {days.length === 0 ? (
          <Card>
            <CardContent>
              <p className="text-sm text-white/60">{de ? 'Noch nichts zum Vergleichen. Sobald Daten von zwei Tagen vorliegen, erscheinen hier die nennenswerten Änderungen.' : 'Nothing to compare yet. As soon as there are two days of data, the notable changes appear here.'}</p>
            </CardContent>
          </Card>
        ) : (
          <ol className="safe divide-y divide-white/10 px-4 sm:px-6 wide-list">
            {days.map((day) => (
              <li key={day.date} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[8rem_1fr]">
                <span className="font-mono text-sm text-white/60">{formatDate(day.date, lang)}</span>
                <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm [&>li]:!mt-0">
                  {headlineChanges(day.changes).map((c) => {
                    const cfg = PROJECTS.find((p) => p.kvKey === c.projectKey);
                    return (
                      <li key={`${c.projectKey}:${c.metric}`} className="text-white/80">
                        {cfg && (
                          <Link href={localePath(lang, `/projects/${cfg.id}`)} className="mr-2 font-mono text-blue-400 hover:text-blue-300">
                            {cfg.symbol}
                          </Link>
                        )}
                        {tr(lang, c.label)} <span className="font-mono text-[#e8c477]">{formatDelta(c, lang)}</span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-labelledby="trends-heading">
        <h2 id="trends-heading" className="text-sm font-mono uppercase tracking-wider text-white/60 mb-3">{de ? 'Verlauf je Projekt' : 'Trends per project'}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rows.map(({ cfg, name, metrics }) => (
            <Card key={cfg.id}>
              <CardContent>
                <div className="flex items-baseline justify-between mb-2">
                  <Link href={localePath(lang, `/projects/${cfg.id}`)} className="font-semibold text-white hover:text-blue-300">{name}</Link>
                  <span className="font-mono text-xs text-white/40">{cfg.symbol}</span>
                </div>
                <ul className="space-y-2 wide-list">
                  {metrics.map((m) => {
                    const series = seriesFor(cfg.kvKey ?? '', m);
                    const last = series[series.length - 1];
                    return (
                      <li key={m} className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-white/60">{tr(lang, WATCHED[m].label)}</span>
                        <span className="flex items-center gap-3">
                          <span className="whitespace-nowrap font-mono">{formatMetricValue(m, last.value, lang, cfg.kvKey ?? '')}</span>
                          {series.length >= 2 ? (
                            <Sparkline points={series} width={90} height={24} label={de ? `${tr(lang, WATCHED[m].label)}, Verlauf` : `${WATCHED[m].label} trend`} />
                          ) : (
                            <span className="w-[90px] text-right text-xs text-white/30">{de ? 'neu' : 'new'}</span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                {sourceChangeNote(cfg.kvKey ?? '', lang) && <p className="mt-3 text-xs text-white/60">{sourceChangeNote(cfg.kvKey ?? '', lang)}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
