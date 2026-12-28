// The site says that no network can reach 10 and names the highest possible total. Both have to stay true.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { maxPoints, maxTotal } = await import('../src/lib/framework/maximum.ts');

test('the highest possible total is below 10', () => {
  assert.deepEqual(['A3', 'B1', 'B2', 'B3'].map(maxPoints), [9, 9, 8, 9]);
  assert.equal(Math.round(maxTotal() * 10) / 10, 9.6);
});
