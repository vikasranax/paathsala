// Small synthesised sound effects for the Arena. No sound files are needed.

let audio: AudioContext | null = null;

export function playSound(kind: 'slap' | 'whoosh' | 'thud' | 'tick') {
  try {
    audio = audio ?? new AudioContext();
    if (audio.state === 'suspended') void audio.resume();
    const t = audio.currentTime;
    if (kind === 'thud') {
      const osc = audio.createOscillator();
      const g = audio.createGain();
      osc.frequency.setValueAtTime(150, t);
      osc.frequency.exponentialRampToValueAtTime(45, t + 0.22);
      g.gain.setValueAtTime(0.8, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      osc.connect(g).connect(audio.destination);
      osc.start(t);
      osc.stop(t + 0.28);
      return;
    }
    const len = Math.floor(audio.sampleRate * 0.25);
    const buf = audio.createBuffer(1, len, audio.sampleRate);
    const data = buf.getChannelData(0);
    for (let k = 0; k < len; k++) data[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 2);
    const src = audio.createBufferSource();
    src.buffer = buf;
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    if (kind === 'slap') {
      filter.type = 'bandpass';
      filter.frequency.value = 1700;
      filter.Q.value = 0.7;
      gain.gain.setValueAtTime(0.9, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      const thump = audio.createOscillator();
      const tg = audio.createGain();
      thump.frequency.setValueAtTime(170, t);
      thump.frequency.exponentialRampToValueAtTime(55, t + 0.12);
      tg.gain.setValueAtTime(0.5, t);
      tg.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      thump.connect(tg).connect(audio.destination);
      thump.start(t);
      thump.stop(t + 0.15);
    } else if (kind === 'whoosh') {
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(500, t);
      filter.frequency.exponentialRampToValueAtTime(2600, t + 0.14);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    } else {
      filter.type = 'highpass';
      filter.frequency.value = 3000;
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    }
    src.connect(filter).connect(gain).connect(audio.destination);
    src.start(t);
  } catch {
    // No sound is fine.
  }
}
