// Background music, played live by the browser from the score below, so there is
// no audio file to host. Plucked zither, low strings, a quiet pad and a flute.
{
const VOLUME = .45;
const B = 60 / 58, BARS = 28, LOOP = BARS * 4 * B + 5;
const NOTE = { C: 0, D: 2, E: 4, G: 7, A: 9, B: 11 };
const hz = n => 440 * 2 ** ((NOTE[n[0]] + 12 * (+n[1] + 1) - 69) / 12);

/* ---------- score: [beat, note, bend] ---------- */
const TUNE_A = [[0, 'A4'], [1.5, 'B4'], [2, 'D5', 1], [4, 'B4', 2], [5.5, 'A4'], [6, 'G4'], [8, 'A4', 1], [9, 'G4'], [9.5, 'E4'], [10, 'D4'], [12, 'E4'], [13.5, 'G4'], [14, 'A4', 2]];
const TUNE_B = [[0, 'D5'], [1, 'E5'], [2, 'G5', 2], [3.5, 'E5'], [4, 'D5'], [5, 'B4'], [6, 'A4', 2], [8, 'B4'], [9, 'D5'], [9.5, 'E5'], [10, 'D5', 1], [12, 'B4'], [13, 'A4'], [14, 'G4', 2]];
const TUNE_C = [[0, 'A4', 1], [1, 'G4'], [2, 'E4'], [4, 'G4'], [5, 'A4'], [6, 'B4', 1], [8, 'A4'], [9, 'E4'], [10, 'G4', 2], [12, 'D4']];
const FLUTE = [[0, 'A4', 3.3], [3.5, 'B4', .45], [4, 'D5', 2.8, 'B4'], [7, 'E5', .9], [8, 'D5', 2], [10, 'B4', 1.7, 'D5'], [12, 'A4', 3.6, 'B4']];
const PAD = { D: ['D3', 'A3', 'D4', 'E4'], G: ['G2', 'D3', 'B3', 'D4'], E: ['E3', 'B3', 'D4', 'G4'], A: ['A2', 'E3', 'A3', 'D4'] };
const BASS = { D: ['D2', 'A2', 'D3'], G: ['G2', 'D3', 'G3'], E: ['E2', 'B2', 'E3'], A: ['A2', 'E3', 'A3'] };
const score = [];
{
  const add = (t, kind, note, v, o = {}) => score.push({ t, kind, note, v, ...o });
  const chords = (bar, roots) => [...roots].forEach((r, i) => {
    const t = (bar + i) * 4 * B;
    add(Math.max(0, t - .9), 'pad', PAD[r], .0155, { d: 4 * B });
    [[0, .19], [1.5, .093], [3, .075]].forEach(([q, v], k) => add(t + q * B, 'low', BASS[r][k], v));
  });
  const tune = (bar, notes, roots, v = .42, echo) => {
    for (const [q, n, bend = 0] of notes) {
      const t = bar * 4 * B + q * B;
      add(t, 'zither', n, v * (q % 4 ? .9 : 1.08), { bend });
      if (echo && q % 2 === 0) add(t + .5 * B, 'zither', n[0] + (+n[1] + 1), v * .26, { pan: .55 });
    }
    chords(bar, roots);
  };
  const gliss = (t, up, v) => { const s = ['D4', 'E4', 'G4', 'A4', 'B4', 'D5', 'E5', 'G5', 'A5', 'B5', 'D6']; (up ? s : s.reverse()).forEach((n, i) => add(t + i * .085 + .002 * i * i, 'zither', n, v * (.55 + .04 * i), { pan: -.3 + .06 * i })); };
  add(0, 'pad', PAD.D, .0155, { d: 8 * B }); add(.2, 'low', 'D2', .19); gliss(1.4, true, .2);
  add(4 * B + 1.2, 'zither', 'A4', .36, { bend: 2 }); add(4 * B + 2.7, 'zither', 'D5', .3, { bend: 1 });
  tune(2, TUNE_A, 'DGDA'); tune(6, TUNE_B, 'GDEG'); tune(10, TUNE_A, 'DGDA', .42, true);
  chords(14, 'DGEA');
  for (const [q, n, d, from] of FLUTE) add((56 + q) * B, 'flute', n, .085, { d: d * B, from });
  [[2, 'D4'], [6.5, 'B4'], [9.5, 'G4'], [14.5, 'E5']].forEach(([q, n]) => add((56 + q) * B, 'zither', n, .2, { pan: .4 }));
  tune(18, TUNE_B, 'GDEG', .44, true);
  [[0, 'G4'], [4, 'A4'], [8, 'B4', 'A4'], [12, 'G4', 'A4']].forEach(([q, n, from]) => add((72 + q) * B, 'flute', n, .045, { d: 3.4 * B, from }));
  tune(22, TUNE_C, 'DGAD', .4);
  add(104 * B - .9, 'pad', PAD.D, .0155, { d: 8 * B - 1 }); add(104 * B, 'low', 'D2', .17); gliss(104 * B + .7, false, .14);
  add(108 * B, 'zither', 'A4', .24, { bend: 1 }); add(108 * B + 2, 'zither', 'D4', .2);
  score.sort((a, b) => a.t - b.t);
}

/* ---------- instruments ---------- */
function orchestra(ctx) {
  const rate = ctx.sampleRate, out = ctx.createGain(), dry = ctx.createGain(), wet = ctx.createGain(), room = ctx.createConvolver(), cache = {};
  const ir = ctx.createBuffer(2, 3.6 * rate | 0, rate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c); let lo = 0, hp = 0, e = 0;
    for (let i = 0; i < d.length; i++) {
      const x = i / rate, n = (Math.random() * 2 - 1) * Math.exp(-x * 1.75) * Math.min(1, x / .02);
      lo += (n - lo) * .38; hp += (lo - hp) * .025; d[i] = lo - hp; e += d[i] * d[i];
    }
    for (let i = 0; i < d.length; i++) d[i] *= .62 / Math.sqrt(e);
  }
  room.normalize = false; room.buffer = ir;
  dry.connect(out); wet.connect(room).connect(out);
  const wave = h => ctx.createPeriodicWave(new Float32Array(h.length + 1), new Float32Array([0, ...h]), { disableNormalization: true });
  const PADW = wave([1, .28, .09]), FLUTEW = wave([1, .22, .1]);
  const strip = (send, pan = 0) => {
    const g = ctx.createGain(), p = ctx.createStereoPanner(), s = ctx.createGain();
    p.pan.value = pan; s.gain.value = send; g.connect(p); p.connect(dry); p.connect(s).connect(wet); return g;
  };
  // one plucked string per pitch: bright at first, high partials die quickly
  const string = (note, low) => cache[note + low] ??= (() => {
    const fr = hz(note), len = (low ? 5 : 4.6) * rate | 0, buf = ctx.createBuffer(1, len, rate), d = buf.getChannelData(0);
    for (let k = 1; k <= (low ? 5 : 14); k++) {
      const st = low ? 1 : Math.sqrt(1 + .00012 * k * k), f = fr * k * st;
      if (f > 11000) break;
      const amp = low ? 1 / k ** 1.7 : Math.abs(Math.sin(Math.PI * k * .17)) / k ** 1.05;
      const fall = Math.exp(-(low ? .55 + .5 * k : .75 + .0011 * fr + .34 * k ** 1.25) / rate), w = 2 * Math.PI * f / rate, cw = Math.cos(w), sw = Math.sin(w);
      let a = amp * Math.sin(k), b = amp * Math.cos(k);
      for (let i = 0; i < len; i++) { d[i] += a; const na = (a * cw + b * sw) * fall; b = (b * cw - a * sw) * fall; a = na; }
    }
    const rise = (low ? .012 : .0015) * rate, end = .4 * rate;
    for (let i = 0; i < len; i++) d[i] = d[i] * Math.min(1, i / rise, (len - i) / end) + (low ? 0 : (Math.random() * 2 - 1) * .1 * Math.exp(-i / rate * 260));
    return buf;
  })();
  const play = {
    zither(t, { note, v, bend = 0, pan = .12 }) {
      const s = ctx.createBufferSource(), g = strip(.55, pan), lfo = ctx.createOscillator(), depth = ctx.createGain();
      s.buffer = string(note, 0); g.gain.value = v;
      s.playbackRate.setValueAtTime(2 ** (-bend / 12), t); if (bend) s.playbackRate.setTargetAtTime(1, t, .09);
      lfo.frequency.value = 5.1; depth.gain.setValueAtTime(0, t); depth.gain.setTargetAtTime(bend ? .008 : .003, t + .28, .2); depth.gain.setTargetAtTime(0, t + 1.4, .8);
      lfo.connect(depth).connect(s.playbackRate); s.connect(g); s.start(t); lfo.start(t); lfo.stop(t + 5); s.stop(t + 5);
      s.onended = () => g.disconnect();
    },
    low(t, { note, v }) { const s = ctx.createBufferSource(), g = strip(.35, -.12); s.buffer = string(note, 1); g.gain.value = v; s.connect(g); s.start(t); s.onended = () => g.disconnect(); },
    pad(t, { note, v, d }) {
      for (const [cents, pan] of [[-6, -.7], [5, .7], [0, 0]]) {
        const g = strip(.6, pan); let o;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 2.6); g.gain.setValueAtTime(v, t + d); g.gain.linearRampToValueAtTime(0, t + d + 3);
        for (const n of note) { o = ctx.createOscillator(); o.setPeriodicWave(PADW); o.frequency.value = hz(n); o.detune.value = cents; o.connect(g); o.start(t); o.stop(t + d + 3.1); }
        o.onended = () => g.disconnect();
      }
    },
    flute(t, { note, v, d, from }) {
      const o = ctx.createOscillator(), g = strip(.8, -.28), lfo = ctx.createOscillator(), depth = ctx.createGain();
      o.setPeriodicWave(FLUTEW); o.frequency.value = hz(note);
      o.detune.setValueAtTime(from ? 1200 * Math.log2(hz(from) / hz(note)) : -35, t); o.detune.setTargetAtTime(0, t, .07);
      lfo.frequency.value = 4.7; depth.gain.setValueAtTime(0, t + .45); depth.gain.linearRampToValueAtTime(16, t + 1.25); lfo.connect(depth).connect(o.detune);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .16); g.gain.setValueAtTime(v, t + d - .05); g.gain.linearRampToValueAtTime(0, t + d + .35);
      o.connect(g); o.start(t); lfo.start(t); o.stop(t + d + .4); lfo.stop(t + d + .4); o.onended = () => g.disconnect();
    }
  };
  return { out, play: (n, t) => play[n.kind](t, n) };
}
window.HXMusic = { score, orchestra, LOOP };

/* ---------- button and starting ---------- */
const btn = document.getElementById('sound');
let ctx, band, next = 0, base = 0, timer = 0, rest = 0, on = true;
try { on = localStorage.getItem('hx-sound') !== '0'; } catch {}
const LEVEL = .8; // measured to match a normal track
const pump = () => {
  while (base + score[next].t < ctx.currentTime + 1.4) {
    band.play(score[next], Math.max(ctx.currentTime + .02, base + score[next].t + (Math.random() - .5) * .02));
    if (++next === score.length) { next = 0; base += LOOP; }
  }
};
const show = p => btn.setAttribute('aria-pressed', p);
const level = (v, s) => { const p = band.out.gain, t = ctx.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + s); };
async function start() {
  clearTimeout(rest);
  if (!ctx) {
    ctx = new (window.AudioContext || webkitAudioContext)(); band = orchestra(ctx);
    band.out.gain.value = 0; band.out.connect(ctx.destination); base = ctx.currentTime + .15;
  }
  ctx.resume();
  await new Promise(r => setTimeout(r, 120));
  if (ctx.state !== 'running') return false;
  clearInterval(timer); timer = setInterval(pump, 300); pump();
  level(VOLUME * LEVEL, 2.5); show(true); forget(); return true;
}
function stop() { show(false); if (!ctx) return; level(0, .5); rest = setTimeout(() => { clearInterval(timer); ctx.suspend(); }, 600); }

const first = e => { if (on && !btn.contains(e.target)) start(); };
const EVENTS = ['pointerup', 'touchend', 'keydown'];
const forget = () => EVENTS.forEach(n => removeEventListener(n, first, true));
const save = () => { try { localStorage.setItem('hx-sound', on ? '1' : '0'); } catch {} };
if (document.documentElement.classList.contains('gate')) addEventListener('hx-enter', e => { on = e.detail.music; save(); if (on) start(); }, { once: true });
else if (on) EVENTS.forEach(n => addEventListener(n, first, true));

btn.addEventListener('click', () => { on = btn.getAttribute('aria-pressed') !== 'true'; save(); if (on) start(); else { forget(); stop(); } });
document.addEventListener('visibilitychange', () => { if (ctx && btn.getAttribute('aria-pressed') === 'true') document.hidden ? ctx.suspend() : ctx.resume(); });
}
