/** Daily history of the public network numbers (data/history.json, written once a day by the `history` workflow). */
import raw from '../../data/history.json';
import { WATCHED, diffSnapshots, type Change } from '@/lib/changes';

export { formatMetricValue } from '@/lib/metric-format';

export interface HistoryFile {
  version: number;
  days: Record<string, Record<string, Record<string, number>>>;
}

export interface Point {
  date: string;
  value: number;
}

export const history: HistoryFile = raw as HistoryFile;

export function historyDates(h: HistoryFile = history): string[] {
  return Object.keys(h.days).sort();
}

/** All values of one metric of one project, oldest first. */
export function seriesFor(projectKey: string, metric: string, h: HistoryFile = history): Point[] {
  const out: Point[] = [];
  for (const date of historyDates(h)) {
    const v = h.days[date]?.[projectKey]?.[metric];
    if (typeof v === 'number' && Number.isFinite(v)) out.push({ date, value: v });
  }
  return out;
}

/** Metrics that have at least one value for the project, in the order of WATCHED. */
export function metricsFor(projectKey: string, h: HistoryFile = history): string[] {
  const seen = new Set<string>();
  for (const date of historyDates(h)) {
    for (const m of Object.keys(h.days[date]?.[projectKey] ?? {})) seen.add(m);
  }
  return Object.keys(WATCHED).filter((m) => seen.has(m));
}

/** Breaks in a series that come from a new data source, not from the network. Shown next to the chart. */
const SOURCE_CHANGES: Record<string, { en: string; de: string }> = {
  bitcoin: {
    en: 'The jump in the mining pool figures on Dec 12, 2026 comes from the new source (mempool.space), not from the network.',
    de: 'Der Sprung bei den Mining-Pool-Zahlen am 12. Dezember 2026 kommt von der neuen Quelle (mempool.space), nicht vom Netz.',
  },
};

export function sourceChangeNote(projectKey: string, lang: 'en' | 'de'): string | undefined {
  return SOURCE_CHANGES[projectKey]?.[lang];
}

export interface DayChanges {
  date: string;
  changes: Change[];
}

/** Notable changes from each day to the next, newest day first. */
export function changesByDay(h: HistoryFile = history): DayChanges[] {
  const dates = historyDates(h);
  const out: DayChanges[] = [];
  for (let i = 1; i < dates.length; i++) {
    const changes = diffSnapshots(h.days[dates[i - 1]], h.days[dates[i]]);
    if (changes.length > 0) out.push({ date: dates[i], changes });
  }
  return out.reverse();
}
