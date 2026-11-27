import { useEffect, useRef } from 'react';
import type { MotifKind } from '../projects-data';

/** Deterministic PRNG so every project always gets the same print. */
function rng(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

type Ctx = CanvasRenderingContext2D;

const DRAW: Record<MotifKind, (c: Ctx, w: number, h: number, col: string, r: () => number) => void> = {
  terminal(c, w, h, col, r) {
    const lh = h / 14;
    for (let i = 1; i < 13; i++) {
      const len = (0.15 + r() * 0.7) * w;
      c.fillStyle = hexA(col, i === 10 ? 0.95 : 0.25 + r() * 0.45);
      c.fillRect(w * 0.08, i * lh, len, lh * 0.38);
    }
    c.fillStyle = col;
    c.fillRect(w * 0.08, 12.2 * lh, lh * 0.5, lh * 0.7);
  },
  scanline(c, w, h, col, r) {
    const s = Math.max(6, w / 34);
    const band = 0.35 + r() * 0.3;
    for (let y = s / 2; y < h; y += s)
      for (let x = s / 2; x < w; x += s) {
        const d = Math.abs(y / h - band);
        const v = Math.max(0, 1 - d * 3.2) * (0.6 + 0.4 * Math.sin(x * 0.05 + y * 0.03));
        c.fillStyle = hexA(col, 0.15 + v * 0.85);
        c.beginPath(); c.arc(x, y, (s / 2) * (0.2 + v * 0.75), 0, 7); c.fill();
      }
  },
  gauge(c, w, h, col, r) {
    const cx = w * 0.5, cy = h * 0.72;
    for (let i = 0; i < 18; i++) {
      const rad = (h * 0.08) + i * (h * 0.035);
      c.strokeStyle = hexA(col, 0.18 + (i % 3 === 0 ? 0.6 : 0.2));
      c.lineWidth = i % 3 === 0 ? 2.2 : 1;
      c.beginPath(); c.arc(cx, cy, rad, Math.PI, Math.PI + Math.PI * (0.3 + r() * 0.7)); c.stroke();
    }
    c.strokeStyle = col; c.lineWidth = 3;
    const a = Math.PI * (1.15 + r() * 0.7);
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * h * 0.62, cy + Math.sin(a) * h * 0.62); c.stroke();
  },
  waveform(c, w, h, col, r) {
    for (let k = 0; k < 22; k++) {
      const y0 = h * (0.1 + k * 0.038);
      const f = 0.01 + r() * 0.03, amp = h * (0.01 + r() * 0.05);
      c.strokeStyle = hexA(col, 0.2 + (k / 22) * 0.7);
      c.lineWidth = 1.2;
      c.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const env = Math.sin((x / w) * Math.PI);
        c.lineTo(x, y0 + Math.sin(x * f + k) * amp * env * (1 + Math.sin(x * 0.07) * 0.6));
      }
      c.stroke();
    }
  },
  shield(c, w, h, col) {
    const cx = w / 2, cy = h / 2;
    for (let i = 0; i < 16; i++) {
      const s = 1 - i * 0.055;
      c.strokeStyle = hexA(col, 0.12 + i * 0.05);
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(cx, cy - h * 0.42 * s);
      c.quadraticCurveTo(cx + w * 0.42 * s, cy - h * 0.36 * s, cx + w * 0.36 * s, cy + h * 0.02 * s);
      c.quadraticCurveTo(cx + w * 0.22 * s, cy + h * 0.3 * s, cx, cy + h * 0.42 * s);
      c.quadraticCurveTo(cx - w * 0.22 * s, cy + h * 0.3 * s, cx - w * 0.36 * s, cy + h * 0.02 * s);
      c.quadraticCurveTo(cx - w * 0.42 * s, cy - h * 0.36 * s, cx, cy - h * 0.42 * s);
      c.stroke();
    }
  },
  heatmap(c, w, h, col, r) {
    const cols = 18, rows = 9;
    const s = Math.min(w / (cols + 2), h / (rows + 2));
    const ox = (w - cols * s) / 2, oy = (h - rows * s) / 2;
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const v = Math.pow(r(), 1.6) * (0.4 + (x / cols) * 0.8);
        c.fillStyle = hexA(col, 0.07 + Math.min(1, v) * 0.9);
        c.fillRect(ox + x * s + 1.5, oy + y * s + 1.5, s - 3, s - 3);
      }
  },
  chips(c, w, h, col, r) {
    for (let i = 0; i < 26; i++) {
      const cw = w * (0.08 + r() * 0.22), ch = h * (0.05 + r() * 0.08);
      const x = r() * (w - cw), y = r() * (h - ch);
      c.fillStyle = hexA(col, 0.08 + r() * 0.5);
      c.strokeStyle = hexA(col, 0.6);
      c.beginPath(); c.roundRect(x, y, cw, ch, ch / 2); c.fill(); c.stroke();
    }
  },
  spectral(c, w, h, col, r) {
    for (let x = 0; x < w; x += 2) {
      const v = Math.pow(Math.abs(Math.sin(x * 0.021 + r() * 0.2) * Math.cos(x * 0.0057)), 1.4);
      c.fillStyle = hexA(col, 0.08 + v * 0.85);
      c.fillRect(x, h * (0.5 - v * 0.42), 1.4, h * v * 0.84);
    }
  },
  orbit(c, w, h, col, r) {
    const cx = w / 2, cy = h / 2;
    for (let i = 0; i < 9; i++) {
      c.save(); c.translate(cx, cy); c.rotate(r() * Math.PI);
      c.strokeStyle = hexA(col, 0.2 + r() * 0.6); c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(0, 0, w * (0.12 + i * 0.04), h * (0.05 + i * 0.022), 0, 0, 7); c.stroke();
      c.fillStyle = col;
      const a = r() * 7;
      c.beginPath(); c.arc(Math.cos(a) * w * (0.12 + i * 0.04), Math.sin(a) * h * (0.05 + i * 0.022), 2.6, 0, 7); c.fill();
      c.restore();
    }
    c.fillStyle = col; c.beginPath(); c.arc(cx, cy, h * 0.05, 0, 7); c.fill();
  },
  ticker(c, w, h, col, r) {
    let y = h * 0.5;
    const n = 26, bw = w / (n + 2);
    for (let i = 0; i < n; i++) {
      const o = y, cl = Math.min(h * 0.85, Math.max(h * 0.15, y + (r() - 0.5) * h * 0.16));
      const hi = Math.min(o, cl) - r() * h * 0.06, lo = Math.max(o, cl) + r() * h * 0.06;
      const x = bw * (i + 1.5);
      c.strokeStyle = hexA(col, 0.7); c.lineWidth = 1;
      c.beginPath(); c.moveTo(x, hi); c.lineTo(x, lo); c.stroke();
      c.fillStyle = hexA(col, cl < o ? 0.95 : 0.3);
      c.fillRect(x - bw * 0.3, Math.min(o, cl), bw * 0.6, Math.max(2, Math.abs(cl - o)));
      y = cl;
    }
  },
};

export function PrintArt({ seed, motif, className }: { seed: string; motif: MotifKind; accent?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = cv.clientWidth, h = cv.clientHeight;
      if (!w || !h) return;
      cv.width = w * dpr; cv.height = h * dpr;
      const c = cv.getContext('2d')!;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = c.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
      // a cyanotype photogram: paper-white marks exposed onto Prussian blue
      g.addColorStop(0, '#2a5ba6');
      g.addColorStop(1, '#0f2c59');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      DRAW[motif](c, w, h, '#efe9dd', rng(seed));
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(cv);
    return () => ro.disconnect();
  }, [seed, motif]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
