import { projects } from '@/lib/data/projects';
import { basisOf, evidenceFor } from '@/lib/data/evidence';
import { stand } from '@/lib/data/modell20';
import { daten } from '@/lib/data/modell20-daten';
import { isBounds } from '@/lib/framework';

export const dynamic = 'force-static';

// Public, read-only list of the current figures (static file /scores.json), for readers, bots and dashboards.
export function GET() {
  const s = stand();
  const body = {
    source: 'https://notsodefi.com',
    note: 'Educational data, not financial advice. There is no total score. Each network has Today, Launch and Rule fidelity on 0 to 10, given as ranges. Method: https://notsodefi.com/methodology. Earlier total scores: /scores-1.3.json; they cannot be compared directly.',
    modelVersion: '2.0',
    status: 'published',
    rulesDate: '2026-12-29',
    recalculate: 'https://notsodefi.com/recompute.mjs',
    // Everything the calculation reads: values, readings, tables and settings.
    calculation: daten(),
    projects: projects.map((p) => ({
      id: p.id,
      name: p.name,
      symbol: p.symbol,
      consensus: p.consensusType,
      today: s[p.id].heute,
      launch: s[p.id].start,
      ruleFidelity: { all: s[p.id].regelAlle, lastTenYears: s[p.id].regelZehn },
      lastUpdated: p.lastUpdated,
      url: `https://notsodefi.com/projects/${p.id}`,
      criteria: p.scores.criterionScores.map((c) => {
        const e = evidenceFor(p.id)[c.criterionId];
        return { id: c.criterionId, state: c.rawValue === null ? 'does-not-apply' : c.rawValue === 'unknown' ? 'unknown' : 'value', value: typeof c.rawValue === 'number' ? c.rawValue : null, ...(isBounds(c.rawValue) && { bounds: c.rawValue }), basis: e && basisOf(c.criterionId, e), asOf: e?.asOf, secondary: e?.secondHand !== undefined, reason: e?.why.en, sources: e?.sources.map((x) => x.url) };
      }),
    })),
  };
  return new Response(JSON.stringify(body, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
