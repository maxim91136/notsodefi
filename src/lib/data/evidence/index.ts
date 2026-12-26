/** Puts evidence, daily measurements and score together, so that every project file only holds its description. */
import { calculateProjectScores } from '@/lib/framework';
import type { Project } from '@/lib/framework';
import { autoValues } from '@/lib/data/auto-values';
import { rawValues, sourceUrls, type ProjectEvidence } from './types';
import { bitcoinEvidence } from './bitcoin';
import { ethereumEvidence } from './ethereum';
import { litecoinEvidence } from './litecoin';
import { dogecoinEvidence } from './dogecoin';
import { bitcoincashEvidence } from './bitcoincash';
import { moneroEvidence } from './monero';
import { kaspaEvidence } from './kaspa';
import { etcEvidence } from './etc';

export { basisOf } from './types';
export type { Basis, Evidence, EvidenceKind, EvidenceSource, ProjectEvidence } from './types';

/** Version of the scoring model; its rules and changes are listed under "Model versions" on the methodology page. */
export const MODEL_VERSION = '1.0';

const BASE: Record<string, ProjectEvidence> = {
  bitcoin: bitcoinEvidence,
  ethereum: ethereumEvidence,
  litecoin: litecoinEvidence,
  dogecoin: dogecoinEvidence,
  bitcoincash: bitcoincashEvidence,
  monero: moneroEvidence,
  kaspa: kaspaEvidence,
  etc: etcEvidence,
};

/** Evidence of a project with today's measured values put in while they are fresh. */
export function evidenceFor(projectId: string): ProjectEvidence {
  const base = BASE[projectId] ?? {};
  const auto = autoValues(projectId);
  if (!auto) return base;
  const out: ProjectEvidence = { ...base };
  for (const [id, value] of Object.entries(auto.values)) {
    if (out[id]) out[id] = { ...out[id], value, asOf: auto.date };
  }
  return out;
}

/** Score, date of the last criterion review, sources and measured criteria of a project, all taken from its evidence. */
export function projectFields(projectId: string): Pick<Project, 'scores' | 'lastUpdated' | 'auto' | 'sources'> {
  const evidence = evidenceFor(projectId);
  const auto = autoValues(projectId);
  const reviewed = Object.values(BASE[projectId]).map((e) => e.asOf).sort();
  return {
    scores: calculateProjectScores(rawValues(evidence)),
    lastUpdated: reviewed[reviewed.length - 1],
    auto: auto ? { criteria: Object.keys(auto.values).sort(), date: auto.date } : undefined,
    sources: sourceUrls(evidence),
  };
}
