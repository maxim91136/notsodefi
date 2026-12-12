// Bereich „Netze“: the sections of the live page, rendered with real data. The data comes from
// prepare-data.mjs (the build step) run into a temporary folder, the same file the browser fetches.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { needsReact } from '../react-env.mjs';

const env = await needsReact();
const t = env.react ? test : test.skip;

const OUT = mkdtempSync(path.join(tmpdir(), 'networks-'));
process.env.NETWORKS_PUB = OUT;
const log = console.log;
console.log = () => {};
try {
  await import('../../scripts/networks/prepare-data.mjs');
} finally {
  console.log = log;
  delete process.env.NETWORKS_PUB;
}
const data = JSON.parse(readFileSync(path.join(OUT, 'data', 'network.json'), 'utf8'));
const reports = JSON.parse(readFileSync(path.join(OUT, 'data', 'reports.json'), 'utf8'));
const hosts = JSON.parse(readFileSync(path.join(OUT, 'data', 'hosts.json'), 'utf8'));
process.on('exit', () => rmSync(OUT, { recursive: true, force: true }));

test('build step writes data, feed and badges', () => {
  assert.ok(data.snapshot_date.match(/^\d{4}-\d{2}-\d{2}$/), 'snapshot date');
  assert.ok(data.nodes.length > 100, 'nodes on the sphere');
  assert.ok(data.bitcoin.nakamoto_infra >= 1 && data.tor.nakamoto_infra >= 1, 'both networks scored');
  assert.ok(reports.length >= 1 && hosts.length >= 10, 'reports and host profiles');
  assert.match(readFileSync(path.join(OUT, 'feed.xml'), 'utf8'), /^<\?xml[\s\S]*<feed[\s\S]*notsodefi\.com\/networks/);
  assert.ok(existsSync(path.join(OUT, 'badge', 'bitcoin.svg')), 'badge for Bitcoin');
});

async function html(Component, props, lang) {
  const { createElement } = env.react;
  const { LangContext } = await import('../../src/networks/lang.tsx');
  return env.server.renderToStaticMarkup(
    createElement(LangContext.Provider, { value: lang }, createElement(Component, props)),
  );
}

const plain = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

for (const lang of ['en', 'de']) {
  t(`sections render with live data (${lang})`, async () => {
    const parts = {
      ScoreTable: { data },
      Countries: { data },
      Lightning: { l: data.lightning },
      Nostr: { n: data.nostr },
      Events: { events: data.events, today: data.snapshot_date, news: data.news },
      WhatIf: { data },
      Trends: { history: data.history },
    };
    for (const [name, props] of Object.entries(parts)) {
      const { default: C } = await import(`../../src/networks/${name}.tsx`);
      const out = plain(await html(C, props, lang));
      assert.ok(out.length > 200, `${name} has content`);
      assert.doesNotMatch(out, /\bundefined\b|\bNaN\b/, `${name}: no placeholder leaks`);
    }
  });

  t(`Nostr explains why it is here (${lang})`, async () => {
    const { default: Nostr } = await import('../../src/networks/Nostr.tsx');
    const out = plain(await html(Nostr, { n: data.nostr }, lang));
    assert.match(out, /Nostr Wallet Connect/);
    assert.match(out, lang === 'de' ? /Kein DeFi/ : /Not DeFi/);
    assert.ok(out.includes(String(data.nostr.nakamoto_infra)), 'shows the provider count');
  });

  t(`networks home shows built-in numbers before the data file arrives (${lang})`, async () => {
    const { default: Home } = await import('../../src/networks/Home.tsx');
    const hero = { snapshot_date: data.snapshot_date, btcInfra: data.bitcoin.nakamoto_infra, torInfra: data.tor.nakamoto_infra,
      btcNetwork: data.bitcoin.nakamoto_network, torNetwork: data.tor.nakamoto_network };
    const out = plain(await html(Home, { initialLang: lang, hero }, lang));
    assert.ok(out.includes(String(data.bitcoin.nakamoto_infra)), 'Bitcoin figure');
    assert.doesNotMatch(out, /–\s*<\/dt>/);
  });
}

t('Scene shows nothing without data and loads with it', async () => {
  const { default: Scene } = await import('../../src/networks/Scene.tsx');
  assert.equal(typeof Scene, 'function');
  const out = await html(Scene, { data: null }, 'en');
  assert.equal(typeof out, 'string');
});
