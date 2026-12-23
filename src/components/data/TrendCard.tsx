import { Card, CardContent, CardHeader } from '@/components/ui';
import { formatDate } from '@/lib/utils/formatting';
import { WATCHED } from '@/lib/changes';
import { formatMetricValue, historyDates, metricsFor, seriesFor, sourceChangeNote } from '@/lib/history';
import { Sparkline } from './Sparkline';
import { tr } from '@/lib/i18n/de-labels';
import type { Lang } from '@/lib/i18n';

/** Daily trend of the tracked network numbers of one project (needs the history file). */
export function TrendCard({ projectKey, lang = 'en' }: { projectKey: string; lang?: Lang }) {
  const de = lang === 'de';
  const metrics = metricsFor(projectKey);
  if (metrics.length === 0) return null;
  const dates = historyDates();
  const first = dates[0];
  const note = sourceChangeNote(projectKey, lang);

  return (
    <Card className="mb-8">
      <CardHeader>
        <h2 className="font-semibold text-white">{de ? 'Verlauf' : 'Trend'}</h2>
        <p className="text-sm text-white/50">
          {de ? 'Ein Wert pro Tag' : 'One value per day'}{first ? (de ? `, erfasst seit ${formatDate(first, lang)}` : `, tracked since ${formatDate(first, lang)}`) : ''}. {dates.length < 2 && (de ? 'Diagramme erscheinen, sobald Daten von zwei Tagen vorliegen. Schau morgen wieder vorbei.' : 'Charts appear once there are two days of data. Check back tomorrow.')}
        </p>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-white/10 wide-list">
          {metrics.map((m) => {
            const series = seriesFor(projectKey, m);
            const last = series[series.length - 1];
            const firstPoint = series[0];
            return (
              <li key={m} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-white/80">{tr(lang, WATCHED[m].label)}</p>
                  <p className="font-mono text-lg">{formatMetricValue(m, last.value, lang, projectKey)}</p>
                </div>
                {series.length >= 2 ? (
                  <div className="text-right">
                    <Sparkline points={series} label={`${tr(lang, WATCHED[m].label)}, ${formatDate(firstPoint.date, lang)} ${de ? 'bis' : 'to'} ${formatDate(last.date, lang)}`} />
                    <p className="text-xs text-white/40">
                      {formatMetricValue(m, firstPoint.value, lang, projectKey)} → {formatMetricValue(m, last.value, lang, projectKey)}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-white/40">{de ? 'Erfassung seit' : 'tracking started'} {formatDate(firstPoint.date, lang)}</p>
                )}
              </li>
            );
          })}
        </ul>
        {note && <p className="mt-3 text-xs text-white/60">{note}</p>}
      </CardContent>
    </Card>
  );
}
