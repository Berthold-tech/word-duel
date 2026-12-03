// WORD DUEL — tiny WebAudio synth. No audio files: every sound is an oscillator
// blip. Everything is guarded, so the game is silent (never broken) where audio
// is unavailable — including headless screenshot runs.
let ctx = null;
let muted = false;

function audio() {
  if (muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext ?? window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function blip(freq, durMs, type = 'sine', gain = 0.05, whenMs = 0) {
  const ac = audio();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, ac.currentTime + whenMs / 1000);
    amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + (whenMs + durMs) / 1000);
    osc.connect(amp).connect(ac.destination);
    osc.start(ac.currentTime + whenMs / 1000);
    osc.stop(ac.currentTime + (whenMs + durMs) / 1000);
  } catch {
    // Sound is garnish: never let it break the game.
  }
}

export const sfx = {
  type() {
    blip(660, 40, 'square', 0.02);
  },
  good() {
    blip(523, 90, 'sine', 0.05);
    blip(784, 120, 'sine', 0.05, 80);
  },
  bad() {
    blip(196, 140, 'sawtooth', 0.03);
  },
  win() {
    [523, 659, 784, 1047].forEach((freq, i) => blip(freq, 160, 'triangle', 0.06, i * 110));
  },
  lose() {
    [392, 330, 262].forEach((freq, i) => blip(freq, 160, 'triangle', 0.05, i * 130));
  },
};
