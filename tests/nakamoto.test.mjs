// Tests for the Nakamoto helpers (src/lib/nakamoto.ts)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { nakamotoCoefficient, controlledShare } = await import('../src/lib/nakamoto.ts');

test('nakamotoCoefficient: concentrated vs spread networks', () => {
  assert.equal(nakamotoCoefficient([30, 24, 18, 12, 8, 4, 3, 1]), 2);
  assert.equal(nakamotoCoefficient([10, 10, 9, 9, 9, 8, 8, 8, 8, 7, 7, 7]), 6);
  assert.equal(nakamotoCoefficient([100]), 1);
});

test('nakamotoCoefficient: order does not matter, exactly 50 % is not a majority, bad input is ignored', () => {
  assert.equal(nakamotoCoefficient([24, 1, 30, 20]), 2);
  assert.equal(nakamotoCoefficient([50, 50]), 2);
  assert.equal(nakamotoCoefficient([]), 0);
  assert.equal(nakamotoCoefficient([0, -3, NaN]), 0);
  assert.equal(nakamotoCoefficient([40, 30, 30], 0.3), 1);
});

test('controlledShare sums chosen parties as a percentage', () => {
  assert.equal(controlledShare([50, 25, 25], new Set([1, 2])), 50);
  assert.equal(controlledShare([50, 25, 25], new Set()), 0);
  assert.equal(controlledShare([], new Set([0])), 0);
  assert.equal(controlledShare([10, 10], new Set([5])), 0);
});
