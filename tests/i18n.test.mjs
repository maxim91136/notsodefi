// Tests for the German version: every criterion is translated, labels match the steps, paths switch correctly
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { getAllCriteria } = await import('../src/lib/framework/index.ts');
const { CRITERIA_DE, localizeCriterion } = await import('../src/lib/i18n/de-framework.ts');
const { localePath, switchPath, fmt1 } = await import('../src/lib/i18n/index.ts');
const { projects } = await import('../src/lib/data/projects/index.ts');
const { localizeProject } = await import('../src/lib/i18n/de-projects.ts');

test('every criterion has a German text with one label per step', () => {
  for (const c of getAllCriteria()) {
    const d = CRITERIA_DE[c.id];
    assert.ok(d, 'missing German text for ' + c.id);
    assert.equal(d.labels.length, c.mappings.length, 'label count for ' + c.id);
    const l = localizeCriterion(c, 'de');
    assert.equal(l.mappings.length, c.mappings.length);
    assert.deepEqual(l.mappings.map((m) => [m.min, m.max, m.score]), c.mappings.map((m) => [m.min, m.max, m.score]), 'numbers unchanged for ' + c.id);
  }
});

test('every project has a German description', () => {
  for (const p of projects) assert.notEqual(localizeProject(p, 'de').description, p.description, p.id);
});

test('paths and number format', () => {
  assert.equal(localePath('de', '/'), '/de');
  assert.equal(localePath('de', '/projects'), '/de/projects');
  assert.equal(localePath('en', '/projects'), '/projects');
  assert.equal(switchPath('en', '/learn'), '/de/learn');
  assert.equal(switchPath('de', '/de/learn'), '/learn');
  assert.equal(switchPath('de', '/de'), '/?lang=en');
  assert.equal(fmt1('de', 7.8), '7,8');
  assert.equal(fmt1('en', 7.8), '7.8');
});
