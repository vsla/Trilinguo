let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  try {
    if (!ctx) ctx = new AudioContext();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, startTime: number, duration: number, volume = 0.25, type: OscillatorType = 'sine') {
  const ac = getCtx();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  } catch {
    // ignore
  }
}

// Ascending 3-note ding: C5 → E5 → G5
export function playCorrect() {
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  tone(523.25, t,       0.1);
  tone(659.25, t + 0.1, 0.1);
  tone(783.99, t + 0.2, 0.18);
}

// Two descending notes — low buzz feel
export function playWrong() {
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  tone(311.13, t,        0.08, 0.3, 'sawtooth');
  tone(233.08, t + 0.09, 0.14, 0.3, 'sawtooth');
}

// 4-note celebration fanfare
export function playComplete() {
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  tone(523.25, t,        0.1);
  tone(659.25, t + 0.1,  0.1);
  tone(783.99, t + 0.2,  0.1);
  tone(1046.5, t + 0.3,  0.22);
}

// Shimmering 5-note rise
export function playStreak() {
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  const notes = [392, 523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => tone(freq, t + i * 0.08, 0.1, 0.2));
}

// Soft 32ms click
export function playCardFlip() {
  const ac = getCtx();
  if (!ac) return;
  tone(440, ac.currentTime, 0.032, 0.12);
}
