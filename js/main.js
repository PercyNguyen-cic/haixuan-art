{
const $ = id => document.getElementById(id);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const both = (vi, en) => `<span class="vi">${vi}</span><span class="en" lang="en">${en}</span>`;
const src = (id, s = '') => `assets/works/${id}${s}.webp`;

/* ---------- building the walk from works.js ---------- */
const meta = w => {
  const cm = `${w.size[0]} × ${w.size[1]} cm`;
  const more = l => [w.medium && w.medium[l], w.year].filter(Boolean).map(x => ', ' + x).join('');
  return both((w.exact ? '' : 'khoảng ') + cm + more('vi'), (w.exact ? '' : 'approx. ') + cm + more('en'));
};
const picture = (id, sizes, eager) => {
  const w = WORKS[id], k = 1000 / Math.max(...w.px), mw = Math.round(w.px[0] * Math.min(1, k));
  return `<img src="${src(id, '-m')}" srcset="${src(id, '-m')} ${mw}w, ${src(id)} ${w.px[0]}w" sizes="${sizes}" width="${w.px[0]}" height="${w.px[1]}"
    ${eager ? '' : 'loading="lazy"'} decoding="async" alt="${w.alt.vi}" data-alt-vi="${w.alt.vi}" data-alt-en="${w.alt.en}">`;
};
const figure = (id, sizes) => {
  const w = WORKS[id];
  return `<figure class="work" id="${id}" style="--ar:${w.px[0] / w.px[1]}">
    <button type="button" class="art" data-open="${id}">${picture(id, sizes)}</button>
    <figcaption><strong>${both(w.vi, w.en)}</strong><span>${meta(w)}</span></figcaption></figure>`;
};
const SIZES = {
  detail: '(max-width:820px) 92vw, 42vw', pair: '(max-width:820px) 88vw, 46vw',
  'wide-left': '(max-width:820px) 92vw, 80vw', 'wide-right': '(max-width:820px) 92vw, 80vw', bleed: '100vw'
};
const row = r => {
  const close = r.detail ? `<figure class="close"><div class="crop" data-crop="${r.works[0]}" data-x="${r.detail[0]}" data-y="${r.detail[1]}">
    <img src="${src(r.works[0])}" loading="lazy" decoding="async" alt=""></div><figcaption>${both('Chi tiết', 'Detail')}</figcaption></figure>` : '';
  return `<section class="row ${r.hang}${r.flip ? ' flip' : ''}" ${r.group ? `id="${r.group.id}"` : ''} data-wall="${WORKS[r.works[0]].wall}">
    ${r.group ? `<h2>${both(r.group.vi, r.group.en)}</h2>` : ''}${r.works.map(id => figure(id, SIZES[r.hang])).join('')}${close}${SCATTER[r.works[0]] ? `<div class="scatter" data-scatter="${r.works[0]}" aria-hidden="true"></div>` : ''}</section>`;
};
$('darkRows').innerHTML = DARK_ROWS.map(row).join('');
$('lightRows').innerHTML = LIGHT_ROWS.map(row).join('');
$('showArt').innerHTML = figure('hoa-8', '(max-width:820px) 100vw, 58vw');
$('heroWork').innerHTML = picture('chim-1', '1000px');

/* ---------- beads: round cuts from the paintings ---------- */
const bead = ([id, x, y, d], vw) => {
  const px = vw ? d * innerWidth / 100 : d, big = px > 110 || devicePixelRatio > 1.4 && px > 55;
  const k = Math.min(1, 1000 / Math.max(...WORKS[id].px)), [W, H] = WORKS[id].px.map(n => n * (big ? .72 : k * .9));
  return `background-image:url(${src(id, big ? '' : '-m')});background-size:${W}px ${H}px;background-position:${px / 2 - W * x / 100}px ${px / 2 - H * y / 100}px;width:${px}px;height:${px}px`;
};
function drawBeads() {
  for (const el of document.querySelectorAll('[data-strand]'))
    el.innerHTML = STRANDS[el.dataset.strand].map(b => `<i style="${bead(b)}"></i>`).join('');
  for (const el of document.querySelectorAll('[data-scatter]'))
    el.innerHTML = SCATTER[el.dataset.scatter].map(b => `<i style="${bead(b, true)};left:${b[4]}%;top:${b[5]}%"></i>`).join('');
}
for (const el of document.querySelectorAll('[data-lens]')) {
  const [id, x, y] = el.dataset.lens.split(',');
  el.firstElementChild.outerHTML = `<div class="crop" data-crop="${id}" data-x="${x}" data-y="${y}"><img src="${src(id)}" loading="lazy" decoding="async" alt=""></div>`;
}

/* ---------- paintings that drift through the timeline ---------- */
for (const el of document.querySelectorAll('.drift')) {
  const id = el.dataset.art, w = WORKS[id];
  el.style.setProperty('--ar', w.px[0] / w.px[1]);
  if (w.px[0] > w.px[1]) el.classList.add('wide');
  el.innerHTML = `<img src="${src(id, '-m')}" srcset="${src(id, '-m')} ${Math.round(w.px[0] * 1000 / Math.max(...w.px))}w, ${src(id)} ${w.px[0]}w" sizes="(max-width:820px) 80vw, 30vw" width="${w.px[0]}" height="${w.px[1]}" loading="lazy" decoding="async" alt="">`;
}

const ORDER = ['chim-1', ...DARK_ROWS.flatMap(r => r.works), ...LIGHT_ROWS.flatMap(r => r.works), 'hoa-8'];
$('wall').innerHTML = ORDER.map(id => {
  const w = WORKS[id];
  return `<li style="--w:${w.size[0]}"><button type="button" data-open="${id}" data-name="${id}"><img src="${src(id, '-s')}" width="${w.px[0]}" height="${w.px[1]}" loading="lazy" decoding="async" alt=""></button></li>`;
}).join('');
const count = { chim: 4, 'phu-nu': 6, 'phong-canh': 2, hoa: 8 };
for (const k in count) count[k] = ORDER.filter(id => k === 'chim' ? /^(chim|ngua)/.test(id) : id.startsWith(k)).length;
$('groups').innerHTML = DARK_ROWS.filter(r => r.group).map(r => `<a href="#${r.group.id}">${both(r.group.vi, r.group.en)}<sup>${count[r.group.id]}</sup></a>`).join('');

if (EXHIBITION.title) $('showTitle').innerHTML = both(EXHIBITION.title.vi, EXHIBITION.title.en);
if (EXHIBITION.dates || EXHIBITION.venue) {
  $('showInfo').innerHTML = [EXHIBITION.dates, EXHIBITION.venue].filter(Boolean).map(x => `<b>${both(x.vi, x.en)}</b>`).join('');
}

/* ---------- language ---------- */
const TITLES = { vi: 'Hải Xuân, họa sĩ', en: 'Hải Xuân, artist' };
let lang = 'vi', shown = null;
function setLang(l, announce) {
  lang = l;
  root.lang = l;
  document.title = TITLES[l];
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === l);
  for (const i of document.querySelectorAll('[data-alt-vi]')) i.alt = i.getAttribute('data-alt-' + l);
  for (const b of document.querySelectorAll('[data-name]')) b.setAttribute('aria-label', WORKS[b.dataset.name][l]);
  if (shown) $('vImg').alt = WORKS[shown].alt[l];
  if (announce) $('say').textContent = l === 'vi' ? 'Trang đang hiển thị bằng tiếng Việt' : 'The page is now in English';
  measure();
}
for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => {
  setLang(b.dataset.lang, true);
  try { localStorage.setItem('hx-lang', lang); } catch {}
});

/* ---------- menu on phones ---------- */
const menu = on => { $('menu').classList.toggle('open', on); $('menuBtn').setAttribute('aria-expanded', on); };
$('menuBtn').addEventListener('click', () => menu(!$('menu').classList.contains('open')));
$('menu').addEventListener('click', e => e.target.closest('a') && menu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && $('menu').classList.contains('open')) { menu(false); $('menuBtn').focus(); } });

/* ---------- scroll: wall colour, hero, close-ups ---------- */
let halves = [], crops = [], drifts = [], hero = {}, contactTop = 0, vh = 0, lastW = 0;
const top = el => el.getBoundingClientRect().top + scrollY;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = t => t * t * (3 - 2 * t);

function measure() {
  vh = innerHeight;
  if (innerWidth !== lastW) { lastW = innerWidth; drawBeads(); }
  halves = [['--red', $('red')], ['--night', $('night')], ['--spring', $('spring')]].map(([name, el]) => ({
    name, el, end: top(el) + el.offsetHeight,
    stops: [...el.querySelectorAll('[data-wall]')].map(s => ({ y: top(s) + vh * (s.dataset.late || 0), c: s.dataset.wall }))
  }));
  // below the pond the bar turns to spring colours
  halves[1].end = top($('hoa')) + $('hoa').offsetHeight - 60;
  contactTop = top($('lien-he'));
  // the bar turns pale halfway through the fade from red to night
  halves[0].end = top(document.querySelector('.strand')) + vh * .15 + 34;
  const small = innerWidth <= 820;
  drifts = [...document.querySelectorAll('.drift')].map(el => {
    const box = small ? el : el.parentElement, [a, b] = el.dataset.show.split(',').map(Number);
    return { el, small, a: small ? 0 : a, b: small ? 1 : b, y: top(box), h: box.offsetHeight, side: el.classList.contains('l') ? -1 : 1 };
  });

  const w = $('window').clientWidth, h = $('window').clientHeight, ar = WORKS['chim-1'].px[0] / WORKS['chim-1'].px[1];
  const h1 = h * .86, w1 = h1 * ar, big = Math.max(2.5, w / w1 * 1.12);
  hero = { w, h, W: w1 * big, H: h1 * big, big, run: $('hero').offsetHeight - vh, y: top($('hero')) };
  Object.assign($('heroWork').style, { width: hero.W + 'px', height: hero.H + 'px' });

  crops = [...document.querySelectorAll('.crop')].map(el => {
    const p = WORKS[el.dataset.crop].px, img = el.firstElementChild, bw = el.clientWidth, bh = el.clientHeight;
    const k = Math.max(1, bw / p[0] * 1.02, bh / p[1] * 1.3), W = p[0] * k, H = p[1] * k;
    img.style.width = W + 'px'; img.style.height = H + 'px';
    return { img, y: top(el), bh, x: clamp(W * el.dataset.x / 100 - bw / 2, 0, W - bw), cy: H * el.dataset.y / 100 - bh / 2, max: H - bh };
  });
  paint();
}

function wallAt(half, y) {
  const s = half.stops, reach = vh * .3;
  let i = 0;
  while (i < s.length - 1 && y > s[i + 1].y - reach) i++;
  if (!i) return s[0].c;
  const t = clamp((y - (s[i].y - reach)) / (2 * reach));
  return t >= 1 ? s[i].c : `color-mix(in oklab, ${s[i].c} ${(ease(t) * 100).toFixed(1)}%, ${s[i - 1].c})`;
}

function paint() {
  const y = scrollY, mid = y + vh * .55;
  const walls = halves.map(h => wallAt(h, mid));
  halves.forEach((h, i) => root.style.setProperty(h.name, walls[i]));
  const line = y + 34, zone = line > contactTop - 40 ? 3 : line > halves[1].end ? 2 : line > halves[0].end ? 1 : 0;
  root.style.setProperty('--barwall', zone === 3 ? '#14213d' : zone === 1 && y < hero.y ? walls[0] : walls[zone]);
  root.style.setProperty('--barink', ['var(--wine)', 'var(--pale)', 'var(--sea)', 'var(--pale)'][zone]);

  // end credits: slide in from the side, rest beside the text, fade away
  for (const d of drifts) {
    if (calm.matches) break;
    const edge = d.small ? .3 : .34;
    const t = d.small ? clamp((y + vh - d.y) / (vh + d.h)) : clamp((y + vh * .8 - d.y) / (d.h + vh * .6));
    const p = clamp((t - d.a) / (d.b - d.a)), into = ease(clamp(p / edge)), out = ease(clamp((p - 1 + edge) / edge));
    d.el.style.opacity = (into * (1 - out)).toFixed(3);
    d.el.style.transform = `translate(${(d.side * (1 - into) * (d.small ? 40 : 22)).toFixed(2)}vw,${(-out * 9).toFixed(2)}vh) scale(${(1 - out * .06).toFixed(3)})`;
  }
  if (!calm.matches && y < vh * 1.2) $('portrait').style.transform = `scale(${(1.08 - .08 * clamp(y / vh)).toFixed(4)})`;

  // hero: from the beads out to the whole painting
  const t = calm.matches ? 1 : ease(clamp((y - hero.y) / (hero.run * .82)));
  const k = Math.pow(1 / hero.big, t), W = hero.W * k, H = hero.H * k;
  const fx = clamp(hero.w / 2 - W * .52, Math.min(0, hero.w - W), 0), fy = clamp(hero.h / 2 - H * .7, Math.min(0, hero.h - H), 0);
  const cx = (hero.w - W) / 2, cy = (hero.h - H) / 2;
  $('heroWork').style.transform = `translate(${(fx + (cx - fx) * t - hero.w / 2).toFixed(1)}px,${(fy + (cy - fy) * t - hero.h / 2).toFixed(1)}px) scale(${k.toFixed(4)})`;

  for (const c of crops) {
    const p = calm.matches ? 0 : clamp((c.y + c.bh / 2 - y - vh / 2) / vh, -1, 1);
    c.img.style.transform = `translate(${-c.x}px,${-clamp(c.cy + p * 130, 0, c.max)}px)`;
  }
}
let queued = false;
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; paint(); }); } }, { passive: true });
addEventListener('resize', measure);
addEventListener('load', measure);
document.fonts?.ready.then(measure);

/* ---------- viewer ---------- */
const viewer = $('viewer'), pan = $('vPan'), img = $('vImg');
let opener = null;
const isLight = c => { const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 140; };
function zoom(on, px = .5, py = .5) {
  pan.classList.toggle('zoomed', on);
  $('vZoom').setAttribute('aria-pressed', on);
  if (!on) { img.style.width = img.style.height = ''; return; }
  const [w, h] = WORKS[shown].px, k = Math.max(1, pan.clientWidth / w);
  img.style.width = w * k + 'px'; img.style.height = h * k + 'px';
  pan.scrollTo(w * k * px - pan.clientWidth / 2, h * k * py - pan.clientHeight / 2);
}
function show(id) {
  shown = id;
  const w = WORKS[id];
  zoom(false);
  img.src = src(id); img.width = w.px[0]; img.height = w.px[1]; img.alt = w.alt[lang];
  $('vTitle').innerHTML = both(w.vi, w.en);
  $('vMeta').innerHTML = meta(w);
  viewer.style.setProperty('--vwall', w.wall);
  viewer.style.setProperty('--vink', isLight(w.wall) ? 'var(--sea)' : 'var(--pale)');
}
const step = d => show(ORDER[(ORDER.indexOf(shown) + d + ORDER.length) % ORDER.length]);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (!b) return;
  opener = b;
  show(b.dataset.open);
  viewer.showModal();
  $('vClose').focus({ focusVisible: false });
  root.style.overflow = 'hidden';
});
viewer.addEventListener('close', () => { root.style.overflow = ''; shown = null; opener?.focus({ preventScroll: true }); });
$('vClose').addEventListener('click', () => viewer.close());
$('vPrev').addEventListener('click', () => step(-1));
$('vNext').addEventListener('click', () => step(1));
$('vZoom').addEventListener('click', () => zoom(!pan.classList.contains('zoomed')));
img.addEventListener('click', e => {
  const r = img.getBoundingClientRect();
  zoom(!pan.classList.contains('zoomed'), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
});
viewer.addEventListener('keydown', e => {
  if (pan.classList.contains('zoomed')) return; // arrows move around the enlarged painting
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});
$('vAsk').addEventListener('click', e => {
  e.preventDefault();
  const w = WORKS[shown];
  document.querySelector('[data-ask=vi]').textContent = w.vi;
  document.querySelector('[data-ask=en]').textContent = w.en;
  $('askNone').hidden = true; $('askOne').hidden = false;
  opener = null;
  viewer.close();
  $('lien-he').scrollIntoView();
});

let saved = new URLSearchParams(location.search).get('lang');
try { saved = saved || localStorage.getItem('hx-lang'); } catch {}
setLang(saved === 'en' ? 'en' : 'vi');
}
