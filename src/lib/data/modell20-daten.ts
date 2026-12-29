/** The data of model 2.0 with today's measurements: what the figures are calculated from. */
import calculation from '@/lib/model20/daten.json';
import { autoValues } from './auto-values';

/**
 * Bitcoin's pool figures (A1, A2) stay at the fixed state: their second reading, the shared block templates,
 * is not measured daily. Every other measured value replaces the fixed one, as long as it is at most 14 days old.
 */
const FIXED: Record<string, readonly string[]> = { bitcoin: ['A1', 'A2'] };

export function daten(now?: Date): typeof calculation {
  const data = structuredClone(calculation);
  for (const p of data.projects) {
    const measured = autoValues(p.id, now)?.values ?? {};
    for (const c of p.criteria as { id: string; value: number | null }[]) {
      if (c.id in measured && !FIXED[p.id]?.includes(c.id)) c.value = measured[c.id];
    }
  }
  return data;
}
