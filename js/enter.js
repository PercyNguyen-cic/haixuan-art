// Loading and enter screen. Each bead stands for one real file that has loaded.
{
const root = document.documentElement, $ = id => document.getElementById(id);
if (root.classList.contains('gate')) {
  const LOAD = [['chim-1', 46, 68], ['hoa-4', 34, 60], ['phu-nu-2', 57, 12], ['hoa-8', 47, 36], ['chim-2', 71, 78], ['hoa-1', 54, 33], ['chim-3', 47, 71], ['phu-nu-1', 40, 30], ['hoa-6', 58, 76], ['phu-nu-3', 10, 82], ['ngua-1', 62, 63], ['chim-3', 45, 55], ['hoa-3', 45, 25]];
  const box = $('string'), n = LOAD.length, t0 = performance.now();
  const place = () => {
    const W = innerWidth, H = innerHeight, sag = Math.min(H * .2, W * .3), top = H * (W < 600 ? .07 : .06);
    const at = u => [u * W, top + sag * 4 * u * (1 - u)];
    box.querySelector('path').setAttribute('d', 'M' + Array.from({ length: 41 }, (_, i) => at(i / 40).map(v => v.toFixed(1)).join(',')).join('L'));
    box.querySelectorAll('i').forEach((el, i) => {
      const u = (i + 1) / (n + 1), [x, y] = at(u), [id, cx, cy] = LOAD[i];
      const d = (W < 600 ? .55 : Math.max(.85, W / 1500)) * (46 + 72 * Math.pow(Math.sin(Math.PI * u), 2) * (i % 2 ? .72 : 1));
      const k = 1000 / Math.max(...WORKS[id].px) * .9, w = WORKS[id].px[0] * k, h = WORKS[id].px[1] * k;
      el.style.cssText = `left:${x}px;top:${y}px;width:${d}px;height:${d}px;background-image:url(assets/works/${id}-m.webp);background-size:${w}px ${h}px;background-position:${d / 2 - w * cx / 100}px ${d / 2 - h * cy / 100}px;--fx:${((i * 37) % 90) - 45}px;transition-delay:0s,${(i * 7 % 13) * 22}ms`;
    });
  };
  box.innerHTML = '<svg aria-hidden="true"><path/></svg>' + '<i></i>'.repeat(n);
  place(); addEventListener('resize', place);

  let done = 0, open = false;
  const beads = box.querySelectorAll('i');
  const ready = () => {
    if (open) return;
    open = true;
    beads.forEach(b => b.classList.add('on'));
    $('enterBtn').disabled = false;
    $('enterBtn').focus({ focusVisible: false });
  };
  const tick = i => {
    // beads go on in order, a moment apart, however fast the files arrive
    const wait = Math.max(0, 160 * (i + 1) - (performance.now() - t0));
    setTimeout(() => {
      done++; beads[i]?.classList.add('on');
      $('enterPct').textContent = Math.round(done / (n + 1) * 100);
      if (done === n + 1) setTimeout(ready, 350);
    }, wait);
  };
  const image = src => new Promise(r => { const m = new Image(); m.onload = m.onerror = r; m.src = src; });
  LOAD.forEach(([id], i) => image(`assets/works/${id}-m.webp`).then(() => tick(i)));
  Promise.all([image('assets/hai-xuan-portrait.webp'), document.fonts.ready]).then(() => tick(n));
  setTimeout(ready, 12000); // never keep anyone waiting on a slow file

  // keep keyboard and screen reader inside while it is up
  const rest = () => [...document.body.children].filter(e => e !== $('enter') && e.tagName !== 'SCRIPT');
  addEventListener('DOMContentLoaded', () => { if (root.classList.contains('gate')) rest().forEach(e => e.inert = true); });
  const go = music => {
    try { sessionStorage.setItem('hx-in', '1'); } catch {}
    root.classList.add('leaving-gate');
    rest().forEach(e => e.inert = false);
    scrollTo(0, 0);
    dispatchEvent(new CustomEvent('hx-enter', { detail: { music } }));
    setTimeout(() => { root.classList.remove('gate', 'leaving-gate'); $('enter').remove(); }, root.classList.contains('calm') ? 0 : 1600);
  };
  $('enterBtn').addEventListener('click', () => go(true));
  $('enterQuiet').addEventListener('click', () => go(false));
} else $('enter').remove();
}
