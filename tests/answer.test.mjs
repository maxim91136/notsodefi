// Tests for the answer sentence / JSON-LD and the project list in llms.txt
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { answerSentence, projectJsonLd } = await import('../src/lib/answer.ts');
const { formatDate } = await import('../src/lib/utils/formatting.ts');
const { projects } = await import('../src/lib/data/projects/index.ts');
const { stand } = await import('../src/lib/data/modell20.ts');

test('answer sentence contains name, range and date', () => {
  for (const p of projects) {
    const a = answerSentence(p);
    assert.ok(a.includes(p.name) && a.includes(`${stand()[p.id].heute.low.toFixed(1)}–${stand()[p.id].heute.high.toFixed(1)}`) && a.includes(formatDate(p.lastUpdated)));
  }
});

test('JSON-LD is valid JSON with page and dataset', () => {
  const ld = JSON.parse(JSON.stringify(projectJsonLd(projects[0])));
  assert.deepEqual(ld['@graph'].map((n) => n['@type']), ['WebPage', 'Dataset']);
});

test('Dataset has an inline Person as creator and no isPartOf (Search Console)', () => {
  for (const lang of ['en', 'de']) {
    const ds = projectJsonLd(projects[0], lang)['@graph'].find((n) => n['@type'] === 'Dataset');
    assert.equal(ds.creator['@type'], 'Person');
    assert.ok(ds.creator.name);
    assert.equal(ds.isPartOf, undefined);
  }
});

test('llms.txt lists every project page', () => {
  const txt = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
  for (const p of projects) assert.ok(txt.includes(`https://notsodefi.com/projects/${p.id}`), p.id);
});
