const test = require('node:test');
const assert = require('node:assert/strict');
const { io: Client } = require('socket.io-client');
const { createAppServer } = require('../server');

function emitAck(socket, event, payload) {
  return new Promise((resolve) => {
    socket.emit(event, payload, (res) => resolve(res));
  });
}

function waitForState(socket, predicate, timeoutMs = 4000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      socket.off('room:state', onState);
      reject(new Error('Timed out waiting for room:state'));
    }, timeoutMs);
    function onState(state) {
      if (predicate(state)) {
        clearTimeout(timer);
        socket.off('room:state', onState);
        resolve(state);
      }
    }
    socket.on('room:state', onState);
  });
}

test('Hoi Lang multiplayer server supports room, QR, Bau Cua, Keo Co, and Do Vui', async () => {
  const { server, close } = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  // 1. Health & QR endpoints
  const healthRes = await fetch(`${baseUrl}/health`);
  assert.equal(healthRes.status, 200);
  const healthJson = await healthRes.json();
  assert.equal(healthJson.ok, true);

  const qrRes = await fetch(`${baseUrl}/api/qr?url=${encodeURIComponent(`${baseUrl}/play?room=1234`)}`);
  assert.equal(qrRes.status, 200);
  const qrJson = await qrRes.json();
  assert.ok(qrJson.dataUrl.startsWith('data:image/png;base64,'));

  const host = Client(baseUrl);
  const p1 = Client(baseUrl);
  const p2 = Client(baseUrl);
  await Promise.all([
    new Promise((r) => host.on('connect', r)),
    new Promise((r) => p1.on('connect', r)),
    new Promise((r) => p2.on('connect', r))
  ]);

  try {
    // 2. Host creates room & 2 players join
    const created = await emitAck(host, 'host:createRoom', null);
    assert.equal(created.ok, true);
    const roomCode = created.state.code;
    assert.match(roomCode, /^\d{4}$/);

    const j1 = await emitAck(p1, 'player:join', { roomCode, name: 'Bố', avatar: '🐯' });
    const j2 = await emitAck(p2, 'player:join', { roomCode, name: 'Mẹ', avatar: '🐰' });
    assert.equal(j1.ok, true);
    assert.equal(j2.ok, true);
    assert.equal(j2.state.players.length, 2);
    assert.notEqual(j2.state.players[0].team, j2.state.players[1].team);

    // 3. Bau Cua flow
    const bcStateReady = waitForState(host, (s) => s.mode === 'bau-cua' && s.bauCua.phase === 'betting');
    host.emit('host:setMode', { mode: 'bau-cua' });
    await bcStateReady;

    const betAck = await emitAck(p1, 'bauCua:placeBet', { face: 'bau', amount: 200 });
    assert.equal(betAck.ok, true);

    const bcResultPromise = waitForState(host, (s) => s.mode === 'bau-cua' && s.bauCua.phase === 'result', 4000);
    host.emit('bauCua:roll');
    const bcResult = await bcResultPromise;
    assert.equal(bcResult.bauCua.dice.length, 3);
    assert.equal(bcResult.bauCua.results.length, 1);
    assert.equal(bcResult.bauCua.betters.bau.length, 1);

    // Next round + Rebet + Live Reaction
    const bcNext = waitForState(host, (s) => s.mode === 'bau-cua' && s.bauCua.phase === 'betting');
    host.emit('bauCua:nextRound');
    await bcNext;

    const rebetAck = await emitAck(p1, 'bauCua:rebet', null);
    assert.equal(rebetAck.ok, true);

    const rxPromise = new Promise((resolve) => host.once('tv:reaction', resolve));
    p2.emit('player:react', { emoji: '🧧' });
    const rx = await rxPromise;
    assert.equal(rx.emoji, '🧧');

    // 4. Keo Co flow
    const kcReady = waitForState(host, (s) => s.mode === 'keo-co' && s.keoCo.phase === 'ready');
    host.emit('host:setMode', { mode: 'keo-co' });
    await kcReady;

    const kcPulling = waitForState(host, (s) => s.mode === 'keo-co' && s.keoCo.phase === 'pulling', 5000);
    host.emit('keoCo:start');
    await kcPulling;

    const afterPull = waitForState(host, (s) => s.mode === 'keo-co' && s.keoCo.redPulls > 0);
    p1.emit('keoCo:pull');
    const kcAfter = await afterPull;
    assert.ok(kcAfter.keoCo.ropePos < 0);

    // 5. Do Vui flow
    const dvIdle = waitForState(host, (s) => s.mode === 'do-vui' && s.doVui.phase === 'idle');
    host.emit('host:setMode', { mode: 'do-vui' });
    await dvIdle;

    const dvQuestion = waitForState(host, (s) => s.mode === 'do-vui' && s.doVui.phase === 'question');
    host.emit('doVui:start');
    await dvQuestion;

    const dvBuzzed = waitForState(host, (s) => s.mode === 'do-vui' && s.doVui.phase === 'buzzed');
    p2.emit('doVui:buzz');
    const buzzState = await dvBuzzed;
    assert.equal(buzzState.doVui.buzzedPlayerId, j2.playerId);

    const dvAfterSubmit = waitForState(host, (s) => s.mode === 'do-vui' && (s.doVui.phase === 'answer' || s.doVui.phase === 'question'));
    p2.emit('doVui:submitAnswer', { optionIndex: 0 });
    await dvAfterSubmit;
  } finally {
    host.disconnect();
    p1.disconnect();
    p2.disconnect();
    close();
  }
});
