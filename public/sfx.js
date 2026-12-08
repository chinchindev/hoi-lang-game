window.SFX = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = 'triangle', gainVal = 0.16, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    setMuted(v) { muted = !!v; },
    isMuted() { return muted; },
    tap() { tone(520, 0.06, 'sine', 0.1); },
    buzz() {
      tone(660, 0.12, 'square', 0.14, 0);
      tone(880, 0.22, 'square', 0.14, 0.1);
    },
    shake() {
      for (let i = 0; i < 6; i++) {
        tone(180 + (i % 2) * 90, 0.08, 'triangle', 0.15, i * 0.14);
      }
    },
    win() {
      tone(523, 0.12, 'triangle', 0.16, 0);
      tone(659, 0.12, 'triangle', 0.16, 0.1);
      tone(784, 0.14, 'triangle', 0.18, 0.2);
      tone(1046, 0.3, 'triangle', 0.2, 0.32);
    },
    lose() {
      tone(320, 0.15, 'sawtooth', 0.1, 0);
      tone(220, 0.28, 'sawtooth', 0.1, 0.14);
    }
  };
})();
