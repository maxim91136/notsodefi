import { projects } from '@/lib/data/projects';
import { evidenceFor, MODEL_VERSION } from '@/lib/data/evidence';

export const dynamic = 'force-static';

// Public, read-only list of the current scores (static file /scores.json), for readers, bots and dashboards.
export function GET() {
  const body = {
    source: 'https://notsodefi.com',
    note: 'Educational data, not financial advice. Scores are 0-10; a project with an active admin kill switch is capped at 1.0.',
    modelVersion: MODEL_VERSION,
    projects: projects.map((p) => ({
      id: p.id,
      name: p.name,
      symbol: p.symbol,
      totalScore: p.scores.totalScore,
      chainScore: p.scores.chainScore,
      controlScore: p.scores.controlScore,
      fairnessScore: p.scores.fairnessScore,
      killSwitchActive: p.scores.killSwitchActive,
      lastUpdated: p.lastUpdated,
      url: `https://notsodefi.com/projects/${p.id}`,
      criteria: p.scores.criterionScores.map((c) => {
        const e = evidenceFor(p.id)[c.criterionId];
        return { id: c.criterionId, value: c.rawValue, score: c.score, basis: e?.kind, asOf: e?.asOf, secondary: e?.secondHand !== undefined, reason: e?.why.en, sources: e?.sources.map((s) => s.url) };
      }),
    })),
  };
  return new Response(JSON.stringify(body, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
