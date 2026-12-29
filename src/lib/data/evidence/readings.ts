// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * Second readings of the listed networks (model 1.2): inputs where the sources allow more than one value.
 * Each group is drawn once per run, every set with the same chance, and gives the values of all its criteria.
 * The first set is what the site shows. Bounds of a single criterion stand at the evidence itself.
 */
import { mergeValue } from '@/lib/framework/merges';
import type { Reading } from '@/lib/framework/range';
import { b6Parts, B6_RECORD } from './events';
import type { Evidence, EvidenceSource } from './types';

/** C2 with the founder's own mining: in half of the runs it also counts as a head start in C1. */
const headStart = (bounds: readonly number[]): Reading[] => bounds.flatMap((C2) => [{ C2, C1: 0 }, { C2, C1: C2 }]);

const SETS: Record<string, Reading[][]> = {
  bitcoin: [headStart([4.967, 3, 0])],
  // A1 and A2: half attributed (shown), half whole, third attributed, third whole
  ethereum: [[{ A1: 3, A2: 65 }, { A1: 11, A2: 38 }, { A1: 1, A2: 65 }, { A1: 4, A2: 38 }], [{ A4: 64 }, { A4: 79 }], [{ C2: 10 }, { C2: 5 }, { C2: 20 }]],
  monero: [[{ A1: 2, A2: 99 }, { A1: 3, A2: 68 }]],
  dogecoin: [[{ A1: 2, A2: 96 }, { A1: 2, A2: 83 }]],
  bitcoincash: [[{ A1: 3, A2: 83 }, { A1: 4, A2: 59 }], headStart([4.967, 3, 0])],
  kaspa: [[{ A1: 2, A2: 91 }, { A1: 3, A2: 71 }], [{ C1: 0 }, { C1: 3 }]],
  etc: [[{ C2: 7.5 }, { C2: 3.75 }, { C2: 15 }]],
};

/**
 * Shared early history (model 1.3): a network that split from another takes the reading of that history
 * from the same draw. Bitcoin Cash shares Bitcoin's first years in full; Ethereum Classic has the same
 * early allocation as Ethereum, which is three quarters as large a share of its own supply.
 */
export const ORIGIN: Record<string, { from: string; share: Record<string, number> }> = {
  bitcoincash: { from: 'bitcoin', share: { C1: 1, C2: 1 } },
  etc: { from: 'ethereum', share: { C2: 0.75 } },
};

/** Networks where some pools use the block templates of another pool: the second reading of A1 is one party less. */
const SHARED_TEMPLATES: readonly string[] = ['bitcoin'];

/** B2: merges into the main branch of the most used program per person, 27 Dec 2025 to 27 Dec 2026. Numbers only. */
export const MERGES: Record<string, readonly number[]> = {
  bitcoin: [646, 438, 247, 115, 35, 12],
  litecoin: [176, 3],
  monero: [943, 8],
  dogecoin: [25, 7, 6],
  bitcoincash: [99, 47, 14, 11, 4],
  kaspa: [56, 26, 18, 10, 9],
  etc: [16],
};

/** Merges in the period where only a sample could be read: GitHub shows who merged only on each pull request. */
const SAMPLE_OF: Record<string, number> = {};

/**
 * Networks where the full count is read but the list per account is not kept here: by heads, then by shares.
 * Ethereum: 1,022 merges by 11 accounts, 4.48 people by shares.
 */
const COUNTED: Record<string, readonly [number, number]> = { ethereum: [8, 4.74] };

/** B2 from the merges per person. */
export function b2Evidence(id: string, sources: EvidenceSource[]): Evidence {
  const merges = MERGES[id];
  const { value, readings } = mergeValue(merges);
  const read = merges.reduce((a, b) => a + b, 0);
  const say = (de: boolean) => {
    const n = (x: number) => x.toLocaleString(de ? 'de-DE' : 'en-US');
    const list = merges.map(n).join(', ');
    const all = SAMPLE_OF[id];
    const start = de
      ? `${all ? `Stichprobe: ${n(read)} von ${n(all)} Übernahmen gelesen, mindestens ${merges.length} Personen` : `${merges.length} Personen haben in den zwölf Monaten bis 27. Dezember 2026 Code in den Hauptzweig des meistbenutzten Programms übernommen`}. Übernahmen je Person: ${list}.`
      : `${all ? `Sample: ${n(read)} of ${n(all)} merges read, at least ${merges.length} people` : `${merges.length} people merged code into the main branch of the most used program in the twelve months to 27 December 2026`}. Merges per person: ${list}.`;
    return `${start} ${de ? `Nach Köpfen ${n(readings[0])}, nach Anteilen ${n(readings[1])}; der Wert ist das Mittel.` : `By heads ${n(readings[0])}, by shares ${n(readings[1])}; the value is the average.`}`;
  };
  return { value, kind: 'measured', basis: 'measured', asOf: '2026-12-27', why: { en: say(false), de: say(true) }, sources };
}

/** All groups of a network. `a1` is the value shown, which can come from the daily measurement. */
export function readingsOf(id: string, a1?: unknown): Reading[][] {
  const groups = [...(SETS[id] ?? [])];
  if (SHARED_TEMPLATES.includes(id) && typeof a1 === 'number') groups.push([{ A1: a1 }, { A1: Math.max(1, a1 - 1) }]);
  if (B6_RECORD[id]?.disputed) groups.push([{ B6: b6Parts(id).value }, { B6: b6Parts(id, true).value }]);
  const b2 = COUNTED[id] ?? (MERGES[id] && mergeValue(MERGES[id]).readings);
  if (b2) groups.push(b2.map((B2) => ({ B2 })));
  return groups;
}
