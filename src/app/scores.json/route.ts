import { projects } from '@/lib/data/projects';

export const dynamic = 'force-static';

// Public, read-only list of the current scores (static file /scores.json), for readers, bots and dashboards.
export function GET() {
  const body = {
    source: 'https://notsodefi.com',
    note: 'Educational data, not financial advice. Scores are 0-10; a project with an active admin kill switch is capped at 1.0.',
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
    })),
  };
  return new Response(JSON.stringify(body, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
