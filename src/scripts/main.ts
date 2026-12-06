/**
 * Single entry for all site interaction. Every feature is opt-in via data attributes,
 * so pages only pay for what they render.
 */
import { initHeroGrid } from './heroGrid';
import { armButton } from './pixelButton';
import { initPixelField } from './pixelField';
import { initFootHeat } from './footHeat';
import { reducedMotion } from './pixels';

const root = document.documentElement;
const still = reducedMotion();

/* ── reveal on scroll: [data-rise], [data-draw] (SVG line drawing), [data-count] ── */
document.querySelectorAll<SVGElement>('[data-draw]').forEach((svg) => {
  svg.querySelectorAll<SVGGeometryElement>(':is(path, line, circle, rect, polyline, ellipse)[stroke]:not([class]):not([stroke-dasharray])').forEach((el, i) => {
    let len = 400;
    try { len = Math.ceil(el.getTotalLength()) + 2; } catch {}
    el.style.setProperty('--len', String(len));
    if (!el.style.getPropertyValue('--sd')) el.style.setProperty('--sd', `${Math.min(i * 60, 900)}ms`);
  });
});

const counters = (el: HTMLElement) => {
  const end = Number(el.dataset.count);
  if (!Number.isFinite(end) || still) return;
  const t0 = performance.now() + 200;
  const tick = (t: number) => {
    const p = Math.min(1, Math.max(0, (t - t0) / 1800));
    el.textContent = String(Math.round(end * (1 - (1 - p) ** 4)));
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
};

const targets = document.querySelectorAll<HTMLElement>('[data-rise], [data-draw], [data-count]');
if (still) targets.forEach((el) => el.classList.add('is-in'));
else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('is-in');
      if (el.dataset.count) counters(el);
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  targets.forEach((el) => io.observe(el));
  root.classList.add('rise-armed');
}

/* ── canvases ── */
const hero = document.querySelector<HTMLCanvasElement>('[data-hero-grid]');
const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
if (hero && stage) initHeroGrid(hero, stage);
document.querySelectorAll<HTMLCanvasElement>('canvas[data-pixels]').forEach(initPixelField);
document.querySelectorAll<HTMLElement>('[data-btn]').forEach(armButton);
const footHost = document.querySelector<HTMLElement>('[data-foot-host]');
const footCanvas = document.querySelector<HTMLCanvasElement>('[data-foot-canvas]');
if (footHost && footCanvas) initFootHeat(footHost, footCanvas);

/* ── theme toggle: dark default, choice persisted, circular reveal where supported ── */
const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const themeMeta = document.querySelector<HTMLMetaElement>('meta[data-theme-color]');
const syncTheme = () => {
  const light = root.dataset.theme === 'light';
  themeBtn?.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  themeBtn?.setAttribute('aria-pressed', String(light));
  themeMeta?.setAttribute('content', light ? '#ffffff' : '#121212');
};
syncTheme();
themeBtn?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  const apply = () => {
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    syncTheme();
    dispatchEvent(new CustomEvent('themechange', { detail: next }));
  };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
  if (still || !doc.startViewTransition) return apply();
  const b = themeBtn.getBoundingClientRect();
  const x = b.left + b.width / 2, y = b.top + b.height / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  doc.startViewTransition(apply).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 700, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
});

/* ── header: hide on scroll down, burger drawer ── */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  let lastY = scrollY, ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      header.classList.toggle('is-hidden', y > 240 && y > lastY && !header.classList.contains('is-open'));
      header.classList.toggle('is-scrolled', y > 8);
      lastY = y; ticking = false;
    });
  }, { passive: true });
  const burger = header.querySelector<HTMLButtonElement>('[data-burger]');
  burger?.addEventListener('click', () => {
    const open = header.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  header.querySelectorAll('[data-drawer] a').forEach((a) => a.addEventListener('click', () => {
    header.classList.remove('is-open'); burger?.setAttribute('aria-expanded', 'false');
  }));
}

/* ── custom cursor label on [data-cursor] (fine pointers only) ── */
if (!still && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot = document.createElement('div');
  dot.className = 'cursor';
  dot.setAttribute('aria-hidden', 'true');
  document.body.append(dot);
  let x = 0, y = 0, cx = 0, cy = 0, sc = 0, on = false, raf = 0;
  const move = () => {
    cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; sc += ((on ? 1 : 0) - sc) * 0.2;
    dot.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${sc.toFixed(3)})`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 || on || sc > 0.01 ? requestAnimationFrame(move) : 0;
  };
  addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    const t = (e.target as Element).closest<HTMLElement>('[data-cursor]');
    if (t) { if (!on) { cx = x; cy = y; } dot.textContent = t.dataset.cursor!; }
    on = !!t;
    dot.classList.toggle('is-on', on);
    if (!raf) raf = requestAnimationFrame(move);
  }, { passive: true });
}

/* ── sticky process timeline ── */
const tl = document.querySelector<HTMLElement>('[data-timeline]');
if (tl) {
  const steps = [...tl.querySelectorAll<HTMLElement>('[data-step]')];
  const bar = tl.querySelector<HTMLElement>('[data-tl-bar]');
  const num = tl.querySelector<HTMLElement>('[data-tl-num]');
  let cur = -1, pending = false;
  const update = () => {
    pending = false;
    const b = tl.getBoundingClientRect();
    const span = Math.max(1, b.height - innerHeight * 0.6);
    const p = Math.min(1, Math.max(0, (innerHeight * 0.4 - b.top) / span));
    bar?.style.setProperty('--p', p.toFixed(3));
    const idx = Math.min(steps.length - 1, Math.floor(p * steps.length));
    if (idx === cur) return;
    cur = idx;
    steps.forEach((s, i) => { s.classList.toggle('is-on', i <= idx); s.classList.toggle('is-cur', i === idx); });
    if (num) num.textContent = steps[idx].dataset.step!;
  };
  addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
}

/* ── work filter tabs ── */
const filter = document.querySelector<HTMLElement>('[data-filter]');
if (filter) {
  const cards = [...document.querySelectorAll<HTMLElement>('[data-cats]')];
  const tabs = [...filter.querySelectorAll<HTMLButtonElement>('button')];
  const apply = (cat: string) => {
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.cat === cat)));
    cards.forEach((c) => { c.hidden = cat !== 'all' && !c.dataset.cats!.split(' ').includes(cat); });
    const url = new URL(location.href);
    cat === 'all' ? url.searchParams.delete('type') : url.searchParams.set('type', cat);
    history.replaceState(null, '', url);
  };
  tabs.forEach((t) => t.addEventListener('click', () => apply(t.dataset.cat!)));
  const initial = new URL(location.href).searchParams.get('type');
  if (initial && tabs.some((t) => t.dataset.cat === initial)) apply(initial);
}

/* ── case-study reading progress ── */
const prog = document.querySelector<HTMLElement>('[data-progress]');
if (prog) {
  const art = document.querySelector<HTMLElement>('[data-article]') ?? document.body;
  let pend = false;
  const upd = () => {
    pend = false;
    const b = art.getBoundingClientRect();
    prog.style.transform = `scaleX(${Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - innerHeight))).toFixed(4)})`;
  };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();
}
