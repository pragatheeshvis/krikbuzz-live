// Run while the server is up: BASE=http://localhost:3000 npm test
const test = require('node:test'), assert = require('node:assert');
const base = process.env.BASE || 'http://localhost:3000';
test('health', async () => assert.deepEqual(await (await fetch(base + '/api/health')).json(), { status: 'ok' }));
test('replay is gapless and ordered', async () => {
  await new Promise(r => setTimeout(r, 6000));
  const ws = new WebSocket(base.replace('http', 'ws') + '/ws?matchId=demo&since=0'), seqs = [];
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.type === 'ball') seqs.push(m.seq); };
  await new Promise(r => setTimeout(r, 4000)); ws.close();
  assert(seqs.length > 1);
  seqs.slice(1).forEach((s, i) => assert.equal(s, seqs[i] + 1));
});
