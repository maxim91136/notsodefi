/**
 * Formatting Utilities
 */

/** Format score to 1 decimal place */
export function formatScore(score: number): string {
  return score.toFixed(1);
}

/** Format percentage */
export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

/** Format date to locale string; a month without a day ("2026-07") stays a month. */
export function formatDate(isoDate: string, lang: 'en' | 'de' = 'en'): string {
  const monthOnly = /^\d{4}-\d{2}$/.test(isoDate);
  return new Date(isoDate).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-US', {
    year: 'numeric',
    month: 'short',
    ...(monthOnly ? {} : { day: 'numeric' as const }),
    timeZone: 'UTC',
  });
}

/** Generate URL-safe slug */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Truncate text with ellipsis */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

/** Format ISO date to relative time (e.g., "5m ago", "2h ago", "1d ago") */
export function formatTimeAgo(isoDate: string, lang: 'en' | 'de' = 'en'): string {
  const date = new Date(isoDate);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMins = Math.floor(diffMs / (1000 * 60));

  if (lang === 'de') {
    if (diffMins < 60) return `vor ${diffMins} Min.`;
    if (diffHours < 24) return `vor ${diffHours} Std.`;
    return `vor ${Math.floor(diffHours / 24)} T.`;
  }
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}
