/** One number style for all network metrics. Without the history data, so client components can use it. */
import { WATCHED } from '@/lib/changes';

/** Quellen, die eine Rate schon in einer größeren Einheit liefern (Kaspa: PH/s, siehe fetchers/kaspa.ts). */
const RATE_SCALE: Record<string, number> = { 'kaspa:hashrate': 1e15 };

export function formatMetricValue(metric: string, value: number, lang: 'en' | 'de' = 'en', projectKey = ''): string {
  const kind = WATCHED[metric]?.kind;
  value *= RATE_SCALE[`${projectKey}:${metric}`] ?? 1;
  const dec = (t: string) => (lang === 'de' ? t.replace('.', ',') : t);
  if (kind === 'percent') return dec(`${Math.round(value * 10) / 10}`) + (lang === 'de' ? '\u00a0%' : '%');
  if (kind === 'rate') {
    const hs = metric.startsWith('hashrate') ? 'H/s' : '';
    const units = [
      [1e18, 'E'],
      [1e15, 'P'],
      [1e12, 'T'],
      [1e9, 'G'],
      [1e6, 'M'],
      [1e3, 'k'],
    ] as const;
    for (const [size, sym] of units) if (Math.abs(value) >= size) return `${dec((value / size).toFixed(2))}\u00a0${sym}${hs}`;
    return `${dec(value.toFixed(2))}${hs ? `\u00a0${hs}` : ''}`;
  }
  return Math.round(value).toLocaleString(lang === 'de' ? 'de-DE' : 'en-US');
}
