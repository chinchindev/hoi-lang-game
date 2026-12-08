const AVATARS = ['🦊', '🐸', '🐯', '🐰', '🐼', '🐷', '🐮', '🐵', '🦁', '🐔'];
const FACE_META = {
  bau: { emoji: '🍐', name: 'Bầu' },
  cua: { emoji: '🦀', name: 'Cua' },
  tom: { emoji: '🦐', name: 'Tôm' },
  ca: { emoji: '🐟', name: 'Cá' },
  ga: { emoji: '🐓', name: 'Gà' },
  nai: { emoji: '🦌', name: 'Nai' }
};

const socket = io();
const $ = (id) => document.getElementById(id);

let myPlayerId = sessionStorage.getItem('playerId') || '';
let selectedAvatar = sessionStorage.getItem('playerAvatar') || AVATARS[0];
let selectedChip = 50;
let lastState = null;

// Pre-fill room & name
const params = new URLSearchParams(window.location.search);
$('inputRoom').value = params.get('room') || sessionStorage.getItem('playerRoom') || '';
$('inputName').value = sessionStorage.getItem('playerName') || '';

function renderAvatarPicker() {
  $('avatarGrid').innerHTML = AVATARS.map(
    (av) => `<button type="button" class="avatar-btn ${av === selectedAvatar ? 'active' : ''}" data-av="${av}">${av}</button>`
  ).join('');
  $('avatarGrid').querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedAvatar = btn.dataset.av;
      renderAvatarPicker();
    });
  });
}
renderAvatarPicker();

function joinRoom() {
  const roomCode = $('inputRoom').value.trim();
  const name = $('inputName').value.trim();
  $('joinError').textContent = '';

  socket.emit('player:join', { roomCode, playerId: myPlayerId, name, avatar: selectedAvatar }, (res) => {
    if (!res || !res.ok) {
      $('joinError').textContent = (res && res.error) || 'Không thể vào phòng';
      return;
    }
    myPlayerId = res.playerId;
    sessionStorage.setItem('playerId', myPlayerId);
    sessionStorage.setItem('playerRoom', roomCode);
    sessionStorage.setItem('playerName', name);
    sessionStorage.setItem('playerAvatar', selectedAvatar);

    $('joinScreen').classList.add('hidden');
    $('controllerScreen').classList.remove('hidden');
    renderController(res.state);
  });
}

$('btnJoin').addEventListener('click', joinRoom);

// Auto-rejoin on reconnect if already joined in this tab
socket.on('connect', () => {
  const savedRoom = sessionStorage.getItem('playerRoom');
  const savedName = sessionStorage.getItem('playerName');
  if (myPlayerId && savedRoom && savedName && !$('controllerScreen').classList.contains('hidden')) {
    joinRoom();
  }
});

socket.on('room:state', (state) => {
  if (!$('controllerScreen').classList.contains('hidden')) {
    renderController(state);
  }
});

// Bau Cua chip selection
$('chipRow').querySelectorAll('[data-chip]').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedChip = Number(btn.dataset.chip);
    $('chipRow').querySelectorAll('[data-chip]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

$('btnClearBets').addEventListener('click', () => socket.emit('bauCua:clearBets'));
$('btnRebet').addEventListener('click', () => socket.emit('bauCua:rebet'));
$('btnGift').addEventListener('click', () => socket.emit('bauCua:requestGift'));

$('reactionBar').querySelectorAll('[data-rx]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (navigator.vibrate) navigator.vibrate(10);
    socket.emit('player:react', { emoji: btn.dataset.rx });
  });
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

$('btnSwitchTeam').addEventListener('click', () => socket.emit('keoCo:switchTeam'));

function triggerPull(e) {
  if (e && e.cancelable) e.preventDefault();
  if (navigator.vibrate) navigator.vibrate(15);
  socket.emit('keoCo:pull');
}
$('btnPull').addEventListener('pointerdown', triggerPull);

$('btnBuzz').addEventListener('click', () => {
  if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
  socket.emit('doVui:buzz');
});

function renderController(state) {
  lastState = state;
  const me = state.players.find((p) => p.id === myPlayerId);
  if (!me) return;

  $('meBadge').textContent = `${me.avatar} ${me.name}`;
  $('meRoom').textContent = state.code;
  $('meCoins').textContent = `${me.coins} Xu`;
  $('meScore').textContent = `${me.score} điểm`;

  $('padLobby').classList.toggle('hidden', state.mode !== 'lobby');
  $('padBauCua').classList.toggle('hidden', state.mode !== 'bau-cua');
  $('padKeoCo').classList.toggle('hidden', state.mode !== 'keo-co');
  $('padDoVui').classList.toggle('hidden', state.mode !== 'do-vui');

  if (state.mode === 'bau-cua') renderBauCuaPad(state, me);
  if (state.mode === 'keo-co') renderKeoCoPad(state, me);
  if (state.mode === 'do-vui') renderDoVuiPad(state, me);
}

function renderBauCuaPad(state, me) {
  const bc = state.bauCua;
  const myBets = bc.bets[me.id] || {};
  const canBet = bc.phase === 'betting';

  const hasCurrentBets = Object.values(myBets).some((v) => v > 0);
  const canRebet = canBet && !hasCurrentBets && Array.isArray(bc.lastBetIds) && bc.lastBetIds.includes(me.id);
  $('btnRebet').classList.toggle('hidden', !canRebet);
  $('btnClearBets').classList.toggle('hidden', !canBet || !hasCurrentBets);
  $('btnGift').classList.toggle('hidden', me.coins >= 100 || !canBet);

  if (bc.phase === 'betting') {
    $('bcPhoneBanner').textContent = `Chọn mức ${selectedChip} Xu → chạm vào linh vật để đặt`;
  } else if (bc.phase === 'shaking') {
    $('bcPhoneBanner').textContent = '🥣 TV đang lắc bát... chờ chút nhé!';
  } else {
    const r = bc.results.find((x) => x.playerId === me.id);
    if (!r) $('bcPhoneBanner').textContent = 'Ván này bạn chưa đặt xu nào';
    else if (r.net > 0) $('bcPhoneBanner').textContent = `🎉 Trúng lớn! Lời +${r.net} Xu!`;
    else if (r.net === 0) $('bcPhoneBanner').textContent = '🤝 Hòa vốn ván này!';
    else $('bcPhoneBanner').textContent = `😅 Trượt mất ${Math.abs(r.net)} Xu!`;
  }

  $('bcPadGrid').innerHTML = Object.entries(FACE_META)
    .map(([key, meta]) => {
      const amt = myBets[key] || 0;
      return `
        <button type="button" class="bc-pad-btn" data-face="${key}" ${canBet ? '' : 'disabled'}>
          <div style="font-size: 2.2rem;">${meta.emoji}</div>
          <div style="font-size: 1.05rem;">${meta.name}</div>
          <div style="font-size: 0.85rem; color: #9e1c14; margin-top: 2px;">Đặt: ${amt} Xu</div>
        </button>
      `;
    })
    .join('');

  $('bcPadGrid').querySelectorAll('[data-face]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (navigator.vibrate) navigator.vibrate(15);
      socket.emit('bauCua:placeBet', { face: btn.dataset.face, amount: selectedChip });
    });
  });
}

function renderKeoCoPad(state, me) {
  const kc = state.keoCo;
  const isRed = me.team === 'red';
  $('kcTeamBadge').textContent = isRed ? '🔴 ĐỘI ĐỎ (Trái)' : '🔵 ĐỘI XANH (Phải)';
  $('btnPull').className = `pull-giant-btn ${isRed ? 'btn-red' : 'btn-blue'}`;
  $('btnSwitchTeam').classList.toggle('hidden', kc.phase !== 'ready');

  if (kc.phase === 'ready') {
    $('kcPhonePrompt').textContent = 'Chờ TV bấm "Bắt Đầu Kéo!"';
    $('btnPull').disabled = true;
    $('btnPull').textContent = 'CHỜ BẮT ĐẦU';
  } else if (kc.phase === 'countdown') {
    $('kcPhonePrompt').textContent = `Chuẩn bị! Còn ${kc.countdown} giây...`;
    $('btnPull').disabled = true;
    $('btnPull').textContent = `${kc.countdown}...`;
  } else if (kc.phase === 'pulling') {
    $('kcPhonePrompt').textContent = `⏱ Còn ${kc.timeLeft}s — Bấm liên tục thật nhanh!`;
    $('btnPull').disabled = false;
    $('btnPull').textContent = 'KÉO!!! 🪢';
  } else {
    const won = kc.winner === me.team;
    $('kcPhonePrompt').textContent = kc.winner === 'draw' ? '🤝 Hòa nhau!' : won ? '🎉 Đội bạn thắng (+150 Xu)!' : '😅 Đội bạn thua (+30 Xu an ủi)';
    $('btnPull').disabled = true;
    $('btnPull').textContent = 'HẾT TRẬN';
  }
}

function renderDoVuiPad(state, me) {
  const dv = state.doVui;
  const isLocked = dv.lockedOutIds.includes(me.id);
  const isBuzzedMe = dv.phase === 'buzzed' && dv.buzzedPlayerId === me.id;

  $('btnBuzz').classList.toggle('hidden', isBuzzedMe);
  $('dvAnswerPad').classList.toggle('hidden', !isBuzzedMe);

  if (dv.phase === 'idle' || dv.phase === 'finished') {
    $('dvPhoneStatus').textContent = 'Chờ TV bấm Bắt Đầu câu hỏi...';
    $('btnBuzz').disabled = true;
  } else if (dv.phase === 'question') {
    if (isLocked) {
      $('dvPhoneStatus').textContent = '❌ Bạn đã trả lời sai câu này, chờ câu sau nhé!';
      $('btnBuzz').disabled = true;
    } else {
      $('dvPhoneStatus').textContent = `⏱ Còn ${dv.timeLeft}s — Biết đáp án thì bấm chuông ngay!`;
      $('btnBuzz').disabled = false;
    }
  } else if (dv.phase === 'buzzed') {
    if (isBuzzedMe && dv.question) {
      $('dvPhoneStatus').textContent = `⚡ BẠN ĐÃ GIÀNH QUYỀN! Chọn đáp án (${dv.timeLeft}s):`;
      const letters = ['A', 'B', 'C', 'D'];
      $('dvAnswerPad').innerHTML = dv.question.options
        .map(
          (opt, idx) =>
            `<button type="button" class="btn btn-gold" data-opt="${idx}">${letters[idx]}. ${escapeHtml(opt)}</button>`
        )
        .join('');
      $('dvAnswerPad').querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          socket.emit('doVui:submitAnswer', { optionIndex: Number(btn.dataset.opt) });
        });
      });
    } else {
      $('dvPhoneStatus').textContent = `⏳ ${dv.buzzedPlayerName} đã bấm chuông và đang trả lời...`;
      $('btnBuzz').disabled = true;
    }
  } else if (dv.phase === 'answer') {
    $('dvPhoneStatus').textContent = dv.lastOutcome?.correct
      ? `✅ ${dv.lastOutcome.playerName} trả lời đúng!`
      : '⏱ Hết câu hỏi — Chờ TV sang câu tiếp theo!';
    $('btnBuzz').disabled = true;
  }
}
