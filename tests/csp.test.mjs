// scripts/csp.mjs on a small stand-in export: hashes per page in _headers, meta CSP for the
// many host/report pages, JSON-LD never hashed, and the safety stops.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { main, inlineSkripte, route, mitMeta, richtlinie, META_SEITEN } from '../scripts/csp.mjs';

const page = (script) => `<!DOCTYPE html><html><head><meta charSet="utf-8"/><script type="application/ld+json">{"a":1}</script></head><body><script>${script}</script><script src="/_next/x.js"></script></body></html>`;
const sha = (s) => `'sha256-${createHash('sha256').update(s).digest('base64')}'`;

function exportDir(files) {
  const out = mkdtempSync(path.join(tmpdir(), 'csp-'));
  writeFileSync(path.join(out, '_headers'), '/*\n  X-Frame-Options: DENY\n');
  for (const [rel, html] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(out, rel)), { recursive: true });
    writeFileSync(path.join(out, rel), html);
  }
  return out;
}

test('helpers: inline scripts without JSON-LD, routes, policy', () => {
  assert.deepEqual(inlineSkripte(page('a()')), ['a()']);
  assert.equal(route('index.html'), '/');
  assert.equal(route('de/networks.html'), '/de/networks');
  assert.match(richtlinie(['a()']), new RegExp(sha('a()').replace(/[+/]/g, '\\$&')));
  assert.doesNotMatch(richtlinie(['a()']).match(/script-src[^;]*/)[0], /unsafe-inline/, 'no inline scripts allowed');
  assert.ok(META_SEITEN.test('/de/networks/hosts/as24940') && !META_SEITEN.test('/networks'));
  assert.throws(() => mitMeta('<html><script>x</script><meta charSet="utf-8"/>', 'x'), /Skript vor/);
  assert.throws(() => mitMeta('<html>', 'x'), /charset/);
});

test('main: header rules for pages, meta CSP for host pages', () => {
  const out = exportDir({
    'index.html': page('home()'),
    'de.html': page('de()'),
    '404.html': page('nf()'),
    'networks/hosts/as1.html': page('host()'),
  });
  const log = console.log;
  console.log = () => {};
  try { main(out); } finally { console.log = log; }
  const headers = readFileSync(path.join(out, '_headers'), 'utf8');
  assert.match(headers, /^\/\n {2}Content-Security-Policy: .*sha256-/m);
  assert.ok(headers.includes(sha('de()')), 'German page hashed');
  assert.ok(!headers.includes(sha('nf()')), '404 page left alone');
  assert.ok(headers.includes('/networks/hosts/*'), 'folder rule for meta pages');
  const host = readFileSync(path.join(out, 'networks/hosts/as1.html'), 'utf8');
  assert.match(host, /<meta charSet="utf-8"\/><meta http-equiv="Content-Security-Policy"/);
  assert.ok(host.includes(sha('host()')));
  rmSync(out, { recursive: true });
});

test('main refuses a page that points at localhost and a missing _headers', () => {
  const out = exportDir({ 'index.html': page('x()').replace('<head>', '<head><meta property="og:image" content="http://localhost:3000/a.png"/>') });
  assert.throws(() => main(out), /localhost/);
  rmSync(path.join(out, '_headers'));
  assert.throws(() => main(out), /_headers fehlt/);
  rmSync(out, { recursive: true });
});
