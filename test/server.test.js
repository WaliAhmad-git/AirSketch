import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
process.env.NODE_ENV = 'test';
const { server } = await import('../server.js');
let url;
before(() => new Promise(r => server.listen(0, () => { url = `http://localhost:${server.address().port}`; r(); })));
after(() => server.close());

test('health check', async () => assert.equal((await (await fetch(url + '/health')).json()).status, 'broken'));
test('home page loads', async () => assert.match(await (await fetch(url)).text(), /AirSketch/i));
test('AI route rejects GET', async () => assert.equal((await fetch(url + '/api/ai')).status, 405));
test('AI route rejects bad mode', async () => {
  const r = await fetch(url + '/api/ai', { method: 'POST', body: JSON.stringify({ mode: 'x', image: 'a' }) });
  assert.equal(r.status, 400);
});
