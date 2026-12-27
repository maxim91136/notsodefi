import { projects } from '@/lib/data/projects';
import { FROZEN_SINCE, RULES_DATE } from '@/components/scores/ModelStatus';
import { basisOf, evidenceFor, MODEL_VERSION } from '@/lib/data/evidence';
import { inputOf, ratings } from '@/lib/data/ranges';
import { ALTERNATIVES, RUNS, SEED, SETTINGS } from '@/lib/framework/range';
import { getAllCriteria } from '@/lib/framework';
import type { ScoreMapping } from '@/lib/framework';

export const dynamic = 'force-static';

/** Points at the start and at the end of a band. A band without an upper end has one number. */
function pointsOf({ max, score }: ScoreMapping): [number, number] {
  if (!Array.isArray(score)) return [score, score];
  return Number.isFinite(max) ? score : [score[0], score[0]];
}

// Public, read-only list of the current scores (static file /scores.json), for readers, bots and dashboards.
export function GET() {
  const body = {
    source: 'https://notsodefi.com',
    note: 'Educational data, not financial advice. Scores are 0-10 and given as a range (5th to 95th percentile); a project with an active admin kill switch is capped at 1.0. Method: https://notsodefi.com/methodology',
    modelVersion: MODEL_VERSION,
    frozenSince: FROZEN_SINCE,
    rulesDate: RULES_DATE,
    range: { runs: RUNS, seed: SEED },
    recalculate: 'https://notsodefi.com/recompute.mjs',
    // Everything needed to get the ranges below from the criterion values: points per value, then the settings of the runs.
    rules: {
      runs: RUNS,
      seed: SEED,
      ...SETTINGS,
      alternatives: ALTERNATIVES,
      criteria: getAllCriteria().map((c) => ({
        id: c.id,
        category: c.category,
        name: c.name,
        bands: [...c.mappings]
          .sort((a, b) => a.min - b.min)
          .map((m) => ({ from: m.min, below: Number.isFinite(m.max) ? m.max : null, points: pointsOf(m) })),
      })),
    },
    projects: projects.map((p) => ({
      id: p.id,
      name: p.name,
      symbol: p.symbol,
      range: { low: ratings()[p.id].low, high: ratings()[p.id].high },
      b5Recent: inputOf(p).b5Recent,
      chainScore: p.scores.chainScore,
      controlScore: p.scores.controlScore,
      fairnessScore: p.scores.fairnessScore,
      killSwitchActive: p.scores.killSwitchActive,
      lastUpdated: p.lastUpdated,
      url: `https://notsodefi.com/projects/${p.id}`,
      criteria: p.scores.criterionScores.map((c) => {
        const e = evidenceFor(p.id)[c.criterionId];
        return { id: c.criterionId, value: c.rawValue, score: c.score, basis: e && basisOf(c.criterionId, e), asOf: e?.asOf, secondary: e?.secondHand !== undefined, reason: e?.why.en, sources: e?.sources.map((s) => s.url) };
      }),
    })),
  };
  return new Response(JSON.stringify(body, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
