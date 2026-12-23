// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Evidence behind every criterion (model v0.3): the raw value, why it is what it is, how sure it is,
 * the date of the data and the sources. The score is calculated from `value`, so a number on the site
 * and its reason can never drift apart.
 */

/**
 * measured: a published count or share; assessed: a documented judgement;
 * dated: a real figure, but older than a year or without a date of its own; na: does not apply or no reliable source.
 */
export type EvidenceKind = 'measured' | 'assessed' | 'dated' | 'na';

export interface EvidenceSource {
  label: string;
  url: string;
}

export interface Evidence {
  value: number | null;
  kind: EvidenceKind;
  /** ISO date of the data or, for judgements, of the last review. */
  asOf: string;
  why: { en: string; de: string };
  sources: EvidenceSource[];
  /** Set when the count was not read from the network itself but published by somebody else: where that count comes from. */
  secondHand?: { en: string; de: string };
}

export type ProjectEvidence = Record<string, Evidence>;

export function rawValues(e: ProjectEvidence): Record<string, number | null> {
  return Object.fromEntries(Object.entries(e).map(([id, x]) => [id, x.value]));
}

/** All links of a project once, in the order of the criteria. */
export function sourceUrls(e: ProjectEvidence): string[] {
  return [...new Set(Object.values(e).flatMap((x) => x.sources.map((s) => s.url)))];
}

// ---------------------------------------------------------------------------
// Entries that are the same for several networks
// ---------------------------------------------------------------------------

export const noTreasury = (asOf: string, sources: EvidenceSource[] = []): Evidence => ({
  value: null,
  kind: 'na',
  asOf,
  why: {
    en: 'The protocol has no treasury and no upgrade keys. The lever does not exist, so the criterion does not count.',
    de: 'Das Protokoll hat keine Kasse und keine Upgrade-Schlüssel. Den Hebel gibt es nicht, deshalb zählt das Kriterium nicht.',
  },
  sources,
});

export const noTokenVotes = (asOf: string): Evidence => ({
  value: null,
  kind: 'na',
  asOf,
  why: {
    en: 'There are no votes by token. Rule changes need nodes, miners and developers to go along, so there is no share of votes to measure.',
    de: 'Es gibt keine Abstimmung nach Token. Regeländerungen brauchen die Zustimmung von Nodes, Minern und Entwicklern, einen Stimmanteil gibt es also nicht zu messen.',
  },
  sources: [],
});

export const powNoHalt = (asOf: string): Evidence => ({
  value: 10,
  kind: 'assessed',
  asOf,
  why: {
    en: 'Proof of work without admin keys or a pause function. No single party can stop the network; how concentrated mining is, is measured in A1 and A2.',
    de: 'Proof of Work ohne Admin-Schlüssel und ohne Pausenfunktion. Niemand kann das Netz allein anhalten. Wie konzentriert das Mining ist, messen A1 und A2.',
  },
  sources: [],
});
