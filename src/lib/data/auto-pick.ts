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
  const ageDays = (now.getTime() - new Date(`${data.date}T00:00:00Z`).getTime()) / 86400000;
  if (!Number.isFinite(ageDays) || ageDays > MAX_AGE_DAYS) return null;
  return { values: v, date: data.date };
}
