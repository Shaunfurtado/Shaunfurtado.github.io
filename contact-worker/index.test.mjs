import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.mjs';

const origin = 'https://shaunfurtado.is-a.dev';
const sample = { name: 'Test Visitor', email: 'visitor@example.com', message: 'Hello!' };

function inbox() {
  const entries = [];
  const env = {
    LIMITER: { limit: async () => ({ success: true }) },
    INBOX: { put: async (key, data) => entries.push({ key, data: JSON.parse(data) }) },
  };
  function send(fields = {}, headers = {}, method = 'POST') {
    const body = new URLSearchParams({ ...sample, ...fields });
    const request = new Request('https://worker.example.com/submit', {
      method,
      headers: {
        Origin: origin,
        'Content-Length': String(Buffer.byteLength(body.toString())),
        ...headers,
      },
      body: method === 'POST' ? body : undefined,
    });
    return worker.fetch(request, env);
  }
  return { env, entries, send };
}

test('only validated contact fields are saved, and nothing private is echoed', async () => {
  const { entries, send } = inbox();
  const result = await send({ name: '  Test Visitor  ', extra: 'ignore' });
  assert.equal(result.status, 201);
  assert.deepEqual(await result.json(), { ok: true });
  assert.equal(result.headers.get('access-control-allow-origin'), origin);
  assert.equal(entries.length, 1);
  assert.match(entries[0].key, /^message:/);
  const { received, ...fields } = entries[0].data;
  assert.ok(Date.parse(received));
  assert.deepEqual(fields, sample);
});

test('invalid requests and inbox reads do not write messages', async () => {
  const { entries, send, env } = inbox();
  for (const fields of [
    { name: ' ' },
    { email: 'bad' },
    { message: ' ' },
    { message: 'x'.repeat(4001) },
    { website: 'spam' },
  ]) {
    assert.equal((await send(fields)).status, 400);
  }
  assert.equal((await send({}, { Origin: 'https://invalid.example' })).status, 403);
  assert.equal((await send({}, {}, 'GET')).status, 405);
  assert.equal((await send({}, { 'Content-Length': '70000' })).status, 413);
  env.LIMITER.limit = async () => ({ success: false });
  assert.equal((await send()).status, 429);
  assert.equal(entries.length, 0);
});

test('a storage failure never reports a successful delivery', async () => {
  const { env, send } = inbox();
  env.INBOX.put = async () => {
    throw new Error('unavailable');
  };
  const result = await send();
  assert.equal(result.status, 503);
  assert.deepEqual(await result.json(), { ok: false });
});

test('native form submissions redirect to the portfolio after storage', async () => {
  const { entries, send } = inbox();
  const result = await send({}, { Accept: 'text/html' });
  assert.equal(entries.length, 1);
  assert.equal(result.status, 303);
  assert.equal(result.headers.get('location'), origin + '/thanks/');
});
