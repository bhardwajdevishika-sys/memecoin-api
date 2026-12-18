import test from 'node:test';
import assert from 'node:assert/strict';
import { memecoin, crypto, API } from '../index.js';

let calls = [];
globalThis.fetch = async (url, init = {}) => { calls.push({ url: String(url), init }); return new Response(JSON.stringify({ data: { ok: true } }), { status: 200 }); };
process.env.MEMECOINAPI_KEY = 'c2a_test';

test('every catalog endpoint has a function', () => {
  assert.equal(Object.keys(memecoin).length + Object.keys(crypto).length, 88);
  for (const f of [...Object.values(memecoin), ...Object.values(crypto)]) assert.equal(typeof f, 'function');
});

test('path, query and auth', async () => {
  calls = [];
  assert.deepEqual(await memecoin.firstBuyers('8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump', { limit: 5 }), { ok: true });
  assert.equal(calls[0].url, API + '/v1/memecoin/token/8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump/first-buyers?limit=5');
  assert.equal(calls[0].init.headers.authorization, 'Bearer c2a_test');
});

test('POST body', async () => {
  calls = [];
  await memecoin.prices({ mints: ['8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump'] });
  assert.equal(calls[0].init.method, 'POST');
  assert.deepEqual(JSON.parse(calls[0].init.body), { mints: ['8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump'] });
});

test('missing path value fails before any request', async () => {
  calls = [];
  assert.throws(() => memecoin.safety(), /Missing mint/);
  assert.equal(calls.length, 0);
});

test('missing key fails before any request', async () => {
  delete process.env.MEMECOINAPI_KEY; calls = [];
  await assert.rejects(memecoin.trending(), (e) => e.code === 'missing_api_key');
  assert.equal(calls.length, 0);
  process.env.MEMECOINAPI_KEY = 'c2a_test';
});

test('public crypto endpoints work without a key', async () => {
  delete process.env.MEMECOINAPI_KEY; calls = [];
  try {
    await crypto.status();
    await crypto.feed();
    assert.equal(calls.length, 2);
    for (const request of calls) assert.equal(request.init.headers.authorization, undefined);
    await assert.rejects(memecoin.trending(), (error) => error.code === 'missing_api_key');
  } finally {
    process.env.MEMECOINAPI_KEY = 'c2a_test';
  }
});

test('endpoint options forward caller abort and timeout', async () => {
  const original = globalThis.fetch;
  const keepAlive = setTimeout(() => {}, 5000);
  const controller = new AbortController();
  globalThis.fetch = (_url, { signal }) => new Promise((_resolve, reject) => {
    signal.addEventListener('abort', () => reject(signal.reason), { once: true });
  });
  try {
    const request = memecoin.launches({ signal: controller.signal });
    controller.abort();
    await assert.rejects(request, (error) => error.name === 'AbortError');
    await assert.rejects(memecoin.launches({ timeoutMs: 25 }), (error) => error.name === 'TimeoutError');
  } finally {
    clearTimeout(keepAlive);
    globalThis.fetch = original;
  }
});

test('base URL can be overridden per call or through the current environment', async () => {
  calls = [];
  await memecoin.launches({ baseUrl: 'https://example.test/', key: 'test' });
  assert.equal(calls[0].url, 'https://example.test/v1/memecoin/launches');
  process.env.MEMECOINAPI_URL = 'https://environment.test/';
  try {
    await memecoin.launches({ key: 'test' });
    assert.equal(calls[1].url, 'https://environment.test/v1/memecoin/launches');
  } finally {
    delete process.env.MEMECOINAPI_URL;
  }
});
