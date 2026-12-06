// Tests for the pull-to-refresh logic in public/frisch.js (standalone detection, threshold, version check)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const f = createRequire(import.meta.url)('../public/frisch.js');
const mm = (yes) => () => ({ matches: yes });

test('standalone detection: only in the home-screen app', () => {
  assert.equal(f.istApp({ standalone: true }, mm(false)), true);
  assert.equal(f.istApp({}, mm(true)), true);
  assert.equal(f.istApp({ standalone: false }, mm(false)), false);
  assert.equal(f.istApp({}, undefined), false);
});

test('pull threshold: damped, never negative, triggers at SCHWELLE', () => {
  assert.equal(f.zugWeite(-50), 0);
  assert.equal(f.istBereit(f.zugWeite(100)), false);
  assert.equal(f.istBereit(f.SCHWELLE - 0.1), false);
  assert.equal(f.istBereit(f.SCHWELLE), true);
  assert.equal(f.istBereit(f.zugWeite(150)), true);
});

test('progress is clamped 0..100', () => {
  assert.equal(f.fortschritt(0), 0);
  assert.equal(f.fortschritt(f.SCHWELLE / 2), 50);
  assert.equal(f.fortschritt(500), 100);
});

test('version check: reload only when both known and different; 30 s away', () => {
  assert.equal(f.istNeu('a', 'b'), true);
  assert.equal(f.istNeu('a', 'a'), false);
  assert.equal(f.istNeu(null, 'b'), false);
  assert.equal(f.istNeu('a', null), false);
  assert.equal(f.nachWeg(1000, 30999), false);
  assert.equal(f.nachWeg(1000, 31000), true);
  assert.equal(f.nachWeg(0, 99999), false);
});
