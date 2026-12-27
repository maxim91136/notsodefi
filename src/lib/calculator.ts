/** Helpers of the calculator page: units, band values, completeness. Pure functions, tested. */
import { isBounds, type Criterion, type RawValue, type ScoreMapping } from '@/lib/framework';
import { mergeCurve, mergeValue } from '@/lib/framework/merges';
import type { Lang } from '@/lib/i18n';

/** Number, documented bounds, 'unknown' or null (does not apply). A missing entry is not answered yet. Only numbers and bounds count. */
export type CalcValues = Record<string, RawValue>;

const UNITS: Record<string, { en: string; de: string }> = {
  A1: { en: 'parties', de: 'Beteiligte' },
  A2: { en: '% held by the top 5', de: '% bei den Top 5' },
  A3: { en: 'independent clients', de: 'unabhängige Clients' },
  A4: { en: '% in the cloud', de: '% in der Cloud' },
  A5: { en: 'full nodes', de: 'Full Nodes' },
  B1: { en: 'points, 0 to 10', de: 'Punkte, 0 bis 10' },
  B2: { en: 'points, 0 to 10', de: 'Punkte, 0 bis 10' },
  B3: { en: 'points, 0 to 10', de: 'Punkte, 0 bis 10' },
  B4: { en: 'independent signers', de: 'unabhängige Unterzeichner' },
  B5: { en: 'points, 0 to 10', de: 'Punkte, 0 bis 10' },
  B6: { en: 'points, 0 to 10', de: 'Punkte, 0 bis 10' },
  C1: { en: '% allocated in advance', de: '% vorab zugeteilt' },
  C2: { en: '% held by insiders', de: '% bei Insidern' },
  C3: { en: '% of votes with insiders', de: '% der Stimmen bei Insidern' },
};

export function unitOf(id: string, lang: Lang): string {
  return UNITS[id]?.[lang] ?? '';
}

/** Value that a tap on a band enters: the middle of the band, or its start when it has no upper end. */
export function bandValue(m: ScoreMapping): number {
  return Number.isFinite(m.max) ? Math.floor((m.min + m.max) / 2) : m.min;
}

/** Is the value inside the band? Values above the last upper bound belong to the last band, as in the scoring. */
export function inBand(value: RawValue | undefined, m: ScoreMapping, all: ScoreMapping[]): boolean {
  if (typeof value !== 'number') return false;
  if (value >= m.min && value < m.max) return true;
  const last = all.reduce((a, b) => (b.min > a.min ? b : a));
  return m === last && value >= m.max;
}

/** Sets one value, or clears it with undefined; an emptied field counts as "not answered" and never as 0. */
export function withValue(values: CalcValues, id: string, value: RawValue | undefined): CalcValues {
  const next = { ...values };
  if (value === undefined || (typeof value === 'number' && !(Number.isFinite(value) && value >= 0))) delete next[id];
  else next[id] = value;
  return next;
}

/**
 * Complete enough when every category has a value for at least half of the criteria that apply (same rule as in the
 * AI prompt). What does not apply is not asked for; unknown is a missing value. `open` counts what is not answered yet.
 */
export function completeness(values: CalcValues, criteria: Criterion[]): { rated: number; total: number; unknown: number; open: number; enough: boolean } {
  const cats = new Map<string, { rated: number; total: number }>();
  for (const c of criteria) {
    const e = cats.get(c.category) ?? { rated: 0, total: 0 };
    if (values[c.id] !== null) e.total += 1;
    if (typeof values[c.id] === 'number' || isBounds(values[c.id])) e.rated += 1;
    cats.set(c.category, e);
  }
  const all = [...cats.values()];
  return {
    rated: all.reduce((n, e) => n + e.rated, 0),
    total: all.reduce((n, e) => n + e.total, 0),
    unknown: criteria.filter((c) => values[c.id] === 'unknown').length,
    open: criteria.filter((c) => values[c.id] === undefined).length,
    enough: all.every((e) => e.rated > 0 && e.rated * 2 >= e.total),
  };
}

/** The values as the part behind the # of a link. It never reaches a server; nothing is stored. */
export function toHash(values: CalcValues, criteria: Criterion[], merges: number[] = [], variantOf?: string): string {
  const code = (v: RawValue) => (v === null ? 'n' : v === 'unknown' ? 'u' : isBounds(v) ? v.join('_') : v);
  const list = criteria.filter((c) => values[c.id] !== undefined).map((c) => `${c.id}=${code(values[c.id])}`);
  // The merges behind B2, so that the link gives the same range.
  if (merges.length) list.push(`p=${merges.join('.')}`);
  // The rated network a variant started from: its unchanged values keep their second readings, so the range is the same.
  if (variantOf) list.push(`v=${variantOf}`);
  // Since model 1.0 B6 is a score, before it was a count: the marker keeps old links from being misread.
  if (values.B6 !== undefined) list.push('m=1');
  return list.join('&');
}

/** Reads such a link defensively: criteria that do not exist and anything but plain numbers, u and n are ignored. */
export function fromHash(hash: string, criteria: Criterion[]): CalcValues {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  let out: CalcValues = {};
  for (const c of criteria) {
    if (c.id === 'B6' && params.get('m') !== '1') continue;
    const v = params.get(c.id);
    if (v === 'u') out = withValue(out, c.id, 'unknown');
    else if (v === 'n') out = withValue(out, c.id, null);
    else if (v !== null && /^\d{1,9}(\.\d{1,17})?(_\d{1,9}(\.\d{1,17})?){0,4}$/.test(v)) {
      const numbers = v.split('_').map(Number);
      out = withValue(out, c.id, numbers.length > 1 ? numbers : numbers[0]);
    }
  }
  return out;
}

/** The merges in a link, only if they really give its B2. */
export function mergesFromHash(hash: string, values: CalcValues): number[] {
  const merges = parseMerges(new URLSearchParams(hash.replace(/^#/, '')).get('p') ?? '');
  return merges.length && mergeValue(merges).value === values.B2 ? merges : [];
}

/** The rated network a linked variant started from; null in links without it (all before 27 December 2026) or with an unknown one. */
export function startFromHash(hash: string, networks: RatedNetwork[]): string | null {
  const id = new URLSearchParams(hash.replace(/^#/, '')).get('v');
  return networks.find((n) => n.id === id)?.id ?? null;
}

/** Merges per person as typed or linked: "120, 30, 5". At most 200 people; zeros and anything else are ignored. */
export function parseMerges(text: string): number[] {
  return (text.match(/\d{1,6}/g) ?? []).map(Number).filter((n) => n > 0).slice(0, 200);
}

/** B2 from the number of people alone, when it is not known who merged how much. */
export function b2FromPeople(people: number): number | undefined {
  return people >= 1 ? Math.round(mergeCurve(people) * 100) / 100 : undefined;
}

/** Raw values of a scored project as a starting point. */
export function valuesFromScores(criterionScores: { criterionId: string; rawValue: RawValue }[]): CalcValues {
  return Object.fromEntries(criterionScores.map((s) => [s.criterionId, s.rawValue]));
}

export const NAME_MAX = 40;

/** The coin name the reader types: one short line of plain text. It stays in the browser and is never part of a link. */
export function cleanName(raw: string): string {
  return raw.replace(/[\p{Cc}\p{Cf}\[\]<>]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, NAME_MAX);
}

export interface RatedNetwork { id: string; name: string; symbol?: string; values: CalcValues }

/** Exactly the same values, neither more nor fewer. */
export function sameValues(a: CalcValues, b: CalcValues): boolean {
  const ids = Object.keys(a);
  return ids.length === Object.keys(b).length && ids.every((id) => id in b && String(a[id]) === String(b[id]));
}

/** The listed network a typed name or ticker symbol stands for. */
export function networkByName(coin: string, networks: RatedNetwork[]): RatedNetwork | undefined {
  const c = coin.toLowerCase();
  return c === '' ? undefined : networks.find((n) => n.name.toLowerCase() === c || n.symbol?.toLowerCase() === c);
}

/**
 * Whose rating the calculator shows.
 * rating: the unchanged values of a listed network, so it is the rating of NotSoDeFi.
 * variant: the values of a listed network, changed. own: a listed network with the reader's own values.
 * other: any other coin or no name; the result is the reader's own and says nothing about a rating of NotSoDeFi.
 */
export type Whose = { kind: 'rating' | 'variant' | 'own'; network: RatedNetwork } | { kind: 'other' };

export function whose(coin: string, values: CalcValues, startedFrom: string | null, networks: RatedNetwork[]): Whose {
  const named = networkByName(coin, networks);
  if (coin !== '' && !named) return { kind: 'other' };
  const equal = networks.find((n) => sameValues(values, n.values));
  if (equal && (!named || named === equal)) return { kind: 'rating', network: equal };
  const start = networks.find((n) => n.id === startedFrom);
  if (named) return { kind: start === named ? 'variant' : 'own', network: named };
  return start ? { kind: 'variant', network: start } : { kind: 'other' };
}
