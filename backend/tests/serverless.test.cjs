const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const request = require('supertest');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');

Object.assign(process.env, {
  NODE_ENV: 'test', KEYCLOAK_ISSUER: 'https://auth.example.com/realms/portfolio',
  KEYCLOAK_AUDIENCE: 'portfolio-api', CORS_ORIGINS: 'https://portfolio.example.com',
  DATABASE_URL: 'postgresql://test:test@127.0.0.1:1/unavailable',
});
const { getApplication } = require('../dist/serverless');
after(async () => { await (await getApplication()).close(); });

test('Vercel entry routes private requests, shares cold starts and reports unavailable storage', async () => {
  const entry = await import(pathToFileURL(resolve(__dirname, '../../api/[...path].js')));
  const server = createServer(entry.default);
  const pending = getApplication();
  assert.equal(getApplication(), pending);
  const app = await pending;
  assert.equal(app.getHttpServer().listening, false, 'serverless initialization must not bind a port');
  await request(server).get('/api/v1/admin/projects').expect(401);
  await request(server).post('/api/v1/admin/projects').send({ title: 'Unauthorized' }).expect(401);
  const health = await request(server).get('/api/v1/health').expect(503);
  assert.equal(health.body.statusCode, 503);
  assert.ok(!JSON.stringify(health.body).includes('postgresql://'));
});
