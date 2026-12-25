// Background music. Browsers refuse sound until the visitor clicks, taps or
// presses a key, so it tries at once and otherwise starts on that first touch.
{
const VOLUME = .45;
const btn = document.getElementById('sound');
const music = new Audio('assets/music.mp3');
music.loop = true; music.preload = 'auto'; music.volume = 0;
let on = true, timer = 0;
try { on = localStorage.getItem('hx-sound') !== '0'; } catch {}

function fade(to, done) {
  clearInterval(timer);
  const from = music.volume, t0 = performance.now(), ms = to ? 2500 : 500;
  timer = setInterval(() => {
    const p = Math.min(1, (performance.now() - t0) / ms);
    music.volume = from + (to - from) * p;
    if (p === 1) { clearInterval(timer); done?.(); }
  }, 40);
}
const show = playing => btn.setAttribute('aria-pressed', playing);
const start = () => music.play().then(() => { show(true); fade(VOLUME); forget(); return true; }, () => false);
const stop = () => { show(false); fade(0, () => music.pause()); };

const first = e => { if (on && !btn.contains(e.target)) start(); };
const EVENTS = ['pointerup', 'touchend', 'keydown'];
const forget = () => EVENTS.forEach(n => removeEventListener(n, first, true));
if (on) { EVENTS.forEach(n => addEventListener(n, first, true)); start(); }

btn.addEventListener('click', () => {
  on = btn.getAttribute('aria-pressed') !== 'true';
  try { localStorage.setItem('hx-sound', on ? '1' : '0'); } catch {}
  if (on) start(); else { forget(); stop(); }
});
// quiet while the visitor is in another tab
document.addEventListener('visibilitychange', () => {
  if (btn.getAttribute('aria-pressed') !== 'true') return;
  if (document.hidden) { clearInterval(timer); music.pause(); } else music.play().then(() => fade(VOLUME), () => show(false));
});
}
