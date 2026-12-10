// Tests for the "What's new" entries (data/news.json) and their use in the feed
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { news, latestNews, sortNews } = await import('../src/lib/news.ts');

test('every entry has date, title, local link and one sentence', () => {
  assert.ok(news.length >= 5);
  for (const e of news) {
    assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(e.title.length > 0 && e.summary.length > 0);
    assert.ok(e.link.startsWith('/') && !e.link.startsWith('//'), 'local link only: ' + e.link);
  }
});

test('newest first, latest five', () => {
  const l = latestNews(5);
  assert.equal(l.length, 5);
  for (let i = 1; i < l.length; i++) assert.ok(l[i - 1].date >= l[i].date);
  assert.deepEqual(sortNews([{ date: '2026-01-01' }, { date: '2026-02-01' }]).map((e) => e.date), ['2026-02-01', '2026-01-01']);
});
