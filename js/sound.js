/* GOLDLIST — sons sintetizados (WebAudio) */
const Snd = (() => {
  let ctx = null;
  const ac = () => (ctx = ctx || new (window.AudioContext || window.webkitAudioContext)());
  const on = () => !State.d() || State.d().settings.sound !== false;

  function tone(f, t, dur, type = 'sine', vol = .18) {
    if (!on()) return;
    try {
      const a = ac(), o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.value = f;
      o.frequency.exponentialRampToValueAtTime(Math.max(f * t, 20), a.currentTime + dur);
      g.gain.setValueAtTime(vol, a.currentTime);
      g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + dur);
      o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + dur);
    } catch (e) { /* áudio indisponível */ }
  }
  function noise(dur, vol = .25, filterF = 400) {
    if (!on()) return;
    try {
      const a = ac(), len = a.sampleRate * dur, buf = a.createBuffer(1, len, a.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = a.createBufferSource(); src.buffer = buf;
      const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filterF;
      const g = a.createGain(); g.gain.value = vol;
      src.connect(f).connect(g).connect(a.destination); src.start();
    } catch (e) { /* áudio indisponível */ }
  }
  return {
    acerto() { tone(660, 1.4, .12); setTimeout(() => tone(880, 1.2, .18), 90); },
    erro() { tone(220, .6, .25, 'sawtooth', .12); },
    moeda() { tone(1200, 1.5, .08, 'square', .08); setTimeout(() => tone(1600, 1.5, .1, 'square', .08), 60); },
    rugido() { noise(1.1, .3, 300); tone(90, .4, .9, 'sawtooth', .22); setTimeout(() => tone(70, .35, 1.0, 'sawtooth', .18), 160); },
    raio() { noise(.5, .3, 3000); tone(200, .2, .4, 'square', .1); },
    levelup() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 1, .22, 'triangle', .16), i * 120)); setTimeout(() => this.rugido(), 600); },
    click() { tone(500, 1, .05, 'square', .05); }
  };
})();
