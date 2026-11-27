import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;
let velocity = 0;

/** Smooth scroll, wired into GSAP's ticker so ScrollTrigger stays in sync. */
export function startSmoothScroll() {
  if (lenis || reducedMotion()) return lenis;
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.4 });
  lenis.on('scroll', (l: Lenis) => {
    velocity = l.velocity;
    ScrollTrigger.update();
  });
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function stopSmoothScroll() {
  lenis?.destroy();
  lenis = null;
}

export function scrollTo(target: string | number | HTMLElement) {
  if (lenis) lenis.scrollTo(target, { duration: 1.6 });
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: 'smooth' });
  }
}

/** Current scroll velocity in px/frame (signed). Decays when Lenis is off. */
export function scrollVelocity() {
  return velocity;
}

// velocity decays every frame so readers never see a stale value
gsap.ticker.add(() => { velocity *= 0.9; });

// fallback velocity source for native scroll (reduced motion / no lenis)
if (typeof window !== 'undefined') {
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    if (lenis) return;
    velocity = window.scrollY - lastY;
    lastY = window.scrollY;
  }, { passive: true });
}

// ── room: daylight studio ↔ darkroom ─────────────────────────
type Listener = (dark: boolean) => void;
const listeners = new Set<Listener>();
let dark = false;

export function getDark() { return dark; }

export function setDark(on: boolean) {
  if (on === dark) return;
  dark = on;
  document.documentElement.dataset.room = on ? 'dark' : 'light';
  const wash = document.querySelector('.wash');
  if (wash) {
    wash.classList.remove('go');
    void (wash as HTMLElement).offsetWidth;
    wash.classList.add('go');
  }
  listeners.forEach((l) => l(on));
}

export function onDark(l: Listener) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}
