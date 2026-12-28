// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Evidence behind every criterion (model 1.0): the raw value, why it is what it is, how sure it is,
 * the date of the data and the sources. The score is calculated from `value`, so a number on the site
 * and its reason can never drift apart.
 */

import type { RawValue } from '@/lib/framework/types';

/**
 * measured: a published count or share; assessed: a documented judgement;
 * documented: dated events or allocations with a source (yes or no, counted);
 * dated: a real figure, but older than a year or without a date of its own; na: does not apply, shown by a source;
 * unknown: applies, but no reliable source was found (not counted either, but shown as a gap).
 */
export type EvidenceKind = 'measured' | 'documented' | 'assessed' | 'dated' | 'na' | 'unknown';

/** What a value rests on, as shown to readers. */
export type Basis = 'measured' | 'documented' | 'judgement' | 'na' | 'unknown';

export interface EvidenceSource {
  label: string;
  url: string;
}

export interface Evidence {
  /** null for the kinds na and unknown, and where only bounds are documented */
  value: number | null;
  /** Documented bounds instead of one value: all go into the range alike, the single score is the average of their points. */
  bounds?: readonly number[];
  kind: EvidenceKind;
  /** Overrides the basis that follows from criterion and kind. */
  basis?: 'judgement' | 'measured';
  /** ISO date of the data or, for judgements, of the last review. */
  asOf: string;
  why: { en: string; de: string };
  sources: EvidenceSource[];
  /** Set when the count was not read from the network itself but published by somebody else: where that count comes from. */
  secondHand?: { en: string; de: string };
}

export type ProjectEvidence = Record<string, Evidence>;

export function rawValues(e: ProjectEvidence): Record<string, RawValue> {
  return Object.fromEntries(Object.entries(e).map(([id, x]) => [id, x.kind === 'unknown' ? 'unknown' : (x.bounds ?? x.value)]));
}

/** All links of a project once, in the order of the criteria. */
export function sourceUrls(e: ProjectEvidence): string[] {
  return [...new Set(Object.values(e).flatMap((x) => x.sources.map((s) => s.url)))];
}

// ---------------------------------------------------------------------------
// Entries that are the same for several networks
// ---------------------------------------------------------------------------

/** "Does not apply" needs a source that shows it; without one the criterion is unknown. Neither is counted. */
const noLever = (asOf: string, sources: EvidenceSource[], shown: Evidence['why'], open: Evidence['why']): Evidence =>
  sources.length ? { value: null, kind: 'na', asOf, why: shown, sources } : { value: null, kind: 'unknown', asOf, why: open, sources };

export const noTreasury = (asOf: string, sources: EvidenceSource[] = []): Evidence =>
  noLever(
    asOf,
    sources,
    {
      en: 'The protocol has no treasury and no upgrade keys. The lever does not exist, so the criterion does not count.',
      de: 'Das Protokoll hat keine Kasse und keine Upgrade-Schlüssel. Den Hebel gibt es nicht, deshalb zählt das Kriterium nicht.',
    },
    {
      en: 'No treasury and no upgrade keys with power over the protocol were found, but no source that rules them out either.',
      de: 'Eine Kasse oder Upgrade-Schlüssel mit Macht über das Protokoll wurden nicht gefunden, aber auch keine Quelle, die sie ausschließt.',
    },
  );

export const noTokenVotes = (
  asOf: string,
  sources: EvidenceSource[] = [],
  /** Who produces the blocks: miners, or validators under proof of stake. */
  producers = { en: 'miners', de: 'Minern' },
): Evidence =>
  noLever(
    asOf,
    sources,
    {
      en: `There are no votes by token. Rule changes need nodes, ${producers.en} and developers to go along, so there is no share of votes to measure.`,
      de: `Es gibt keine Abstimmung nach Token. Regeländerungen brauchen die Zustimmung von Nodes, ${producers.de} und Entwicklern, einen Stimmanteil gibt es also nicht zu messen.`,
    },
    {
      en: 'No votes by token were found, but no source that rules them out either.',
      de: 'Eine Abstimmung nach Token wurde nicht gefunden, aber auch keine Quelle, die sie ausschließt.',
    },
  );

/** Measured (chain figures), documented (dated events and allocations) or judgement. */
export function basisOf(id: string, e: Evidence): Basis {
  if (e.kind === 'unknown') return 'unknown';
  if (e.kind === 'na') return 'na';
  if (e.basis) return e.basis;
  if (id.startsWith('A')) return e.kind === 'assessed' ? 'judgement' : 'measured';
  return id === 'B5' || id === 'B6' || id === 'C1' ? 'documented' : 'judgement';
}
