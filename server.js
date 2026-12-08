const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');
const QRCode = require('qrcode');
const { QUESTIONS } = require('./questions');

const BAU_CUA_FACES = ['bau', 'cua', 'tom', 'ca', 'ga', 'nai'];
const AVATARS = ['🦊', '🐸', '🐯', '🐰', '🐼', '🐷', '🐮', '🐵', '🦁', '🐔'];
const ALLOWED_REACTIONS = ['😂', '👏', '🔥', '😭', '🧧'];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createAppServer() {
  const app = express();
  const server = http.createServer(app);
  const io = new Server(server, {
    cors: { origin: '*' },
    pingInterval: 10000,
    pingTimeout: 10000
  });

  app.use(express.static(path.join(__dirname, 'public')));

  app.get('/health', (_req, res) => {
    res.json({ ok: true, rooms: rooms.size });
  });

  app.get('/tv', (_req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'tv.html'));
  });

  app.get('/play', (_req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'play.html'));
  });

  app.get('/api/qr', async (req, res) => {
    const url = String(req.query.url || '').trim();
    if (!url || url.length > 500) {
      return res.status(400).json({ error: 'Invalid URL' });
    }
    try {
      const dataUrl = await QRCode.toDataURL(url, {
        width: 320,
        margin: 2,
        color: { dark: '#3b0a0a', light: '#fff9eb' }
      });
      res.json({ dataUrl });
    } catch (err) {
      res.status(500).json({ error: 'QR generation failed' });
    }
  });

  const rooms = new Map();

  function generateRoomCode() {
    for (let i = 0; i < 50; i++) {
      const code = String(Math.floor(1000 + Math.random() * 9000));
      if (!rooms.has(code)) return code;
    }
    return String(Date.now()).slice(-4);
  }

  function clearRoomTimers(room) {
    if (room.timers.roundTimer) {
      clearTimeout(room.timers.roundTimer);
      room.timers.roundTimer = null;
    }
    if (room.timers.tickInterval) {
      clearInterval(room.timers.tickInterval);
      room.timers.tickInterval = null;
    }
  }

  function createRoom(hostSocketId) {
    const code = generateRoomCode();
    const room = {
      code,
      hostSocketId,
      mode: 'lobby',
      createdAt: Date.now(),
      lastActivity: Date.now(),
      players: new Map(),
      timers: { roundTimer: null, tickInterval: null },
      bauCua: {
        phase: 'betting',
        bets: {},
        lastBets: {},
        dice: ['bau', 'cua', 'tom'],
        results: []
      },
      keoCo: {
        phase: 'ready',
        ropePos: 0,
        countdown: 3,
        timeLeft: 20,
        redPulls: 0,
        bluePulls: 0,
        winner: null
      },
      doVui: {
        phase: 'idle',
        deck: [],
        qIndex: 0,
        buzzedPlayerId: null,
        lockedOutIds: [],
        timeLeft: 25,
        lastOutcome: null
      }
    };
    rooms.set(code, room);
    return room;
  }

  function getPublicPlayers(room) {
    return Array.from(room.players.values()).map((p) => ({
      id: p.id,
      name: p.name,
      avatar: p.avatar,
      coins: p.coins,
      score: p.score,
      team: p.team,
      connected: p.connected
    }));
  }

  function serializeRoom(room, includeAnswer = false) {
    const bauCuaTotals = { bau: 0, cua: 0, tom: 0, ca: 0, ga: 0, nai: 0 };
    const bauCuaBetters = { bau: [], cua: [], tom: [], ca: [], ga: [], nai: [] };
    for (const [pid, betMap] of Object.entries(room.bauCua.bets)) {
      const player = room.players.get(pid);
      for (const face of BAU_CUA_FACES) {
        const amt = betMap[face] || 0;
        if (amt > 0) {
          bauCuaTotals[face] += amt;
          if (player) {
            bauCuaBetters[face].push({
              id: pid,
              name: player.name,
              avatar: player.avatar,
              amount: amt
            });
          }
        }
      }
    }

    const q = room.doVui.deck[room.doVui.qIndex] || null;
    const buzzedPlayer = room.doVui.buzzedPlayerId
      ? room.players.get(room.doVui.buzzedPlayerId)
      : null;

    return {
      code: room.code,
      mode: room.mode,
      players: getPublicPlayers(room),
      bauCua: {
        phase: room.bauCua.phase,
        totals: bauCuaTotals,
        betters: bauCuaBetters,
        bets: room.bauCua.bets,
        lastBetIds: Object.keys(room.bauCua.lastBets),
        dice: room.bauCua.dice,
        results: room.bauCua.results
      },
      keoCo: {
        phase: room.keoCo.phase,
        ropePos: Math.round(room.keoCo.ropePos * 10) / 10,
        countdown: room.keoCo.countdown,
        timeLeft: room.keoCo.timeLeft,
        redPulls: room.keoCo.redPulls,
        bluePulls: room.keoCo.bluePulls,
        winner: room.keoCo.winner
      },
      doVui: {
        phase: room.doVui.phase,
        qIndex: room.doVui.qIndex,
        totalQuestions: room.doVui.deck.length,
        question: q
          ? {
              type: q.type,
              category: q.category,
              svg: q.svg || null,
              prompt: q.prompt,
              hint: q.hint,
              options: q.options,
              ...(includeAnswer || room.doVui.phase === 'answer'
                ? { answer: q.answer, explanation: q.explanation }
                : {})
            }
          : null,
        buzzedPlayerId: room.doVui.buzzedPlayerId,
        buzzedPlayerName: buzzedPlayer ? buzzedPlayer.name : null,
        buzzedPlayerAvatar: buzzedPlayer ? buzzedPlayer.avatar : null,
        lockedOutIds: room.doVui.lockedOutIds,
        timeLeft: room.doVui.timeLeft,
        lastOutcome: room.doVui.lastOutcome
      }
    };
  }

  function broadcastRoom(room) {
    room.lastActivity = Date.now();
    io.to(`room:${room.code}`).emit('room:state', serializeRoom(room));
  }

  function assignBalancedTeam(room) {
    let red = 0;
    let blue = 0;
    for (const p of room.players.values()) {
      if (p.team === 'red') red++;
      else blue++;
    }
    return red <= blue ? 'red' : 'blue';
  }

  function settleBauCua(room) {
    const dice = [
      BAU_CUA_FACES[Math.floor(Math.random() * BAU_CUA_FACES.length)],
      BAU_CUA_FACES[Math.floor(Math.random() * BAU_CUA_FACES.length)],
      BAU_CUA_FACES[Math.floor(Math.random() * BAU_CUA_FACES.length)]
    ];
    const counts = {};
    for (const f of dice) counts[f] = (counts[f] || 0) + 1;

    const results = [];
    for (const [playerId, betMap] of Object.entries(room.bauCua.bets)) {
      const player = room.players.get(playerId);
      if (!player) continue;
      let totalBet = 0;
      let payout = 0;
      for (const face of BAU_CUA_FACES) {
        const amt = betMap[face] || 0;
        if (amt > 0) {
          totalBet += amt;
          const hits = counts[face] || 0;
          if (hits > 0) {
            payout += amt * (hits + 1);
          }
        }
      }
      if (totalBet > 0) {
        player.coins += payout;
        const net = payout - totalBet;
        if (net > 0) player.score += Math.round(net / 10);
        results.push({
          playerId,
          name: player.name,
          avatar: player.avatar,
          totalBet,
          payout,
          net
        });
      }
    }
    results.sort((a, b) => b.net - a.net);
    room.bauCua.dice = dice;
    room.bauCua.results = results;
    room.bauCua.phase = 'result';
    broadcastRoom(room);
  }

  function finishKeoCo(room) {
    clearRoomTimers(room);
    room.keoCo.phase = 'result';
    let winner = 'draw';
    if (room.keoCo.ropePos <= -5) winner = 'red';
    else if (room.keoCo.ropePos >= 5) winner = 'blue';
    else if (room.keoCo.redPulls > room.keoCo.bluePulls) winner = 'red';
    else if (room.keoCo.bluePulls > room.keoCo.redPulls) winner = 'blue';

    room.keoCo.winner = winner;
    if (winner === 'red' || winner === 'blue') {
      for (const p of room.players.values()) {
        if (p.team === winner) {
          p.coins += 150;
          p.score += 100;
        } else {
          p.coins += 30;
        }
      }
    } else {
      for (const p of room.players.values()) {
        p.coins += 60;
      }
    }
    broadcastRoom(room);
  }

  function startDoVuiQuestion(room) {
    clearRoomTimers(room);
    if (room.doVui.qIndex >= room.doVui.deck.length) {
      room.doVui.phase = 'finished';
      broadcastRoom(room);
      return;
    }
    room.doVui.phase = 'question';
    room.doVui.buzzedPlayerId = null;
    room.doVui.lockedOutIds = [];
    room.doVui.timeLeft = 25;
    room.doVui.lastOutcome = null;
    broadcastRoom(room);

    room.timers.tickInterval = setInterval(() => {
      if (room.mode !== 'do-vui') return clearRoomTimers(room);
      if (room.doVui.phase !== 'question' && room.doVui.phase !== 'buzzed') return;

      room.doVui.timeLeft -= 1;
      if (room.doVui.timeLeft <= 0) {
        if (room.doVui.phase === 'buzzed') {
          const pid = room.doVui.buzzedPlayerId;
          const p = room.players.get(pid);
          if (p) p.score = Math.max(0, p.score - 20);
          if (pid && !room.doVui.lockedOutIds.includes(pid)) {
            room.doVui.lockedOutIds.push(pid);
          }
          const connectedCount = Array.from(room.players.values()).filter((x) => x.connected).length;
          if (room.doVui.lockedOutIds.length >= Math.max(1, connectedCount)) {
            const q = room.doVui.deck[room.doVui.qIndex];
            clearRoomTimers(room);
            room.doVui.phase = 'answer';
            room.doVui.lastOutcome = {
              correct: false,
              playerName: p ? p.name : 'Người chơi',
              answerText: q.options[q.answer],
              explanation: 'Hết giờ trả lời! ' + q.explanation
            };
          } else {
            room.doVui.phase = 'question';
            room.doVui.buzzedPlayerId = null;
            room.doVui.timeLeft = 15;
            room.doVui.lastOutcome = {
              correct: false,
              playerName: p ? p.name : '',
              explanation: `${p ? p.name : 'Người chơi'} hết giờ! Người khác bấm chuông tiếp đi!`
            };
          }
        } else {
          const q = room.doVui.deck[room.doVui.qIndex];
          clearRoomTimers(room);
          room.doVui.phase = 'answer';
          room.doVui.lastOutcome = {
            correct: false,
            playerName: null,
            answerText: q.options[q.answer],
            explanation: 'Hết giờ! ' + q.explanation
          };
        }
      }
      broadcastRoom(room);
    }, 1000);
  }

  io.on('connection', (socket) => {
    socket.on('host:createRoom', (_, ack) => {
      const room = createRoom(socket.id);
      socket.join(`room:${room.code}`);
      socket.data.role = 'host';
      socket.data.roomCode = room.code;
      if (typeof ack === 'function') ack({ ok: true, state: serializeRoom(room) });
    });

    socket.on('host:attachRoom', ({ roomCode }, ack) => {
      const code = String(roomCode || '').trim();
      const room = rooms.get(code);
      if (!room) {
        if (typeof ack === 'function') ack({ ok: false, error: 'Không tìm thấy phòng' });
        return;
      }
      room.hostSocketId = socket.id;
      socket.join(`room:${room.code}`);
      socket.data.role = 'host';
      socket.data.roomCode = room.code;
      if (typeof ack === 'function') ack({ ok: true, state: serializeRoom(room) });
    });

    socket.on('player:join', ({ roomCode, playerId, name, avatar }, ack) => {
      const code = String(roomCode || '').trim();
      const room = rooms.get(code);
      if (!room) {
        if (typeof ack === 'function') ack({ ok: false, error: 'Mã phòng không tồn tại. Kiểm tra lại trên màn hình TV nhé!' });
        return;
      }

      const cleanName = String(name || '').trim().slice(0, 18);
      if (!cleanName) {
        if (typeof ack === 'function') ack({ ok: false, error: 'Vui lòng nhập tên của bạn' });
        return;
      }

      const pid = String(playerId || '').trim() || `p_${Math.random().toString(36).slice(2, 10)}`;
      let player = room.players.get(pid);
      if (player) {
        player.socketId = socket.id;
        player.name = cleanName;
        if (avatar && AVATARS.includes(avatar)) player.avatar = avatar;
        player.connected = true;
      } else {
        player = {
          id: pid,
          socketId: socket.id,
          name: cleanName,
          avatar: AVATARS.includes(avatar) ? avatar : AVATARS[room.players.size % AVATARS.length],
          coins: 1000,
          score: 0,
          team: assignBalancedTeam(room),
          connected: true,
          lastPullAt: 0
        };
        room.players.set(pid, player);
      }

      socket.join(`room:${room.code}`);
      socket.data.role = 'player';
      socket.data.roomCode = room.code;
      socket.data.playerId = pid;

      broadcastRoom(room);
      if (typeof ack === 'function') ack({ ok: true, playerId: pid, state: serializeRoom(room) });
    });

    function getHostRoom() {
      if (socket.data.role !== 'host') return null;
      const room = rooms.get(socket.data.roomCode);
      if (!room || room.hostSocketId !== socket.id) return null;
      return room;
    }

    function getPlayerCtx() {
      if (socket.data.role !== 'player') return null;
      const room = rooms.get(socket.data.roomCode);
      if (!room) return null;
      const player = room.players.get(socket.data.playerId);
      if (!player) return null;
      return { room, player };
    }

    socket.on('host:setMode', ({ mode }) => {
      const room = getHostRoom();
      if (!room) return;
      if (!['lobby', 'bau-cua', 'keo-co', 'do-vui'].includes(mode)) return;

      clearRoomTimers(room);
      // Refund any pending Bau Cua bets if switching away during betting
      if (room.mode === 'bau-cua' && room.bauCua.phase === 'betting') {
        for (const [pid, betMap] of Object.entries(room.bauCua.bets)) {
          const p = room.players.get(pid);
          if (!p) continue;
          for (const amt of Object.values(betMap)) p.coins += amt || 0;
        }
        room.bauCua.bets = {};
      }

      room.mode = mode;
      if (mode === 'bau-cua') {
        room.bauCua.phase = 'betting';
        room.bauCua.bets = {};
        room.bauCua.results = [];
      } else if (mode === 'keo-co') {
        room.keoCo = {
          phase: 'ready',
          ropePos: 0,
          countdown: 3,
          timeLeft: 20,
          redPulls: 0,
          bluePulls: 0,
          winner: null
        };
      } else if (mode === 'do-vui') {
        room.doVui = {
          phase: 'idle',
          deck: shuffle(QUESTIONS).slice(0, 10),
          qIndex: 0,
          buzzedPlayerId: null,
          lockedOutIds: [],
          timeLeft: 25,
          lastOutcome: null
        };
      }
      broadcastRoom(room);
    });

    // --- BẦU CUA ---
    socket.on('bauCua:placeBet', ({ face, amount }, ack) => {
      const ctx = getPlayerCtx();
      if (!ctx) return;
      const { room, player } = ctx;
      if (room.mode !== 'bau-cua' || room.bauCua.phase !== 'betting') {
        if (typeof ack === 'function') ack({ ok: false, error: 'Đã khóa đặt cược!' });
        return;
      }
      if (!BAU_CUA_FACES.includes(face)) return;
      const betAmt = Math.min(player.coins, Math.max(0, Math.floor(Number(amount) || 0)));
      if (betAmt <= 0) {
        if (typeof ack === 'function') ack({ ok: false, error: 'Không đủ xu!' });
        return;
      }

      player.coins -= betAmt;
      if (!room.bauCua.bets[player.id]) room.bauCua.bets[player.id] = {};
      room.bauCua.bets[player.id][face] = (room.bauCua.bets[player.id][face] || 0) + betAmt;
      broadcastRoom(room);
      if (typeof ack === 'function') ack({ ok: true });
    });

    socket.on('bauCua:clearBets', () => {
      const ctx = getPlayerCtx();
      if (!ctx) return;
      const { room, player } = ctx;
      if (room.mode !== 'bau-cua' || room.bauCua.phase !== 'betting') return;
      const betMap = room.bauCua.bets[player.id];
      if (!betMap) return;
      for (const amt of Object.values(betMap)) {
        player.coins += amt || 0;
      }
      delete room.bauCua.bets[player.id];
      broadcastRoom(room);
    });

    socket.on('bauCua:requestGift', () => {
      const ctx = getPlayerCtx();
      if (!ctx) return;
      const { room, player } = ctx;
      if (player.coins < 100) {
        player.coins += 500;
        broadcastRoom(room);
      }
    });

    socket.on('bauCua:roll', () => {
      const room = getHostRoom();
      if (!room || room.mode !== 'bau-cua' || room.bauCua.phase !== 'betting') return;
      clearRoomTimers(room);
      for (const [pid, betMap] of Object.entries(room.bauCua.bets)) {
        const hasAny = Object.values(betMap).some((v) => v > 0);
        if (hasAny) room.bauCua.lastBets[pid] = { ...betMap };
      }
      room.bauCua.phase = 'shaking';
      broadcastRoom(room);
      room.timers.roundTimer = setTimeout(() => {
        if (room.mode === 'bau-cua' && room.bauCua.phase === 'shaking') {
          settleBauCua(room);
        }
      }, 2200);
    });

    socket.on('bauCua:rebet', (_payload, ack) => {
      const ctx = getPlayerCtx();
      if (!ctx) return;
      const { room, player } = ctx;
      if (room.mode !== 'bau-cua' || room.bauCua.phase !== 'betting') return;
      const prev = room.bauCua.lastBets[player.id];
      if (!prev) return;
      if (room.bauCua.bets[player.id] && Object.values(room.bauCua.bets[player.id]).some((v) => v > 0)) {
        if (typeof ack === 'function') ack({ ok: false, error: 'Bạn đã đặt ván này rồi!' });
        return;
      }
      let needed = 0;
      for (const amt of Object.values(prev)) needed += amt || 0;
      if (needed <= 0 || player.coins < needed) {
        if (typeof ack === 'function') ack({ ok: false, error: 'Không đủ xu để đặt lại!' });
        return;
      }
      player.coins -= needed;
      room.bauCua.bets[player.id] = { ...prev };
      broadcastRoom(room);
      if (typeof ack === 'function') ack({ ok: true });
    });

    socket.on('player:react', ({ emoji }) => {
      const ctx = getPlayerCtx();
      if (!ctx) return;
      const { room, player } = ctx;
      if (!ALLOWED_REACTIONS.includes(emoji)) return;
      const now = Date.now();
      if (now - (player.lastReactAt || 0) < 350) return;
      player.lastReactAt = now;
      io.to(`room:${room.code}`).emit('tv:reaction', {
        playerName: player.name,
        avatar: player.avatar,
        emoji
      });
    });

    socket.on('bauCua:nextRound', () => {
      const room = getHostRoom();
      if (!room || room.mode !== 'bau-cua') return;
      clearRoomTimers(room);
      room.bauCua.phase = 'betting';
      room.bauCua.bets = {};
      room.bauCua.results = [];
      broadcastRoom(room);
    });

    // --- KÉO CO ---
    socket.on('keoCo:switchTeam', () => {
      const ctx = getPlayerCtx();
      if (!ctx) return;
      const { room, player } = ctx;
      if (room.mode !== 'keo-co' || room.keoCo.phase !== 'ready') return;
      player.team = player.team === 'red' ? 'blue' : 'red';
      broadcastRoom(room);
    });

    socket.on('keoCo:start', () => {
      const room = getHostRoom();
      if (!room || room.mode !== 'keo-co' || room.keoCo.phase !== 'ready') return;
      clearRoomTimers(room);
      room.keoCo.phase = 'countdown';
      room.keoCo.countdown = 3;
      room.keoCo.ropePos = 0;
      room.keoCo.redPulls = 0;
      room.keoCo.bluePulls = 0;
      room.keoCo.timeLeft = 20;
      room.keoCo.winner = null;
      broadcastRoom(room);

      room.timers.tickInterval = setInterval(() => {
        if (room.mode !== 'keo-co') return clearRoomTimers(room);
        if (room.keoCo.phase === 'countdown') {
          room.keoCo.countdown -= 1;
          if (room.keoCo.countdown <= 0) {
            room.keoCo.phase = 'pulling';
          }
          broadcastRoom(room);
        } else if (room.keoCo.phase === 'pulling') {
          room.keoCo.timeLeft -= 1;
          if (room.keoCo.timeLeft <= 0) {
            finishKeoCo(room);
          } else {
            broadcastRoom(room);
          }
        }
      }, 1000);
    });

    socket.on('keoCo:pull', () => {
      const ctx = getPlayerCtx();
      if (!ctx) return;
      const { room, player } = ctx;
      if (room.mode !== 'keo-co' || room.keoCo.phase !== 'pulling') return;

      const now = Date.now();
      if (now - (player.lastPullAt || 0) < 55) return; // max ~18 taps/s
      player.lastPullAt = now;

      let teamCount = 0;
      for (const p of room.players.values()) {
        if (p.connected && p.team === player.team) teamCount++;
      }
      const step = 3.2 / Math.sqrt(Math.max(1, teamCount));

      if (player.team === 'red') {
        room.keoCo.redPulls += 1;
        room.keoCo.ropePos = Math.max(-100, room.keoCo.ropePos - step);
      } else {
        room.keoCo.bluePulls += 1;
        room.keoCo.ropePos = Math.min(100, room.keoCo.ropePos + step);
      }

      if (Math.abs(room.keoCo.ropePos) >= 100) {
        finishKeoCo(room);
      } else {
        broadcastRoom(room);
      }
    });

    socket.on('keoCo:reset', () => {
      const room = getHostRoom();
      if (!room || room.mode !== 'keo-co') return;
      clearRoomTimers(room);
      room.keoCo = {
        phase: 'ready',
        ropePos: 0,
        countdown: 3,
        timeLeft: 20,
        redPulls: 0,
        bluePulls: 0,
        winner: null
      };
      broadcastRoom(room);
    });

    // --- ĐUỔI HÌNH BẮT CHỮ / ĐỐ VUI ---
    socket.on('doVui:start', () => {
      const room = getHostRoom();
      if (!room || room.mode !== 'do-vui') return;
      room.doVui.deck = shuffle(QUESTIONS).slice(0, 10);
      room.doVui.qIndex = 0;
      startDoVuiQuestion(room);
    });

    socket.on('doVui:buzz', () => {
      const ctx = getPlayerCtx();
      if (!ctx) return;
      const { room, player } = ctx;
      if (room.mode !== 'do-vui' || room.doVui.phase !== 'question') return;
      if (room.doVui.lockedOutIds.includes(player.id)) return;

      room.doVui.phase = 'buzzed';
      room.doVui.buzzedPlayerId = player.id;
      room.doVui.timeLeft = 10;
      room.doVui.lastOutcome = null;
      broadcastRoom(room);
    });

    socket.on('doVui:submitAnswer', ({ optionIndex }) => {
      const ctx = getPlayerCtx();
      if (!ctx) return;
      const { room, player } = ctx;
      if (room.mode !== 'do-vui' || room.doVui.phase !== 'buzzed') return;
      if (room.doVui.buzzedPlayerId !== player.id) return;

      const q = room.doVui.deck[room.doVui.qIndex];
      if (!q) return;

      const idx = Number(optionIndex);
      if (idx === q.answer) {
        clearRoomTimers(room);
        player.score += 100;
        player.coins += 150;
        room.doVui.phase = 'answer';
        room.doVui.lastOutcome = {
          correct: true,
          playerName: player.name,
          answerText: q.options[q.answer],
          explanation: q.explanation
        };
      } else {
        player.score = Math.max(0, player.score - 30);
        if (!room.doVui.lockedOutIds.includes(player.id)) {
          room.doVui.lockedOutIds.push(player.id);
        }
        const connectedCount = Array.from(room.players.values()).filter((x) => x.connected).length;
        if (room.doVui.lockedOutIds.length >= Math.max(1, connectedCount)) {
          clearRoomTimers(room);
          room.doVui.phase = 'answer';
          room.doVui.lastOutcome = {
            correct: false,
            playerName: player.name,
            answerText: q.options[q.answer],
            explanation: `Sai mất rồi! Đáp án đúng: ${q.options[q.answer]}. ${q.explanation}`
          };
        } else {
          room.doVui.phase = 'question';
          room.doVui.buzzedPlayerId = null;
          room.doVui.timeLeft = 15;
          room.doVui.lastOutcome = {
            correct: false,
            playerName: player.name,
            explanation: `${player.name} chọn chưa đúng! Người khác bấm chuông tiếp đi!`
          };
        }
      }
      broadcastRoom(room);
    });

    socket.on('doVui:nextQuestion', () => {
      const room = getHostRoom();
      if (!room || room.mode !== 'do-vui') return;
      room.doVui.qIndex += 1;
      startDoVuiQuestion(room);
    });

    socket.on('disconnect', () => {
      const code = socket.data.roomCode;
      const room = rooms.get(code);
      if (!room) return;
      if (socket.data.role === 'player' && socket.data.playerId) {
        const player = room.players.get(socket.data.playerId);
        if (player && player.socketId === socket.id) {
          player.connected = false;
          broadcastRoom(room);
        }
      }
    });
  });

  // Periodic cleanup of rooms older than 4 hours with no activity
  const cleanupInterval = setInterval(() => {
    const cutoff = Date.now() - 4 * 60 * 60 * 1000;
    for (const [code, room] of rooms.entries()) {
      if (room.lastActivity < cutoff) {
        clearRoomTimers(room);
        rooms.delete(code);
      }
    }
  }, 15 * 60 * 1000);
  cleanupInterval.unref();

  return { app, server, io, rooms, close: () => {
    clearInterval(cleanupInterval);
    for (const room of rooms.values()) clearRoomTimers(room);
    io.close();
    server.close();
  }};
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  const { server } = createAppServer();
  server.listen(port, '0.0.0.0', () => {
    console.log(`Hoi Lang Game server listening on http://0.0.0.0:${port}`);
  });
}

module.exports = { createAppServer, BAU_CUA_FACES };
