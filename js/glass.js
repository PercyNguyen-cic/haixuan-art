// The glass that turns: 40 frames cut from her video, moved by scrolling, dragging or the arrow keys.
// The table of bottles works the same way with the pointer.
{
const $ = id => document.getElementById(id);
const { ticks, calm } = HX, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const load = src => { const i = new Image(); i.src = src; return i; };
const ok = i => i && i.complete && i.naturalWidth;

const turn = $('turn'), g = $('glass').getContext('2d'), cast = $('cast').getContext('2d'), section = $('workshop');
const CW = 400, CH = 770, SHOW = 736, LAST = 39;
let sheets = [], tableSheet, drag = 0, pos = 0, shown = -1;
const target = () => {
  const r = section.getBoundingClientRect(), p = clamp((innerHeight * .6 - r.top) / (r.height - innerHeight * .2), 0, 1);
  return clamp((calm.matches ? 0 : p * LAST) + drag, 0, LAST);
};
function draw(at) {
  const f = Math.round(at), s = sheets[f / 20 | 0], k = f % 20;
  if (f === shown || !ok(s)) return;
  shown = f;
  const x = (k % 5) * CW, y = (k / 5 | 0) * CH;
  g.clearRect(0, 0, CW, SHOW); g.drawImage(s, x, y, CW, SHOW, 0, 0, CW, SHOW);
  cast.clearRect(0, 0, 50, 96); cast.drawImage(s, x, y, CW, SHOW, 0, 0, 50, 96);
  turn.setAttribute('aria-valuenow', Math.round(f / LAST * 100));
}
const move = by => { drag = clamp(target() + by, 0, LAST) - (target() - drag); if (calm.matches) draw(pos = target()); };

let last = null;
turn.addEventListener('pointerdown', e => { last = e.clientX; turn.setPointerCapture(e.pointerId); });
turn.addEventListener('pointermove', e => { if (last === null) return; move((e.clientX - last) / turn.clientWidth * -58); last = e.clientX; });
for (const n of ['pointerup', 'pointercancel']) turn.addEventListener(n, () => last = null);
turn.addEventListener('keydown', e => { const d = { ArrowLeft: 2, ArrowRight: -2 }[e.key]; if (d) { e.preventDefault(); move(d); } });

/* the table: 36 frames, 6 across */
const table = $('table'), tg = table.getContext('2d');
let look = null, tpos = 0, tshown = -1, clock = 0, visible = false;
const drawTable = at => {
  const f = Math.round(at);
  if (f === tshown || !ok(tableSheet)) return;
  tshown = f; tg.drawImage(tableSheet, (f % 6) * 720, (f / 6 | 0) * 405, 720, 405, 0, 0, 720, 405);
};
table.addEventListener('pointermove', e => { const r = table.getBoundingClientRect(); look = clamp((e.clientX - r.left) / r.width, 0, 1) * 35; if (calm.matches) drawTable(look); });
table.addEventListener('pointerleave', () => { look = null; clock = Math.acos(clamp(1 - tpos / 17.5, -1, 1)); });

new IntersectionObserver((es, o) => {
  if (!es[0].isIntersecting) return;
  o.disconnect();
  sheets = [load('assets/glass/turn-1.webp'), load('assets/glass/turn-2.webp')];
  tableSheet = load('assets/glass/table.webp');
  sheets.forEach(s => s.addEventListener('load', () => { shown = -1; draw(pos); }));
  tableSheet.addEventListener('load', () => drawTable(0));
}, { rootMargin: '150% 0px' }).observe(section);
new IntersectionObserver(e => visible = e[0].isIntersecting).observe(section);

ticks.push(dt => {
  if (!visible) return;
  pos += (target() - pos) * .12; draw(pos);
  if (look === null) { clock += dt / 2600; tpos += ((1 - Math.cos(clock)) * 17.5 - tpos) * .1; } else tpos += (look - tpos) * .12;
  drawTable(tpos);
});
}
