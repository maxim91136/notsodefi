import { test } from 'node:test';
import assert from 'node:assert/strict';

const { onRequest } = await import('../functions/_middleware.js');
const call = (u) => onRequest({ request: new Request(u), next: () => 'asset' });

test('pages.dev forwards to the domain with path and query, everything else passes', () => {
  const r = call('https://notsodefi.pages.dev/de/projects/kaspa?x=1');
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('location'), 'https://notsodefi.com/de/projects/kaspa?x=1');
  assert.equal(call('https://notsodefi.com/de'), 'asset');
  assert.equal(call('https://abc123.notsodefi.pages.dev/de'), 'asset');
});
