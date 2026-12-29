// Generated files of the static export (sitemap, Atom feed, scores.json), the data helpers behind
// the project pages, and the ticker redirect.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { needsReact, ensureNetworksData } from './react-env.mjs';

const env = await needsReact();
await ensureNetworksData();
const t = env.react ? test : test.skip;

test('sitemap lists both languages and the networks pages', async () => {
  const { default: sitemap } = await import('../src/app/sitemap.ts');
  const urls = sitemap().map((e) => e.url);
  for (const u of ['https://notsodefi.com', 'https://notsodefi.com/de', 'https://notsodefi.com/networks', 'https://notsodefi.com/de/networks']) {
    assert.ok(urls.some((x) => x === u || x === u + '/'), u);
  }
  assert.ok(urls.some((u) => u.includes('/networks/hosts/')), 'host pages');
  assert.equal(new Set(urls).size, urls.length, 'no duplicates');
});

test('feed.xml is Atom with escaped entries', async () => {
  const { GET } = await import('../src/app/feed.xml/route.ts');
  const res = GET();
  const xml = await res.text();
  assert.match(res.headers.get('content-type'), /atom\+xml/);
  assert.match(xml, /^<\?xml version="1.0" encoding="utf-8"\?>\s*<feed xmlns="http:\/\/www.w3.org\/2005\/Atom"/);
  assert.ok((xml.match(/<entry>/g) ?? []).length > 0, 'has entries');
  assert.doesNotMatch(xml, /&(?!amp;|lt;|gt;|quot;|apos;|#)/, 'ampersands escaped');
});

test('scores.json lists every project with its three figures and no total', async () => {
  const { GET } = await import('../src/app/scores.json/route.ts');
  const body = JSON.parse(await GET().text());
  assert.ok(body.projects.length >= 8, 'all tracked projects');
  for (const p of body.projects) {
    for (const r of [p.today, p.launch, p.ruleFidelity.all, p.ruleFidelity.lastTenYears]) assert.ok(r.low >= 0 && r.low <= r.high && r.high <= 10, p.id);
    assert.ok(p.launch.high <= 9, `${p.id}: launch ends at 9`);
    assert.equal(p.range, undefined);
    assert.equal(p.url, `https://notsodefi.com/projects/${p.id}`);
  }
});

test('data source mappings: project overrides win over the default', async () => {
  const m = await import('../src/lib/data/sources/mappings.ts');
  assert.ok(m.criterionMappings.length > 0);
  const withOverride = m.projectSources.find((p) => Object.keys(p.overrides).length > 0);
  const [criterion, primary] = Object.entries(withOverride.overrides)[0];
  assert.deepEqual(m.getDataSource(criterion, withOverride.projectId).primary, primary);
  assert.equal(m.getDataSource('no-such-criterion', 'bitcoin'), undefined);
  assert.equal(m.getProjectDataSources('unknown-project').length, m.criterionMappings.length);
});

t('ticker addresses redirect to the project page', async () => {
  const { middleware, config } = await import('../src/middleware.ts');
  const { NextRequest } = await import('next/server.js');
  assert.equal(config.matcher, '/projects/:path*');
  const res = middleware(new NextRequest('https://notsodefi.com/projects/BTC'));
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('location'), 'https://notsodefi.com/projects/bitcoin');
  const same = middleware(new NextRequest('https://notsodefi.com/projects/bitcoin'));
  assert.notEqual(same.status, 301);
});

t('not-found page renders in both languages', async () => {
  const { default: NotFound } = await import('../src/app/global-not-found.tsx');
  const html = env.server.renderToStaticMarkup(env.react.createElement(NotFound));
  assert.match(html, /404|not found|nicht gefunden/i);
});
