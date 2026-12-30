// The objections page: its links are shared and stay as they are.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('the shared links of the objections stay as they are', () => {
  const src = readFileSync(new URL('../src/components/pages/ObjectionsView.tsx', import.meta.url), 'utf8');
  assert.deepEqual([...src.matchAll(/^      id: '([a-z0-9-]+)',$/gm)].map((m) => m[1]), [
    'one-quantity', 'resilience', 'measure-only', 'weights', 'precision',
    'overlap', 'ten', 'selection', 'one-program', 'eight', 'one-rater', 'not-uncertainty', 'missing', 'a1-a2', 'rule-changes', 'fairness-start', 'pow-pos', 'data', 'author', 'versions', 'review',
  ]);
});
