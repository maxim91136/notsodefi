import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { onRequest, PFADE } from '../functions/index.js';

const naechste = async () => new Response('start', { headers: { 'Content-Security-Policy': "default-src 'self'" } });
const browser = (sprache, pfad = '/') => ({
  request: new Request('https://notsodefi.com' + pfad, { headers: { 'Sec-Fetch-Mode': 'navigate', 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Site': 'none', 'Accept-Language': sprache } }),
  next: naechste,
});

test('NotSoDeFi: Englisch unter /, Deutsch unter /de', () => assert.deepEqual(PFADE, { en: '/', de: '/de' }));
test('NotSoDeFi: deutscher Browser kommt nach /de', async () => {
  const r = await onRequest(browser('de-DE,de;q=0.9,en;q=0.8'));
  assert.equal(r.status, 302); assert.equal(r.headers.get('Location'), '/de');
});
test('NotSoDeFi: englischer Browser bleibt, Kopfzeilen bleiben', async () => {
  const r = await onRequest(browser('en-US'));
  assert.equal(r.status, 200); assert.equal(r.headers.get('Content-Security-Policy'), "default-src 'self'");
});
test('NotSoDeFi: Weiche ohne Cookie und Speicher', () => {
  for (const f of ['../functions/index.js', '../rand/sprachwahl.mjs']) {
    assert.doesNotMatch(readFileSync(new URL(f, import.meta.url), 'utf8'), /Set-Cookie|localStorage/);
  }
});
