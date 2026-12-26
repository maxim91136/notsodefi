import { projects } from '@/lib/data/projects';
import { basisOf, evidenceFor, MODEL_VERSION } from '@/lib/data/evidence';
import { ratings } from '@/lib/data/ranges';
import { RUNS, SEED } from '@/lib/framework/range';

export const dynamic = 'force-static';

// Public, read-only list of the current scores (static file /scores.json), for readers, bots and dashboards.
export function GET() {
  const body = {
    source: 'https://notsodefi.com',
    note: 'Educational data, not financial advice. Scores are 0-10 and given as a range (5th to 95th percentile); a project with an active admin kill switch is capped at 1.0. Method: https://notsodefi.com/methodology',
    modelVersion: MODEL_VERSION,
    range: { runs: RUNS, seed: SEED },
    projects: projects.map((p) => ({
      id: p.id,
      name: p.name,
      symbol: p.symbol,
      range: { low: ratings()[p.id].low, high: ratings()[p.id].high },
      group: ratings()[p.id].group,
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
