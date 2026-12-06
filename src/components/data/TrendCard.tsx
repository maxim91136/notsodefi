import { Card, CardContent, CardHeader } from '@/components/ui';
import { WATCHED } from '@/lib/changes';
import { formatMetricValue, historyDates, metricsFor, seriesFor } from '@/lib/history';
import { Sparkline } from './Sparkline';

/** Daily trend of the tracked network numbers of one project (needs the history file). */
export function TrendCard({ projectKey }: { projectKey: string }) {
  const metrics = metricsFor(projectKey);
  if (metrics.length === 0) return null;
  const dates = historyDates();
  const first = dates[0];

  return (
    <Card className="mb-8">
      <CardHeader>
        <h2 className="font-semibold text-white">Trend</h2>
        <p className="text-sm text-white/50">
          One value per day{first ? `, tracked since ${first}` : ''}. {dates.length < 2 && 'Charts appear once there are two days of data. Check back tomorrow.'}
        </p>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-white/10">
          {metrics.map((m) => {
            const series = seriesFor(projectKey, m);
            const last = series[series.length - 1];
            const firstPoint = series[0];
            return (
              <li key={m} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-white/80">{WATCHED[m].label}</p>
                  <p className="font-mono text-lg">{formatMetricValue(m, last.value)}</p>
                </div>
                {series.length >= 2 ? (
                  <div className="text-right">
                    <Sparkline points={series} label={`${WATCHED[m].label}, ${firstPoint.date} to ${last.date}`} />
                    <p className="text-xs text-white/40">
                      {formatMetricValue(m, firstPoint.value)} → {formatMetricValue(m, last.value)}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-white/40">tracking started {firstPoint.date}</p>
                )}
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
