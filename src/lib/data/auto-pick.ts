/**
 * Measured values that feed the score (model v0.2), pure part.
 * data/auto-values.json is written by the daily history workflow (scripts/snapshot-history.mjs).
 * A value counts only while it is at most MAX_AGE_DAYS old; after that the hand-kept value is used again.
 */
export const MAX_AGE_DAYS = 14;

export interface AutoFile {
  version: number;
  date: string;
  values: Record<string, Record<string, number>>;
}

export function pickAuto(
  data: AutoFile,
  projectId: string,
  now: Date = new Date(),
): { values: Record<string, number>; date: string } | null {
  const v = data.values?.[projectId];
  if (!v || Object.keys(v).length === 0) return null;
  const measured = new Date(`${data.date}T00:00:00Z`);
  // A day that does not exist (30 February) or lies in the future is no measurement.
  if (Number.isNaN(measured.getTime()) || measured.toISOString().slice(0, 10) !== data.date) return null;
  const ageDays = (now.getTime() - measured.getTime()) / 86400000;
  if (ageDays < 0 || ageDays > MAX_AGE_DAYS) return null;
  return { values: v, date: data.date };
}
