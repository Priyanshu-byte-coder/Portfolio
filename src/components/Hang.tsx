import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { reducedMotion, scrollVelocity } from '../lib/motion';

/**
 * Sizes its text so one line exactly fills the container, the name can never
 * be cropped, at any viewport width.
 */
export function FitText({ children, max = 420, className = '', onSize }: { children: string; max?: number; className?: string; onSize?: (px: number) => void }) {
  const outer = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<number | null>(null);

  useLayoutEffect(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return;
    const fit = () => {
      i.style.fontSize = '100px';
      const w = i.getBoundingClientRect().width;
      const avail = o.clientWidth;
      if (w > 0 && avail > 0) {
        const px = Math.min(max, (100 * avail) / w) * 0.995;
        i.style.fontSize = `${px}px`;
        setSize(px);
        onSize?.(px);
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [children, max, onSize]);

  return (
    <span ref={outer} className={`fit ${className}`}>
      <span ref={inner} className="fit-inner" style={size ? { fontSize: `${size}px` } : undefined}>{children}</span>
    </span>
  );
}

/**
 * Damped pendulum for something hanging from a peg: brushed by the pointer,
 * nudged by scrolling, and breathing slightly when left alone.
 * Writes `--swing` (deg) on the element; CSS does `rotate(var(--swing))`.
 */
export function usePendulum<T extends HTMLElement>(opts: { max?: number; push?: number; rest?: number } = {}) {
  const ref = useRef<T>(null);
  const { max = 8, push = 1, rest = 0 } = opts;

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) { el?.style.setProperty('--swing', `${rest}deg`); return; }
    let ang = rest, vel = 0, raf = 0, visible = false;
    const phase = Math.random() * 6.28;
    const ptr = { x: -1e4, y: -1e4, vx: 0, t: 0 };
    const pm = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(8, now - ptr.t);
      ptr.vx = ((e.clientX - ptr.x) / dt) * 16;
      ptr.x = e.clientX; ptr.y = e.clientY; ptr.t = now;
    };
    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      const r = el.getBoundingClientRect();
      if (ptr.x > r.left - 12 && ptr.x < r.right + 12 && ptr.y > r.top && ptr.y < r.bottom + 12) {
        const lever = Math.max(0.2, (ptr.y - r.top) / r.height);
        vel -= Math.max(-6, Math.min(6, ptr.vx)) * 0.045 * lever * push;
      }
      ptr.vx *= 0.6;
      vel += Math.max(-0.35, Math.min(0.35, scrollVelocity() * 0.006)) * push;
      const breathe = rest + Math.sin(now / 1700 + phase) * 0.6;
      vel += (breathe - ang) * 0.014;
      vel *= 0.94;
      ang = Math.max(rest - max, Math.min(rest + max, ang + vel));
      el.style.setProperty('--swing', `${ang.toFixed(2)}deg`);
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    window.addEventListener('pointermove', pm, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('pointermove', pm); };
  }, [max, push, rest]);

  return ref;
}

export function Peg({ className = '' }: { className?: string }) {
  return <span className={`peg ${className}`} aria-hidden="true"><i /></span>;
}
