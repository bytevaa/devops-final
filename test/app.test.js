const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { Client } = require('pg');
const app = require('../src/app');

let server;
let url;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  url = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('GET /', async () => {
  const res = await fetch(`${url}/`);
  assert.strictEqual(await res.text(), 'DevOps Final Project');
});

test('GET /health', async () => {
  const res = await fetch(`${url}/health`);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});

test('GET /metrics', async () => {
  const res = await fetch(`${url}/metrics`);
  const body = await res.text();
  assert.match(body, /http_requests_total/);
  assert.match(body, /process_cpu_user_seconds_total/);
});

test('PostgreSQL is reachable', { skip: !process.env.DATABASE_URL }, async () => {
  const db = new Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  const result = await db.query('SELECT 1 AS ok');
  await db.end();
  assert.strictEqual(result.rows[0].ok, 1);
});
