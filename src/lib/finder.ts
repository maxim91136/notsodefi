/**
 * "Finder": ranks the projects with a visitor's own weights for the three score categories.
 * A personal what-if view; the official score and its weights (0.4 / 0.4 / 0.2) are not changed.
 */
import type { Project } from '@/lib/framework';

export interface Weights {
  chain: number;
  control: number;
  fairness: number;
}

export const DEFAULT_WEIGHTS: Weights = { chain: 0.4, control: 0.4, fairness: 0.2 };

export interface Preset {
  id: string;
  label: string;
  de?: { label: string; description: string };
  description: string;
  weights: Weights;
}

export const PRESETS: Preset[] = [
  { id: 'official', label: 'Official mix', description: 'The framework weights: 40 / 40 / 20.', de: { label: 'Offizielle Mischung', description: 'Die Gewichte des Modells: 40 / 40 / 20.' }, weights: DEFAULT_WEIGHTS },
  { id: 'technical', label: 'Technical purist', description: 'Cares most about nodes, miners and client diversity.', de: { label: 'Technik-Purist', description: 'Legt den größten Wert auf Nodes, Miner und Client-Vielfalt.' }, weights: { chain: 0.7, control: 0.2, fairness: 0.1 } },
  { id: 'capture', label: 'Anti-capture', description: 'Cares most about who can control or change the network.', de: { label: 'Gegen Vereinnahmung', description: 'Legt den größten Wert darauf, wer das Netz kontrollieren oder ändern kann.' }, weights: { chain: 0.2, control: 0.7, fairness: 0.1 } },
  { id: 'fair', label: 'Fair launch', description: 'Cares most about premine, token concentration and governance.', de: { label: 'Fairer Start', description: 'Legt den größten Wert auf Premine, Token-Konzentration und Governance.' }, weights: { chain: 0.15, control: 0.25, fairness: 0.6 } },
];

/** Scales weights to sum 1. Invalid or all-zero input falls back to the official weights. */
export function normalizeWeights(w: Weights): Weights {
  const clean = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);
  const chain = clean(w.chain);
  const control = clean(w.control);
  const fairness = clean(w.fairness);
  const sum = chain + control + fairness;
  if (sum === 0) return { ...DEFAULT_WEIGHTS };
  return { chain: chain / sum, control: control / sum, fairness: fairness / sum };
}

type ScoresLike = Pick<Project['scores'], 'chainScore' | 'controlScore' | 'fairnessScore' | 'killSwitchActive'> &
  Partial<Pick<Project['scores'], 'totalScore'>>;

export const isOfficial = (w: Weights) =>
  (Object.keys(DEFAULT_WEIGHTS) as (keyof Weights)[]).every((k) => Math.abs(w[k] - DEFAULT_WEIGHTS[k]) < 1e-9);

/** Personal score (0-10, one decimal). A project with an active kill switch stays capped at 1.0, as in the official score. */
export function personalScore(scores: ScoresLike, weights: Weights): number {
  const w = normalizeWeights(weights);
  // Offizielle Mischung: genau der veröffentlichte Wert (sonst weicht er durch doppeltes Runden ab).
  if (isOfficial(w) && typeof scores.totalScore === 'number') return scores.totalScore;
  const raw = w.chain * scores.chainScore + w.control * scores.controlScore + w.fairness * scores.fairnessScore;
  const capped = scores.killSwitchActive ? Math.min(raw, 1) : raw;
  return Math.round(capped * 10) / 10;
}

export interface Ranked {
  project: Project;
  score: number;
  rank: number;
  officialRank: number;
}

export function rankProjects(projects: Project[], weights: Weights): Ranked[] {
  const byOfficial = [...projects].sort(
    (a, b) => b.scores.totalScore - a.scores.totalScore || b.scores.uncappedScore - a.scores.uncappedScore,
  );
  const officialRank = new Map(byOfficial.map((p, i) => [p.id, i + 1]));
  const scored = projects.map((project) => ({ project, score: personalScore(project.scores, weights) }));
  scored.sort(
    (a, b) =>
      b.score - a.score ||
      (officialRank.get(a.project.id) ?? 0) - (officialRank.get(b.project.id) ?? 0) ||
      a.project.name.localeCompare(b.project.name),
  );
  return scored.map((s, i) => ({ ...s, rank: i + 1, officialRank: officialRank.get(s.project.id) ?? i + 1 }));
}
