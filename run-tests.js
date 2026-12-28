const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const net = require('node:net');
let base;
let server;
async function getFreePort() {
  return await new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const port = probe.address().port;
      probe.close(err => err ? reject(err) : resolve(port));
    });
  });
}
const wait = ms => new Promise(r => setTimeout(r, ms));
async function request(method, route, body) {
  const options = { method, headers: { 'Content-Type': 'application/json' } };
  if (body !== undefined) options.body = JSON.stringify(body);
  const response = await fetch(base + route, options);
  return { status: response.status, body: await response.json() };
}
(async () => {
  try {
    const port = await getFreePort();
    base = `http://127.0.0.1:${port}`;
    server = spawn(process.execPath, [path.join(__dirname, '..', 'src', 'server.js')], { stdio: 'ignore', env: { ...process.env, PORT: String(port) } });
    let ready = false;
    for (let i = 0; i < 30; i++) {
      try { await fetch(base + '/api/inventory'); ready = true; break; } catch { await wait(200); }
    }
    assert.ok(ready, 'API server did not start');
    const results = [];
    let r = await request('GET', '/api/inventory');
    assert.equal(r.status, 200); assert.equal(r.body.count, 24);
    results.push('T01 NORMAL INPUT — GET /api/inventory: expected 200 and 24 records; observed ' + r.status + ' and ' + r.body.count + ' records — PASS');

    r = await request('POST', '/api/inventory', {});
    assert.equal(r.status, 400);
    results.push('T02 MISSING INPUT — POST {}: expected 400 Bad Request; observed ' + r.status + ' (' + r.body.error + ') — PASS');

    r = await request('POST', '/api/inventory', { sku: 'SKU-009', name: 'Sample D', quantity: -1, reorder_level: 3, role: 'owner' });
    assert.equal(r.status, 400); assert.match(r.body.error, /non-negative integer/);
    results.push('T03 CONSTRAINT VIOLATION — quantity -1: expected 400 Bad Request; observed ' + r.status + ' (' + r.body.error + ') — PASS');

    r = await request('POST', '/api/inventory', { sku: 'SKU-009', name: 'Sample D', quantity: 5, reorder_level: 3, role: 'owner' });
    assert.equal(r.status, 201); const newId = r.body.record_id;
    results.push('T04 CREATE — valid POST: expected 201 Created; observed ' + r.status + ' with ' + newId + ' — PASS');

    r = await request('PATCH', '/api/inventory/' + newId, { quantity: 7 });
    assert.equal(r.status, 200); assert.equal(r.body.quantity, 7);
    results.push('T05 UPDATE — PATCH quantity: expected 200 and quantity 7; observed ' + r.status + ' and quantity ' + r.body.quantity + ' — PASS');

    console.log(results.join('\n'));
    console.log('RESULT: ' + results.length + '/' + results.length + ' tests passed.');
  } catch (err) {
    console.error('TEST FAILURE:', err.message);
    process.exitCode = 1;
  } finally {
    if (server) server.kill();
  }
})();
