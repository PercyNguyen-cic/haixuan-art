// All the decorative motion. The site works without this file.
{
const $ = id => document.getElementById(id), root = document.documentElement;
const { ticks, calm, measure } = HX;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- footer switch ---------- */
$('stillBtn').addEventListener('click', () => {
  try { localStorage.setItem('hx-still', calm.matches ? '0' : '1'); location.reload(); }
  catch { root.classList.toggle('calm'); measure(); }
});

/* ---------- split text; screen readers get the whole phrase ---------- */
function split(el, letters) {
  const parts = el.querySelector(':scope > .vi, :scope > .big') ? [...el.children].filter(e => !e.matches('sup')) : [el];
  let i = 0;
  for (const p of parts) {
    if (p.matches('.en')) i = 0;
    const text = p.textContent.trim().normalize('NFC');
    const inner = text.split(/[ \n]+/).map(w => `<span class="word">${letters ? [...w].map(ch => `<span class="c" style="--i:${i++}">${ch}</span>`).join('') : w}</span>`).join(' ');
    p.innerHTML = `<span class="sr">${text}</span><span aria-hidden="true">${inner}</span>`;
  }
}
split($('name'), true);
for (const h of document.querySelectorAll('h2, .year, .phone')) split(h, true);
const quote = document.querySelector('.style blockquote');
split(quote); quote.classList.add('lit');
[...$('ring').children].forEach((b, i) => b.firstElementChild.style.setProperty('--n', i));

for (const r of document.querySelectorAll('.roll')) [...r.querySelectorAll('h3, div p')].forEach(e => e.classList.add('rise'));
for (const e of document.querySelectorAll('.prologue, .lede, .say p, .show-text p, .show-text .btn, .links, .groups a, .glass-text h3, .glass-text h3 + p, .glass-text dl div, .glass-text .btn, .news .words2')) e.classList.add('rise');
for (const g of [document.querySelectorAll('.groups a')]) g.forEach((e, i) => e.style.setProperty('--late', i * .12 + 's'));

/* ---------- play once when it comes into view ---------- */
const seen = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }, { rootMargin: '0px 0px -12% 0px', threshold: .08 });
for (const e of document.querySelectorAll('h2, .year, .phone, .rise, .work, .close, .lens, .photos, .table')) seen.observe(e);
document.querySelector('.style h2').classList.add('split');

/* ---------- opening ---------- */
const start = () => requestAnimationFrame(() => { measure(); root.classList.add('go'); setTimeout(() => root.classList.add('opened'), 2600); });
Promise.race([Promise.all([$('portrait').decode().catch(() => {}), document.fonts.ready]), new Promise(r => setTimeout(r, 1800))]).then(() => root.classList.contains('gate') ? addEventListener('hx-enter', () => setTimeout(start, 250), { once: true }) : start());

let mx = 0, my = 0, tx = 0, ty = 0, cx = -999, cy = -999;
if (fine) addEventListener('pointermove', e => { cx = e.clientX; cy = e.clientY; tx = cx / innerWidth * 2 - 1; ty = cy / innerHeight * 2 - 1; }, { passive: true });
const leaving = [document.querySelector('.soon'), document.querySelector('.intro-foot')];
ticks.push((dt, t, y) => {
  for (const e of leaving) e.classList.toggle('leaving', y > innerHeight * .12);
  if (HX.all() || y > innerHeight * 1.7 || Math.abs(tx - mx) + Math.abs(ty - my) < .002) return;
  mx += (tx - mx) * .06; my += (ty - my) * .06;
  root.style.setProperty('--mx', mx.toFixed(3)); root.style.setProperty('--my', my.toFixed(3));
});

/* ---------- beads on the walls: float, turn, and roll away from the pointer ---------- */
let beads = [];
const findBeads = () => beads = [...document.querySelectorAll('.scatter i')].filter(e => e.offsetParent).map((el, i) => {
  const r = el.parentElement.getBoundingClientRect();
  return { el, x: el.offsetLeft + el.offsetWidth / 2 + r.left, y: el.offsetTop + el.offsetHeight / 2 + r.top + scrollY, r: el.offsetWidth / 2, s: .06 + (i % 4) * .045, ph: i * 1.7, dx: 0, dy: 0, vx: 0, vy: 0, z: 0 };
});
ticks.push((dt, t, y) => {
  const h = innerHeight;
  for (const b of beads) {
    const sy = b.y - y;
    if (sy < -h * .5 || sy > h * 1.5) continue;
    const lift = (sy - h / 2) * b.s + Math.sin(t / 1400 + b.ph) * 7;
    const ox = b.x + b.dx - cx, oy = sy + lift + b.dy - cy, d = Math.hypot(ox, oy) || 1, reach = b.r + 110;
    if (d < reach) { const f = (reach - d) / reach * 2.6; b.vx += ox / d * f; b.vy += oy / d * f; }
    b.vx = (b.vx - b.dx * .012) * .92; b.vy = (b.vy - b.dy * .012) * .92; b.dx += b.vx; b.dy += b.vy;
    b.z += ((sy < h * .92 ? 1 : 0) - b.z) * .08;
    b.el.style.transform = `translate(${b.dx.toFixed(1)}px,${(lift + b.dy).toFixed(1)}px) rotate(${(-sy * .08 + b.dx).toFixed(1)}deg) scale(${b.z.toFixed(3)})`;
  }
});

/* ---------- paintings lean towards the pointer; light follows it ---------- */
if (fine) {
  document.addEventListener('pointermove', e => {
    const a = !calm.matches && e.target.closest?.('.art');
    if (!a) return;
    const r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, k = a.closest('.bleed') ? 0 : 7;
    a.style.setProperty('--ry', ((x - .5) * k).toFixed(2) + 'deg'); a.style.setProperty('--rx', ((.5 - y) * k).toFixed(2) + 'deg');
    a.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); a.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
  }, { passive: true });
  for (const a of document.querySelectorAll('.art')) a.addEventListener('pointerleave', () => { a.style.setProperty('--rx', '0deg'); a.style.setProperty('--ry', '0deg'); });

  // move over a round lens or a close-up to look around inside it
  for (const el of document.querySelectorAll('.crop')) {
    const c = () => HX.crops().find(c => c.el === el);
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), k = c(); if (k && !calm.matches) { k.tx = ((e.clientX - r.left) / r.width - .5) * 260; k.ty = ((e.clientY - r.top) / r.height - .5) * 260; } });
    el.addEventListener('pointerleave', () => { const k = c(); if (k) k.tx = k.ty = 0; });
  }

  // the bead that follows the pointer
  const f = document.createElement('div');
  f.className = 'follow'; f.setAttribute('aria-hidden', 'true');
  f.innerHTML = '<span><span class="vi">Xem</span><span class="en" lang="en">View</span></span>';
  document.body.append(f);
  let fx = 0, fy = 0;
  ticks.push(() => {
    fx += (cx - fx) * .16; fy += (cy - fy) * .16;
    f.style.transform = `translate(${fx.toFixed(1)}px,${fy.toFixed(1)}px)`;
  });
  document.addEventListener('pointerover', e => f.classList.toggle('on', !calm.matches && !!e.target.closest?.('[data-open]')));

  // buttons pull towards the pointer
  for (const b of document.querySelectorAll('.btn')) {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); if (!calm.matches) b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * .22).toFixed(1)}px,${((e.clientY - r.top - r.height / 2) * .35).toFixed(1)}px)`; });
    b.addEventListener('pointerleave', () => b.style.transform = '');
  }
}

/* ---------- rings on the lotus pond ---------- */
for (const pond of document.querySelectorAll('.bleed .art')) {
  let drop = 0, lastDrop = 0, on = false;
  const ripple = (x, y) => {
    if (calm.matches || pond.querySelectorAll('.ripple').length > 7) return;
    const r = document.createElement('i');
    r.className = 'ripple'; r.style.left = x + '%'; r.style.top = y + '%';
    r.addEventListener('animationend', () => r.remove());
    pond.append(r);
  };
  pond.addEventListener('pointermove', e => {
    if (performance.now() - lastDrop < 260) return;
    lastDrop = performance.now();
    const r = pond.getBoundingClientRect(); ripple((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100);
  });
  new IntersectionObserver(e => on = e[0].isIntersecting).observe(pond);
  ticks.push(dt => { if (on && (drop -= dt) < 0) { drop = rnd(700, 1500); ripple(rnd(8, 92), rnd(20, 90)); } });
}

/* ---------- running exhibition line ---------- */
const march = $('march').firstElementChild, line = document.querySelector('#showTitle');
const beadsHTML = document.querySelector('[data-strand=show]');
const fill = () => {
  const one = [...line.children].map(l => l.outerHTML).join('').replace(/<span class="sr">.*?<\/span>/g, '').replace(/class="c"/g, '');
  const dot = beadsHTML.children[3]?.outerHTML || '';
  march.innerHTML = (one + dot).repeat(4);
};
let mxx = 0, w1 = 1;
ticks.push((dt, t, y, dy) => {
  const r = march.parentElement.getBoundingClientRect();
  if (r.top > innerHeight || r.bottom < 0) return;
  w1 = march.scrollWidth / 4 || 1;
  mxx = (mxx + dt * .07 + dy * .9) % w1;
  march.style.transform = `translateX(${-((mxx + w1) % w1).toFixed(1)}px)`;
});

/* ---------- gold dust at night, petals in spring ---------- */
const cv = $('air'), g = cv.getContext('2d');
let W, H, dpr, bits = [];
function size() {
  dpr = Math.min(devicePixelRatio, 1.5); W = innerWidth; H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  const n = W < 821 ? .5 : 1;
  bits = [...Array(Math.round(46 * n))].map(() => ({ k: 'gold', x: rnd(0, W), y: rnd(0, H), s: rnd(1.2, 3.6), v: rnd(.12, .5), a: rnd(0, 6.3), w: rnd(.01, .035), o: 0, c: Math.random() < .3 ? '#fff0c2' : '#f0b83a' }))
    .concat([...Array(Math.round(20 * n))].map(() => ({ k: 'petal', x: rnd(0, W), y: rnd(0, H), s: rnd(7, 16), v: rnd(.45, 1.1), a: rnd(0, 6.3), w: rnd(.008, .022), o: 0, c: ['#f0679b', '#f58fb3', '#e9447f', '#fbc0cf'][Math.random() * 4 | 0] })));
}
ticks.push((dt, t, y, dy) => {
  const mode = HX.zone(), f = dt / 16.7;
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  for (const b of bits) {
    b.o += ((b.k === mode ? 1 : 0) - b.o) * .04 * f;
    if (b.o < .02) continue;
    b.a += b.w * f;
    b.y += (b.k === 'gold' ? -b.v * .5 : b.v) * f - dy * (b.k === 'gold' ? .12 : .3) * (b.s / 10 + .4);
    b.x += Math.sin(b.a) * (b.k === 'gold' ? .25 : .9) * f + (b.k === 'petal' ? .35 * f : 0);
    if (b.y > H + 20) b.y = -20; if (b.y < -20) b.y = H + 20; if (b.x > W + 20) b.x = -20; if (b.x < -20) b.x = W + 20;
    g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.fillStyle = b.c;
    if (b.k === 'gold') { g.globalAlpha = b.o * (.35 + .65 * Math.abs(Math.sin(b.a * 3))); g.scale(1, .35 + .65 * Math.abs(Math.cos(b.a * 2))); g.beginPath(); g.moveTo(-b.s, -b.s * .4); g.lineTo(b.s * .3, -b.s); g.lineTo(b.s, b.s * .5); g.lineTo(-b.s * .4, b.s * .8); g.fill(); }
    else { g.globalAlpha = b.o * .85; g.scale(1, .25 + .75 * Math.abs(Math.cos(b.a * 1.6))); g.beginPath(); g.moveTo(0, -b.s); g.bezierCurveTo(b.s * .9, -b.s * .4, b.s * .7, b.s * .8, 0, b.s); g.bezierCurveTo(-b.s * .7, b.s * .8, -b.s * .9, -b.s * .4, 0, -b.s); g.fill(); }
    g.restore();
  }
});

const settle = () => { size(); measure(); fill(); findBeads(); };
settle();
addEventListener('resize', settle);
addEventListener('hx-view', findBeads);
addEventListener('load', settle);
document.fonts.ready.then(settle);
}
