// Run from the repo root:  npm test
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';
import express from 'express';
import { createLeadStore, createRateLimiter, HONEYPOT_FIELD, Lead, leadsRouter, LeadStore, parseLead } from './leads';

const valid = {
  waitlist: {
    type: 'waitlist',
    email: 'a@example.com',
    role: 'family',
    country: 'Bangladesh',
    language: 'bn',
    consent: true,
  },
  partner: {
    type: 'partner',
    name: 'A',
    organisation: 'Org',
    role: 'Lead',
    email: 'a@example.com',
    message: 'Hi',
    consent: true,
  },
  general: { type: 'general', name: 'A', email: 'a@example.com', topic: 'safety', message: 'Hi\nthere', consent: true },
};

test('accepts each form and keeps only listed fields', () => {
  for (const body of Object.values(valid)) {
    const parsed = parseLead({ ...body, symptoms: 'should be dropped' });
    assert.equal(parsed.status, 'ok');
    if (parsed.status === 'ok') assert.equal('symptoms' in parsed.lead.fields, false);
  }
});

test('rejects missing consent, bad email, unknown choice, long or non-text values', () => {
  const cases = [
    { ...valid.general, consent: 'true' },
    { ...valid.general, email: 'nope' },
    { ...valid.general, topic: 'other' },
    { ...valid.general, message: 'x'.repeat(2001) },
    { ...valid.general, name: ['A'] },
    { ...valid.general, type: 'admin' },
    null,
  ];
  for (const body of cases) assert.equal(parseLead(body).status, 'invalid', JSON.stringify(body)?.slice(0, 80));
});

test('rate limiter allows again after the window', () => {
  let time = 0;
  const allow = createRateLimiter({ limit: 2, windowMs: 100, now: () => time });
  assert.deepEqual([allow('a'), allow('a'), allow('a'), allow('b')], [true, true, false, true]);
  time = 101;
  assert.equal(allow('a'), true);
});

test('production without a webhook has no store', () => {
  assert.equal(createLeadStore({ NODE_ENV: 'production' }), null);
  assert.notEqual(createLeadStore({}), null);
});

async function serve(store: LeadStore | null, limit = 100) {
  const app = express();
  app.use('/api/leads', leadsRouter(store, createRateLimiter({ limit })));
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/leads`;
  const post = async (body: string, type = 'application/json') =>
    (await fetch(url, { method: 'POST', headers: { 'Content-Type': type }, body })).status;
  return { post, close: () => server.close() };
}

test('endpoint: stores, drops spam, and answers errors generically', async () => {
  const saved: Lead[] = [];
  const { post, close } = await serve({ save: async (lead) => void saved.push(lead) });
  for (const body of Object.values(valid)) assert.equal(await post(JSON.stringify(body)), 200);
  assert.equal(saved.length, 3);
  assert.equal(await post(JSON.stringify({ ...valid.general, [HONEYPOT_FIELD]: 'bot' })), 200);
  assert.equal(saved.length, 3);
  assert.equal(await post('{bad'), 400);
  assert.equal(await post(JSON.stringify({ ...valid.general, message: 'x'.repeat(20_000) })), 413);
  assert.equal(await post('type=general', 'application/x-www-form-urlencoded'), 415);
  close();
});

test('endpoint: 429 over the limit', async () => {
  const { post, close } = await serve({ save: async () => {} }, 2);
  const body = JSON.stringify(valid.general);
  assert.deepEqual([await post(body), await post(body), await post(body)], [200, 200, 429]);
  close();
});

test('endpoint: store failure is 502, no store is 503', async () => {
  const failing = await serve({ save: async () => Promise.reject(new Error('down')) });
  assert.equal(await failing.post(JSON.stringify(valid.general)), 502);
  failing.close();
  const none = await serve(null);
  assert.equal(await none.post(JSON.stringify(valid.general)), 503);
  none.close();
});
