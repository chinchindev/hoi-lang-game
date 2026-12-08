const FACE_META = {
  bau: { emoji: '🍐', name: 'Bầu' },
  cua: { emoji: '🦀', name: 'Cua' },
  tom: { emoji: '🦐', name: 'Tôm' },
  ca: { emoji: '🐟', name: 'Cá' },
  ga: { emoji: '🐓', name: 'Gà' },
  nai: { emoji: '🦌', name: 'Nai' }
};

const socket = io();
let currentState = null;
let prevBcPhase = null;
let prevKcPhase = null;
let prevDvPhase = null;

const $ = (id) => document.getElementById(id);

$('btnMute').addEventListener('click', () => {
  const next = !window.SFX.isMuted();
  window.SFX.setMuted(next);
  $('btnMute').textContent = next ? '🔇 Đã tắt tiếng' : '🔊 Âm thanh';
});

$('btnLobby').addEventListener('click', () => {
  socket.emit('host:setMode', { mode: 'lobby' });
});

document.querySelectorAll('[data-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.SFX.tap();
    socket.emit('host:setMode', { mode: btn.dataset.mode });
  });
});

$('btnBcRoll').addEventListener('click', () => {
  window.SFX.shake();
  socket.emit('bauCua:roll');
});
$('btnBcNext').addEventListener('click', () => {
  window.SFX.tap();
  socket.emit('bauCua:nextRound');
});

$('btnKcStart').addEventListener('click', () => {
  window.SFX.buzz();
  socket.emit('keoCo:start');
});
$('btnKcReset').addEventListener('click', () => {
  window.SFX.tap();
  socket.emit('keoCo:reset');
});

$('btnDvStart').addEventListener('click', () => {
  window.SFX.tap();
  socket.emit('doVui:start');
});
$('btnDvNext').addEventListener('click', () => {
  window.SFX.tap();
  socket.emit('doVui:nextQuestion');
});

async function loadQr(roomCode) {
  const joinUrl = `${window.location.origin}/play?room=${roomCode}`;
  $('joinUrlText').textContent = joinUrl;
  try {
    const res = await fetch(`/api/qr?url=${encodeURIComponent(joinUrl)}`);
    const data = await res.json();
    if (data.dataUrl) $('qrImg').src = data.dataUrl;
  } catch (_) {}
}

function initHostRoom() {
  const saved = sessionStorage.getItem('tvRoomCode');
  if (saved) {
    socket.emit('host:attachRoom', { roomCode: saved }, (res) => {
      if (res && res.ok) {
        renderState(res.state);
        loadQr(res.state.code);
      } else {
        createNewRoom();
      }
    });
  } else {
    createNewRoom();
  }
}

function createNewRoom() {
  socket.emit('host:createRoom', null, (res) => {
    if (res && res.ok) {
      sessionStorage.setItem('tvRoomCode', res.state.code);
      renderState(res.state);
      loadQr(res.state.code);
    }
  });
}

socket.on('connect', initHostRoom);
socket.on('room:state', renderState);
socket.on('tv:reaction', spawnReaction);

// === FIREWORKS ===
const fxCanvas = $('fxCanvas');
const fxCtx = fxCanvas.getContext('2d');
let particles = [];
let fxAnimId = null;

function resizeFx() {
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeFx);
resizeFx();

function launchFireworks(bursts = 4) {
  const colors = ['#ffd86b', '#ff4d4d', '#5cf09d', '#4fc3f7', '#ff80ab', '#ffffff'];
  for (let b = 0; b < bursts; b++) {
    setTimeout(() => {
      const cx = (0.2 + Math.random() * 0.6) * fxCanvas.width;
      const cy = (0.15 + Math.random() * 0.4) * fxCanvas.height;
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 36; i++) {
        const angle = (Math.PI * 2 * i) / 36 + Math.random() * 0.2;
        const speed = 2.5 + Math.random() * 5.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color
        });
      }
      if (!fxAnimId) stepFireworks();
    }, b * 240);
  }
}

function stepFireworks() {
  fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  particles = particles.filter((p) => p.alpha > 0.03);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.09;
    p.alpha *= 0.965;
    fxCtx.globalAlpha = p.alpha;
    fxCtx.fillStyle = p.color;
    fxCtx.beginPath();
    fxCtx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
    fxCtx.fill();
  }
  fxCtx.globalAlpha = 1;
  if (particles.length) {
    fxAnimId = requestAnimationFrame(stepFireworks);
  } else {
    fxAnimId = null;
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  }
}

function spawnReaction({ playerName, avatar, emoji }) {
  const layer = $('reactionLayer');
  const el = document.createElement('div');
  el.className = 'reaction-bubble';
  el.style.left = `${8 + Math.random() * 76}%`;
  el.innerHTML = `<span class="rx-emoji">${emoji}</span><span>${avatar || ''} ${escapeHtml(playerName)}</span>`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function renderPlayersChips(players, container) {
  if (!players.length) {
    container.innerHTML = '<span style="color: var(--text-muted);">Chưa có ai vào phòng...</span>';
    return;
  }
  container.innerHTML = players
    .map(
      (p) =>
        `<span class="player-chip ${p.connected ? '' : 'offline'}">${p.avatar} ${escapeHtml(p.name)}</span>`
    )
    .join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderState(state) {
  currentState = state;
  $('roomCode').textContent = state.code;
  $('btnLobby').classList.toggle('hidden', state.mode === 'lobby');

  $('viewLobby').classList.toggle('hidden', state.mode !== 'lobby');
  $('viewBauCua').classList.toggle('hidden', state.mode !== 'bau-cua');
  $('viewKeoCo').classList.toggle('hidden', state.mode !== 'keo-co');
  $('viewDoVui').classList.toggle('hidden', state.mode !== 'do-vui');

  if (state.mode === 'lobby') {
    $('playerCount').textContent = state.players.length;
    renderPlayersChips(state.players, $('lobbyPlayers'));
  } else if (state.mode === 'bau-cua') {
    renderBauCua(state);
  } else if (state.mode === 'keo-co') {
    renderKeoCo(state);
  } else if (state.mode === 'do-vui') {
    renderDoVui(state);
  }
}

function renderBauCua(state) {
  const bc = state.bauCua;
  if (prevBcPhase !== bc.phase) {
    if (bc.phase === 'result') {
      window.SFX.win();
      if (bc.results.some((r) => r.net > 0)) launchFireworks(3);
    }
    prevBcPhase = bc.phase;
  }

  $('btnBcRoll').classList.toggle('hidden', bc.phase !== 'betting');
  $('btnBcNext').classList.toggle('hidden', bc.phase !== 'result');

  if (bc.phase === 'betting') {
    $('bcStatusText').textContent = 'Cả nhà chọn linh vật trên điện thoại để đặt xu, xong TV bấm Lắc & Mở Bát!';
    $('bcDiceTray').innerHTML = '<div class="badge" style="font-size: 1.1rem;">🥣 Đang chờ cả nhà đặt xu...</div>';
  } else if (bc.phase === 'shaking') {
    $('bcStatusText').textContent = 'Đang lắc bát... chuẩn bị mở!';
    $('bcDiceTray').innerHTML = '<div class="shaking-bowl">🥣</div>';
  } else {
    $('bcStatusText').textContent = 'Đã mở bát! Xem ai hên nhất ván này nào!';
    $('bcDiceTray').innerHTML = bc.dice
      .map((f) => `<div class="die-box" title="${FACE_META[f].name}">${FACE_META[f].emoji}</div>`)
      .join('');
  }

  const winCounts = {};
  if (bc.phase === 'result') {
    for (const f of bc.dice) winCounts[f] = (winCounts[f] || 0) + 1;
  }

  $('bcBoard').innerHTML = Object.entries(FACE_META)
    .map(([key, meta]) => {
      const isWinner = bc.phase === 'result' && winCounts[key] > 0;
      const total = bc.totals[key] || 0;
      const betters = (bc.betters && bc.betters[key]) || [];
      const bettersHtml = betters
        .map((b) => `<span class="bc-better-tag">${b.avatar} ${escapeHtml(b.name)}: ${b.amount}</span>`)
        .join('');
      return `
        <div class="bc-cell ${isWinner ? 'winner' : ''}">
          <div class="face-emoji">${meta.emoji}</div>
          <div class="face-name">${meta.name} ${isWinner ? `×${winCounts[key]}` : ''}</div>
          <div class="face-bet">${total} Xu</div>
          <div class="bc-betters">${bettersHtml}</div>
        </div>
      `;
    })
    .join('');

  if (bc.results.length) {
    $('bcResults').innerHTML = bc.results
      .map((r) => {
        const sign = r.net >= 0 ? `+${r.net}` : `${r.net}`;
        const color = r.net >= 0 ? '#5cf09d' : '#ff8c82';
        return `<div class="score-row"><span>${r.avatar} ${escapeHtml(r.name)}</span><strong style="color:${color}">${sign} Xu</strong></div>`;
      })
      .join('');
  } else {
    $('bcResults').innerHTML = '<div style="color:var(--text-muted)">Chưa có kết quả ván này</div>';
  }

  const sorted = [...state.players].sort((a, b) => b.coins - a.coins);
  $('bcLeaderboard').innerHTML = sorted
    .map((p, i) => `<div class="score-row"><span>#${i + 1} ${p.avatar} ${escapeHtml(p.name)}</span><strong>${p.coins} Xu</strong></div>`)
    .join('');
}

function renderKeoCo(state) {
  const kc = state.keoCo;
  if (prevKcPhase !== kc.phase) {
    if (kc.phase === 'result') {
      window.SFX.win();
      if (kc.winner === 'red' || kc.winner === 'blue') launchFireworks(5);
    }
    prevKcPhase = kc.phase;
  }

  $('btnKcStart').classList.toggle('hidden', kc.phase !== 'ready');
  $('btnKcReset').classList.toggle('hidden', kc.phase !== 'result');

  const redPlayers = state.players.filter((p) => p.team === 'red');
  const bluePlayers = state.players.filter((p) => p.team === 'blue');
  renderPlayersChips(redPlayers, $('kcRedPlayers'));
  renderPlayersChips(bluePlayers, $('kcBluePlayers'));

  $('kcRedPulls').textContent = kc.redPulls;
  $('kcBluePulls').textContent = kc.bluePulls;

  const pct = 50 + kc.ropePos * 0.36;
  $('kcFlag').style.left = `${pct}%`;
  $('kcFlag').classList.toggle('active', kc.phase === 'pulling');

  if (kc.phase === 'ready') {
    $('kcTimerBadge').textContent = '⏱ 20s';
    $('kcStatusText').textContent = 'Có thể bấm "Đổi đội" trên điện thoại trước khi bấm Bắt Đầu!';
    $('kcWinnerBanner').textContent = '';
  } else if (kc.phase === 'countdown') {
    $('kcTimerBadge').textContent = `⏳ ${kc.countdown}`;
    $('kcStatusText').textContent = 'Chuẩn bị ngón tay lên màn hình điện thoại...';
    $('kcWinnerBanner').textContent = `BẮT ĐẦU SAU ${kc.countdown}...`;
  } else if (kc.phase === 'pulling') {
    $('kcTimerBadge').textContent = `⏱ ${kc.timeLeft}s`;
    $('kcStatusText').textContent = 'NHẤP LIÊN TỤC VÀO NÚT KÉO TRÊN ĐIỆN THOẠI!';
    $('kcWinnerBanner').textContent = '🔥 ĐANG KÉO QUYẾT LIỆT! 🔥';
  } else {
    $('kcTimerBadge').textContent = '🏁 HẾT TRẬN';
    $('kcStatusText').textContent = 'Trận kéo co đã kết thúc!';
    if (kc.winner === 'red') $('kcWinnerBanner').textContent = '🎉 ĐỘI ĐỎ CHIẾN THẮNG! (+150 Xu)';
    else if (kc.winner === 'blue') $('kcWinnerBanner').textContent = '🎉 ĐỘI XANH CHIẾN THẮNG! (+150 Xu)';
    else $('kcWinnerBanner').textContent = '🤝 HAI ĐỘI HÒA NHAU! (+60 Xu)';
  }
}

function renderDoVui(state) {
  const dv = state.doVui;
  if (prevDvPhase !== dv.phase) {
    if (dv.phase === 'buzzed') window.SFX.buzz();
    if (dv.phase === 'answer' && dv.lastOutcome?.correct) {
      window.SFX.win();
      launchFireworks(3);
    }
    if (dv.phase === 'answer' && !dv.lastOutcome?.correct) window.SFX.lose();
    if (dv.phase === 'finished') launchFireworks(5);
    prevDvPhase = dv.phase;
  }

  $('btnDvStart').classList.toggle('hidden', dv.phase !== 'idle' && dv.phase !== 'finished');
  $('btnDvNext').classList.toggle('hidden', dv.phase !== 'answer');
  $('dvTimerBadge').textContent = `⏱ ${dv.timeLeft}s`;
  $('dvProgress').textContent = dv.totalQuestions ? `Câu ${Math.min(dv.qIndex + 1, dv.totalQuestions)}/${dv.totalQuestions}` : 'Sẵn sàng';

  if (dv.phase === 'idle') {
    $('dvCategory').textContent = 'Đuổi Hình Bắt Chữ & Đố Vui';
    $('dvSvgBox').classList.add('hidden');
    $('dvSvgBox').innerHTML = '';
    $('dvPrompt').textContent = 'Bấm "Bắt Đầu" để lên câu hỏi đầu tiên!';
    $('dvHint').textContent = '';
    $('dvBuzzBanner').textContent = '';
    $('dvOptions').innerHTML = '';
  } else if (dv.phase === 'finished') {
    $('dvCategory').textContent = 'Hoàn Thành';
    $('dvSvgBox').classList.add('hidden');
    $('dvSvgBox').innerHTML = '';
    $('dvPrompt').textContent = '🎊 Hết bộ 10 câu hỏi! Bấm "Bắt Đầu" để chơi bộ mới!';
    $('dvHint').textContent = '';
    $('dvBuzzBanner').textContent = '';
    $('dvOptions').innerHTML = '';
  } else if (dv.question) {
    $('dvCategory').textContent = dv.question.category;
    if (dv.question.svg) {
      $('dvSvgBox').innerHTML = dv.question.svg;
      $('dvSvgBox').classList.remove('hidden');
    } else {
      $('dvSvgBox').classList.add('hidden');
      $('dvSvgBox').innerHTML = '';
    }
    $('dvPrompt').textContent = dv.question.prompt;
    $('dvHint').textContent = `💡 Gợi ý: ${dv.question.hint}`;

    if (dv.phase === 'question') {
      $('dvBuzzBanner').innerHTML = dv.lastOutcome?.explanation
        ? `<span style="color:#ff9e94">${escapeHtml(dv.lastOutcome.explanation)}</span>`
        : '<span style="color:var(--gold-bright)">🔔 Ai biết đáp án hãy bấm chuông trên điện thoại!</span>';
    } else if (dv.phase === 'buzzed') {
      $('dvBuzzBanner').innerHTML = `<span style="color:#5cf09d">🔔 ${dv.buzzedPlayerAvatar || ''} ${escapeHtml(dv.buzzedPlayerName)} đã bấm chuông! Đang chọn đáp án...</span>`;
    } else if (dv.phase === 'answer') {
      const ok = dv.lastOutcome?.correct;
      $('dvBuzzBanner').innerHTML = ok
        ? `<span style="color:#5cf09d">✅ ${escapeHtml(dv.lastOutcome.playerName)} trả lời ĐÚNG! (+100 điểm) — ${escapeHtml(dv.lastOutcome.explanation)}</span>`
        : `<span style="color:#ff9e94">❌ ${escapeHtml(dv.lastOutcome?.explanation || '')}</span>`;
    }

    const letters = ['A', 'B', 'C', 'D'];
    $('dvOptions').innerHTML = dv.question.options
      .map((opt, idx) => {
        const isAns = dv.phase === 'answer' && dv.question.answer === idx;
        return `<div class="dv-opt ${isAns ? 'correct' : ''}">${letters[idx]}. ${escapeHtml(opt)}</div>`;
      })
      .join('');
  }

  const sorted = [...state.players].sort((a, b) => b.score - a.score);
  $('dvLeaderboard').innerHTML = sorted
    .map((p, i) => `<div class="score-row"><span>#${i + 1} ${p.avatar} ${escapeHtml(p.name)}</span><strong>${p.score} điểm</strong></div>`)
    .join('');
}
