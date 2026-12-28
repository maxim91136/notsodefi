// The objections page states how far a range moves when one criterion is left out. That number has to stay true.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { projects } = await import('../src/lib/data/projects/index.ts');
const { inputOf } = await import('../src/lib/data/ranges.ts');
const { simulate, rangeOfRuns } = await import('../src/lib/framework/range.ts');
const { getAllCriteria } = await import('../src/lib/framework/index.ts');

test('leaving out one criterion moves a range end by at most the stated number', () => {
  const stated = Number(readFileSync(new URL('../src/components/pages/ObjectionsView.tsx', import.meta.url), 'utf8').match(/LEFT_OUT = ([\d.]+)/)[1]);
  let max = 0;
  for (const input of projects.map(inputOf)) {
    const base = rangeOfRuns(simulate(input));
    for (const { id } of getAllCriteria()) {
      const r = rangeOfRuns(simulate({ ...input, values: { ...input.values, [id]: null }, b5Recent: id === 'B5' ? undefined : input.b5Recent }));
      max = Math.max(max, Math.abs(r.low - base.low), Math.abs(r.high - base.high));
    }
  }
  assert.equal(Math.round(max * 10) / 10, stated);
});

test('the shared links of the objections stay as they are', () => {
  const src = readFileSync(new URL('../src/components/pages/ObjectionsView.tsx', import.meta.url), 'utf8');
  assert.deepEqual([...src.matchAll(/^      id: '([a-z0-9-]+)',$/gm)].map((m) => m[1]), [
    'one-quantity', 'measure-only', 'weights', 'precision',
    'overlap', 'ten', 'selection', 'eight', 'one-rater', 'not-uncertainty', 'missing', 'a1-a2', 'rule-changes', 'fairness-start', 'pow-pos', 'data', 'author', 'versions', 'review',
  ]);
});
