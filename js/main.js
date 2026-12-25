{
const $ = id => document.getElementById(id);
const root = document.documentElement;
const calm = { get matches() { return root.classList.contains('calm'); } };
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
const figure = (id, sizes, named) => {
  const w = WORKS[id];
  return `<figure class="work" ${named ? `id="${id}"` : ''} style="--ar:${w.px[0] / w.px[1]}">
    <button type="button" class="art" data-open="${id}">${picture(id, sizes)}</button>
    <figcaption><strong>${both(w.vi, w.en)}</strong><span>${meta(w)}</span></figcaption></figure>`;
};
const SIZES = {
  detail: '(max-width:820px) 92vw, 42vw', pair: '(max-width:820px) 88vw, 46vw',
  'wide-left': '(max-width:820px) 92vw, 80vw', 'wide-right': '(max-width:820px) 92vw, 80vw', bleed: '100vw'
};
const row = named => r => {
  const close = r.detail ? `<figure class="close"><div class="crop" data-crop="${r.works[0]}" data-x="${r.detail[0]}" data-y="${r.detail[1]}">
    <img src="${src(r.works[0])}" loading="lazy" decoding="async" alt=""></div><figcaption>${both('Chi tiết', 'Detail')}</figcaption></figure>` : '';
  return `<section class="row ${r.hang}${r.flip ? ' flip' : ''}" ${r.group ? `id="${r.group.id}"` : ''} data-wall="${WORKS[r.works[0]].wall}">
    ${r.group ? `<h2>${both(r.group.vi, r.group.en)}</h2>` : ''}${r.works.map(id => figure(id, SIZES[r.hang], named)).join('')}${close}${SCATTER[r.beads || r.works[0]] ? `<div class="scatter" data-scatter="${r.beads || r.works[0]}" aria-hidden="true"></div>` : ''}</section>`;
};
$('darkRows').innerHTML = DARK_ROWS.map(row(false)).join('');
$('lightRows').innerHTML = LIGHT_ROWS.map(row(false)).join('');
$('allDark').innerHTML = ALL_DARK.map(row(true)).join('');
$('allLight').innerHTML = ALL_LIGHT.map(row(true)).join('');
$('showArt').innerHTML = figure('hoa-8', '(max-width:820px) 100vw, 58vw');
for (const b of document.querySelectorAll('.prop button')) b.innerHTML = picture(b.dataset.open, '30vw', true);

/* ---------- news ---------- */
const photo = n => { const f = PHOTOS[n]; return `<img class="p-${n}" src="assets/news/${n}.webp" width="${f.px[0]}" height="${f.px[1]}" loading="lazy" decoding="async" alt="${f.vi}" data-alt-vi="${f.vi}" data-alt-en="${f.en}">`; };
$('newsList').innerHTML = NEWS.map((n, i) => `<article class="${i ? 'item' : 'lead'}">
  ${n.photos ? `<div class="photos">${n.photos.map(photo).join('')}</div>` : ''}
  <div class="words2"><p class="when">${n.date}, ${n.source}</p>
  <h3 lang="vi"><a href="${n.url}">${n.title}</a></h3>
  <p>${both(n.vi, n.en)}</p></div></article>`).join('');

$('heroWork').innerHTML = picture('chim-1', '1000px');

/* ---------- beads: round cuts from the paintings ---------- */
const bead = ([id, x, y, d], vw) => {
  const px = vw ? d * innerWidth / 100 : d, big = px > 110 || devicePixelRatio > 1.4 && px > 55;
  const k = Math.min(1, 1000 / Math.max(...WORKS[id].px)), [W, H] = WORKS[id].px.map(n => n * (big ? .72 : k * .9));
  return `background-image:url(${src(id, big ? '' : '-m')});background-size:${W}px ${H}px;background-position:${px / 2 - W * x / 100}px ${px / 2 - H * y / 100}px;width:${px}px;height:${px}px`;
};
function drawBeads() {
  const n = RING.length * 2, small = innerWidth <= 820 ? .6 : Math.max(.8, innerWidth / 1440);
  $('ring').innerHTML = [...RING, ...RING].map((b, i) => `<i style="--a:${360 / n * i}deg"><i style="${bead([b[0], b[1], b[2], b[3] * small])}"></i></i>`).join('');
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
  const id = el.dataset.art, ph = el.dataset.photo;
  if (ph) {
    const [pw, phh] = PHOTOS[ph].px;
    el.style.setProperty('--ar', pw / phh); el.classList.add('wide');
    el.innerHTML = `<img src="assets/news/${ph}.webp" width="${pw}" height="${phh}" loading="lazy" decoding="async" alt="${PHOTOS[ph].vi}" data-alt-vi="${PHOTOS[ph].vi}" data-alt-en="${PHOTOS[ph].en}">`;
    continue;
  }
  const w = WORKS[id];
  el.style.setProperty('--ar', w.px[0] / w.px[1]);
  if (w.px[0] > w.px[1]) el.classList.add('wide');
  el.innerHTML = `<img src="${src(id, '-m')}" srcset="${src(id, '-m')} ${Math.round(w.px[0] * 1000 / Math.max(...w.px))}w, ${src(id)} ${w.px[0]}w" sizes="(max-width:820px) 80vw, 30vw" width="${w.px[0]}" height="${w.px[1]}" loading="lazy" decoding="async" alt="">`;
}

const ORDER = [...ALL_DARK, ...ALL_LIGHT].flatMap(r => r.works);
const count = { chim: 4, 'phu-nu': 6, 'phong-canh': 2, hoa: 8 };
for (const k in count) count[k] = ORDER.filter(id => k === 'chim' ? /^(chim|ngua)/.test(id) : id.startsWith(k)).length;
$('groups').innerHTML = ALL_DARK.filter(r => r.group).map(r => `<a href="#${r.group.id}">${both(r.group.vi, r.group.en)}<sup>${count[r.group.id]}</sup></a>`).join('');

if (EXHIBITION.title) $('showTitle').innerHTML = both(EXHIBITION.title.vi, EXHIBITION.title.en);
if (EXHIBITION.dates || EXHIBITION.venue) {
  $('showInfo').innerHTML = [EXHIBITION.dates, EXHIBITION.venue].filter(Boolean).map(x => `<b>${both(x.vi, x.en)}</b>`).join('');
}

/* ---------- language ---------- */
const TITLES = { vi: ['Hải Xuân, họa sĩ', 'Tất cả tác phẩm, Hải Xuân'], en: ['Hải Xuân, artist', 'All paintings, Hải Xuân'] };
let everything = false; // true while the page with all paintings is open
let lang = 'vi', shown = null;
function setLang(l, announce) {
  lang = l;
  root.lang = l;
  document.title = TITLES[l][+everything];
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === l);
  for (const i of document.querySelectorAll('[data-alt-vi]')) i.alt = i.getAttribute('data-alt-' + l);
  if (shown) $('vImg').alt = WORKS[shown].alt[l];
  if (announce) $('say').textContent = l === 'vi' ? 'Trang đang hiển thị bằng tiếng Việt' : 'The page is now in English';
  measure();
}
for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => {
  const go = () => setLang(b.dataset.lang, true);
  document.startViewTransition && !calm.matches ? document.startViewTransition(go) : go();
  try { localStorage.setItem('hx-lang', lang); } catch {}
});

/* ---------- menu on phones ---------- */
const menu = on => { $('menu').classList.toggle('open', on); $('menuBtn').setAttribute('aria-expanded', on); };
$('menuBtn').addEventListener('click', () => menu(!$('menu').classList.contains('open')));
$('menu').addEventListener('click', e => e.target.closest('a') && menu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && $('menu').classList.contains('open')) { menu(false); $('menuBtn').focus(); } });

/* ---------- scroll: wall colour, hero, close-ups ---------- */
let halves = [], crops = [], drifts = [], hero = {}, intro = {}, words = [], rolls = [], life = [0, 0], contactTop = 0, vh = 0, lastW = 0;
const top = el => el.getBoundingClientRect().top + scrollY;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = t => t * t * (3 - 2 * t);

function measure() {
  vh = innerHeight;
  if (innerWidth !== lastW) { lastW = innerWidth; drawBeads(); }
  const view = everything ? $('all') : $('top'), has = s => view.querySelector(s);
  halves = [['--night', '.night'], ['--spring', '.spring']].map(([name, q]) => ({
    name, stops: [...has(q).querySelectorAll('[data-wall]')].map(s => ({ y: top(s) + vh * (s.dataset.late || 0), c: s.dataset.wall }))
  }));
  // below the pond the bar turns to spring colours
  halves[0].end = top(has('.bleed')) + has('.bleed').offsetHeight - 60;
  contactTop = top(everything ? $('allEnd') : $('lien-he'));
  life = everything ? [0, 0] : [top($('hanh-trinh')), top($('phong-cach'))];
  const small = innerWidth <= 820;
  crops = [...view.querySelectorAll('.crop')].map(el => {
    const p = WORKS[el.dataset.crop].px, img = el.firstElementChild, bw = el.clientWidth, bh = el.clientHeight;
    const k = Math.max(1, bw / p[0] * 1.02, bh / p[1] * 1.3), W = p[0] * k, H = p[1] * k;
    img.style.width = W + 'px'; img.style.height = H + 'px';
    return { el, ox: 0, oy: 0, tx: 0, ty: 0, img, y: top(el), bh, x: clamp(W * el.dataset.x / 100 - bw / 2, 0, W - bw), cy: H * el.dataset.y / 100 - bh / 2, max: H - bh, maxx: W - bw };
  });
  if (everything) { drifts = []; rolls = []; words = []; intro = { run: -1 }; hero = null; return paint(); }
  drifts = [...document.querySelectorAll('.drift')].map(el => {
    if (small) el.style.transform = '';
    const box = small ? el : el.parentElement;
    return { el, small, wait: el.dataset.show.startsWith('0,') ? 0 : .16, y: top(box), h: box.offsetHeight, side: el.classList.contains('l') ? -1 : 1 };
  });

  const st = $('intro').firstElementChild, mo = $('moon'), mx = mo.offsetLeft + mo.offsetWidth / 2, my = mo.offsetTop + mo.offsetHeight / 2;
  intro = { run: $('intro').offsetHeight - vh, k: Math.hypot(Math.max(mx, st.clientWidth - mx), Math.max(my, vh - my)) / (mo.offsetWidth / 2) * 1.04 };
  rolls = small || calm.matches ? [] : [...document.querySelectorAll('.roll')].map(el => ({ el, y: top(el.parentElement), h: el.parentElement.offsetHeight }));
  if (small) for (const el of document.querySelectorAll('.roll')) el.style.transform = '';
  words = [...document.querySelectorAll('.lit .word')].filter(e => e.offsetParent).map((el, i, a) => ({ el, i, n: a.length, y: top(el.closest('.lit')), h: el.closest('.lit').offsetHeight }));

  const w = $('window').clientWidth, h = $('window').clientHeight, ar = WORKS['chim-1'].px[0] / WORKS['chim-1'].px[1];
  const h1 = h * .86, w1 = h1 * ar, big = Math.max(2.5, w / w1 * 1.12);
  hero = { w, h, W: w1 * big, H: h1 * big, big, run: $('hero').offsetHeight - vh, y: top($('hero')) };
  Object.assign($('heroWork').style, { width: hero.W + 'px', height: hero.H + 'px' });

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

let cur = scrollY;
function paint() {
  const y = cur, mid = y + vh * .55;
  const walls = halves.map(h => wallAt(h, mid));
  halves.forEach((h, i) => root.style.setProperty(h.name, walls[i]));
  const line = y + 34, zone = line > contactTop - 40 ? 2 : line > halves[0].end ? 1 : 0;
  const opening = !everything && (calm.matches ? line < $('intro').offsetHeight : y < intro.run - vh * .2);
  root.style.setProperty('--barwall', opening ? (calm.matches ? '#2b0712' : 'transparent') : zone === 2 ? '#14213d' : walls[zone]);
  root.style.setProperty('--barink', opening ? 'var(--pale)' : ['var(--pale)', 'var(--sea)', 'var(--pale)'][zone]);
  root.style.setProperty('--btnink', opening ? 'var(--wine)' : 'var(--barwall)');
  root.style.setProperty('--prog', (y / Math.max(1, root.scrollHeight - vh)).toFixed(4));

  // opening: the red moon grows, and night falls over it until it is the wall behind the paintings
  if (!everything && !calm.matches && y < intro.run + vh) {
    const p = clamp(y / intro.run), e = ease(clamp(p / .64));
    root.style.setProperty('--p', p.toFixed(4));
    $('moon').style.transform = `scale(${(1 + (intro.k - 1) * e).toFixed(4)})`;
    $('moon').style.background = `color-mix(in oklab, #14213d ${(ease(clamp((p - .2) / .44)) * 100).toFixed(1)}%, #ef4e50)`;
  }
  // the text rolls a little slower than the page, so it keeps the paintings company
  for (const r of rolls) { const o = y + vh / 2 - r.y - r.h / 2; if (Math.abs(o) < r.h) r.el.style.transform = `translateY(${(o * .4).toFixed(1)}px)`; }
  for (const w of words) w.el.style.opacity = calm.matches ? 1 : (.16 + .84 * clamp((y + vh * .82 - w.y) / (vh * .5 + w.h) * 1.25 * w.n - w.i)).toFixed(2);

  // end credits: slide in from the side, rest beside the text, fade away
  // u = how many screens of this period have passed the middle of the window
  for (const d of drifts) {
    if (calm.matches) break;
    let into, out;
    if (d.small) {
      const t = clamp((y + vh - d.y) / (vh + d.h));
      into = ease(clamp(t / .2)); out = ease(clamp((t - .84) / .16));
    } else {
      const u = (y + vh / 2 - d.y) / vh, len = d.h / vh;
      into = ease(clamp((u - d.wait) / .3));                   // slide in
      out = ease(clamp((u - (len - .3 + d.wait * .3)) / .26)); // rest, then fade
    }
    d.el.style.opacity = (into * (1 - out)).toFixed(3);
    d.el.style.transform = `translate(${(d.side * (1 - into) * (d.small ? 40 : 22)).toFixed(2)}vw,${(-out * 9).toFixed(2)}vh) rotate(${(d.side * ((1 - into) * 9 - out * 4)).toFixed(2)}deg) scale(${(.9 + into * .1 - out * .08).toFixed(3)})`;
  }

  if (hero) {
  // hero: from the beads out to the whole painting
  const t = calm.matches ? 1 : ease(clamp((y - hero.y) / (hero.run * .82)));
  const k = Math.pow(1 / hero.big, t), W = hero.W * k, H = hero.H * k;
  const fx = clamp(hero.w / 2 - W * .52, Math.min(0, hero.w - W), 0), fy = clamp(hero.h / 2 - H * .7, Math.min(0, hero.h - H), 0);
  const cx = (hero.w - W) / 2, cy = (hero.h - H) / 2;
  $('heroWork').style.transform = `translate(${(fx + (cx - fx) * t - hero.w / 2).toFixed(1)}px,${(fy + (cy - fy) * t - hero.h / 2).toFixed(1)}px) scale(${k.toFixed(4)})`;
  }

  for (const c of crops) {
    const p = calm.matches ? 0 : clamp((c.y + c.bh / 2 - y - vh / 2) / vh, -1, 1);
    c.img.style.transform = `translate(${-clamp(c.x + c.ox, 0, c.maxx)}px,${-clamp(c.cy + p * 130 + c.oy, 0, c.max)}px)`;
  }
}
// one clock for everything that moves; the scroll position is eased a little
const ticks = [];
let last = 0, px = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(50, t - last || 16), y = scrollY; last = t;
  const gap = y - cur;
  cur = calm.matches || Math.abs(gap) < .4 ? y : cur + gap * (1 - Math.pow(.83, dt / 16.7));
  let pan = false;
  for (const c of crops) if (Math.abs(c.tx - c.ox) + Math.abs(c.ty - c.oy) > .3) { c.ox += (c.tx - c.ox) * .1; c.oy += (c.ty - c.oy) * .1; pan = true; }
  if (cur !== px || pan) paint();
  if (!calm.matches) for (const f of ticks) f(dt, t, cur, cur - px);
  px = cur;
}
requestAnimationFrame(frame);
addEventListener('resize', measure);
addEventListener('load', measure);
document.fonts?.ready.then(measure);

/* ---------- viewer ---------- */
const viewer = $('viewer'), pan = $('vPan'), img = $('vImg');
let opener = null;
// the painting flies from the wall into the viewer and back (where the browser can)
const ready = i => Promise.race([i.decode().catch(() => {}), new Promise(r => setTimeout(r, 500))]);
function fly(from, change, to) {
  if (calm.matches || !document.startViewTransition) return change();
  from.style.viewTransitionName = 'work';
  let end;
  const v = document.startViewTransition(async () => {
    from.style.viewTransitionName = '';
    await change();
    end = to();
    if (end) end.style.viewTransitionName = 'work';
  });
  v.finished.finally(() => { from.style.viewTransitionName = ''; if (end) end.style.viewTransitionName = ''; });
}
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
const step = d => fly(img, async () => { next(d); await ready(img); }, () => img);
const next = d => show(ORDER[(ORDER.indexOf(shown) + d + ORDER.length) % ORDER.length]);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (!b) return;
  opener = b;
  const from = b.querySelector('img');
  fly(from, async () => {
    show(b.dataset.open);
    viewer.showModal();
    $('vClose').focus({ focusVisible: false });
    root.style.overflow = 'hidden';
    await ready(img);
  }, () => img);
});
viewer.addEventListener('close', () => { root.style.overflow = ''; shown = null; opener?.focus({ preventScroll: true }); });
$('vClose').addEventListener('click', () => {
  const back = opener?.dataset.open === shown && opener.querySelector('img');
  fly(img, () => viewer.close(), () => back);
});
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
  if (location.hash === '#lien-he') $('lien-he').scrollIntoView(); else location.hash = '#lien-he';
});

/* ---------- the page with all paintings: #tat-ca, or #hoa-4 for one painting ---------- */
let place = 0, clicked = 0; // back button: return to the same spot. A link: go where it says.
addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) clicked = performance.now(); }, true);
function route() {
  const link = performance.now() - clicked < 1500; clicked = 0;
  const h = decodeURIComponent(location.hash.slice(1)), el = h && document.getElementById(h);
  const next = !!el && $('all').contains(el);
  if (next === everything) return;
  if (next && link) place = scrollY;
  everything = next;
  $('top').hidden = next; $('all').hidden = !next;
  document.title = TITLES[lang][+next];
  measure();
  if (next && h !== 'tat-ca') el.scrollIntoView({ behavior: 'instant', block: WORKS[h] ? 'center' : 'start' });
  else if (!next && link && el && el !== $('top')) el.scrollIntoView({ behavior: 'instant' });
  else scrollTo({ top: next || link ? 0 : place, behavior: 'instant' });
  cur = scrollY; paint();
  dispatchEvent(new Event('hx-view'));
}
addEventListener('hashchange', route);

let saved = new URLSearchParams(location.search).get('lang');
try { saved = saved || localStorage.getItem('hx-lang'); } catch {}
setLang(saved === 'en' ? 'en' : 'vi');
route();

// shared with motion.js
window.HX = { ticks, calm, measure, crops: () => crops, all: () => everything, zone: () => {
  const l = cur + vh * .5;
  return l > contactTop ? 'gold' : l > life[0] && l < life[1] ? 'none' : l > halves[0].end ? 'petal' : 'gold';
} };
}
