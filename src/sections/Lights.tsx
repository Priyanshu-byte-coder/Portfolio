import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PERSONAL } from '../data';
import { getDark, setDark } from '../lib/motion';
import { useDark } from '../lib/hooks';
import './Lights.css';

const SEG = 15, N = 13;

/** A light-switch pull cord: verlet rope, drag the bead down and let go. */
function Cord() {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPolylineElement>(null);
  const bead = useRef<HTMLButtonElement>(null);
  const dark = useDark();

  useEffect(() => {
    const el = box.current, b = bead.current;
    if (!el || !b) return;
    const ax = () => el.clientWidth / 2;
    const pts = Array.from({ length: N }, (_, i) => ({ x: ax(), y: i * SEG, px: ax(), py: i * SEG }));
    let drag: { id: number; ox: number; oy: number } | null = null;
    let pulled = 0, raf = 0, visible = false, t = 0;

    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const down = (e: PointerEvent) => {
      e.preventDefault();
      const p = local(e);
      const end = pts[N - 1];
      drag = { id: e.pointerId, ox: end.x - p.x, oy: end.y - p.y };
      b.setPointerCapture(e.pointerId);
      pulled = 0;
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const p = local(e);
      const end = pts[N - 1];
      end.x = p.x + drag.ox;
      end.y = Math.min((N - 1) * SEG + 120, Math.max(40, p.y + drag.oy));
      pulled = Math.max(pulled, end.y - (N - 1) * SEG);
    };
    const up = () => {
      if (!drag) return;
      drag = null;
      // a real tug, or just a tap on the bead
      if (pulled > 46 || pulled < 4) {
        setDark(!getDark());
        pts[N - 1].py -= 26; // the cord snaps back up
      }
    };
    b.addEventListener('pointerdown', down);
    b.addEventListener('pointermove', move);
    b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);

    function loop() {
      raf = 0;
      if (!visible) return;
      t += 0.016;
      const a = ax();
      for (let i = 1; i < N; i++) {
        const p = pts[i];
        if (drag && i === N - 1) continue;
        const vx = (p.x - p.px) * 0.985, vy = (p.y - p.py) * 0.985;
        p.px = p.x; p.py = p.y;
        p.x += vx + Math.sin(t * 0.9 + i * 0.3) * 0.012; // a draught in the darkroom
        p.y += vy + 0.45;
      }
      for (let k = 0; k < 14; k++) {
        pts[0].x = a; pts[0].y = 0;
        for (let i = 0; i < N - 1; i++) {
          const p1 = pts[i], p2 = pts[i + 1];
          const dx = p2.x - p1.x, dy = p2.y - p1.y;
          const d = Math.hypot(dx, dy) || 1;
          const diff = (d - SEG) / d;
          const fixed1 = i === 0, fixed2 = drag && i + 1 === N - 1;
          const w1 = fixed1 ? 0 : fixed2 ? 1 : 0.5;
          const w2 = fixed2 ? 0 : fixed1 ? 1 : 0.5;
          // only pull together (rope), never push apart (so it can go slack)
          if (d > SEG) {
            p1.x += dx * diff * w1; p1.y += dy * diff * w1;
            p2.x -= dx * diff * w2; p2.y -= dy * diff * w2;
          }
        }
      }
      // let the anchor follow a stretched cord when dragged far
      if (path.current) path.current.setAttribute('points', pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
      const e = pts[N - 1], f = pts[N - 2];
      const ang = Math.atan2(e.y - f.y, e.x - f.x) * 180 / Math.PI - 90;
      (b as HTMLButtonElement).style.transform = `translate(${e.x}px, ${e.y}px) rotate(${ang}deg)`;
      raf = requestAnimationFrame(loop);
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setDark(!getDark()); pts[N - 1].py -= 30; }
    };
    b.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      b.removeEventListener('pointerdown', down);
      b.removeEventListener('pointermove', move);
      b.removeEventListener('pointerup', up);
      b.removeEventListener('pointercancel', up);
      b.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={box} className="cord" aria-hidden="false">
      <svg className="cord-svg"><polyline ref={path} /></svg>
      <button ref={bead} className="cord-bead" aria-label={dark ? 'Pull the cord: back to daylight' : 'Pull the cord: switch to the darkroom'} data-cursor="PULL">
        <span />
      </button>
      <span className="cord-hint hand">{dark ? 'pull for daylight' : 'pull for the darkroom'}</span>
    </div>
  );
}

export function Lights() {
  const [copied, setCopied] = useState(false);
  const [burst, setBurst] = useState(0);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true); setBurst((b) => b + 1);
      setTimeout(() => setCopied(false), 1800);
    } catch { window.location.href = `mailto:${PERSONAL.email}`; }
  };

  const links = [
    { k: 'GitHub', v: '@Priyanshu-byte-coder', href: PERSONAL.github },
    { k: 'LinkedIn', v: 'priyanshu-doshi', href: PERSONAL.linkedin },
    { k: 'X', v: '@Priyanshu_26_11', href: PERSONAL.twitter },
    { k: 'LeetCode', v: '200+ solved', href: PERSONAL.leetcode },
    { k: 'Instagram', v: '@priyyannshoo', href: PERSONAL.instagram },
  ];

  return (
    <section id="contact" className="sec lights">
      <Cord />
      <div className="sec-head">
        <span className="sec-num mono">07 / Contact</span>
      </div>

      <h2 className="lights-title">Let’s make<br /><em>something.</em></h2>
      <p className="lights-sub">
        Internships, research, open-source, or a hard problem you would like measured rather than guessed at, write to me. I usually reply within a day.
      </p>

      <button className="lights-mail" data-magnetic onClick={copy} data-cursor={copied ? 'COPIED' : 'COPY'}>
        <span className="lights-mail-addr">{PERSONAL.email}</span>
        {burst > 0 && (
          <span key={burst} className="burst" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ ['--a' as string]: `${(i / 14) * 360 + (burst * 23) % 30}deg`, ['--d' as string]: `${90 + ((i * 37) % 70)}px`, ['--r' as string]: `${((i * 53) % 90) - 45}deg` }} />
            ))}
          </span>
        )}
        <span className="mono">{copied ? 'Copied to clipboard ✓' : 'Click to copy · or'} <a href={`mailto:${PERSONAL.email}`} onClick={(e) => e.stopPropagation()}>open mail ↗</a></span>
      </button>

      <div className="lights-grid">
        {links.map((l) => (
          <a key={l.k} href={l.href} target="_blank" rel="noreferrer" className="lights-link">
            <span className="mono">{l.k}</span>
            <span>{l.v}</span>
            <span className="arr">↗</span>
          </a>
        ))}
        <a href="/resume.pdf" download="Priyanshu_Doshi_Resume.pdf" className="lights-link solid">
          <span className="mono">Resume</span><span>Download PDF</span><span className="arr">↓</span>
        </a>
        <Link to="/chat" className="lights-link">
          <span className="mono">JARVIS</span><span>Ask my portfolio AI</span><span className="arr">→</span>
        </Link>
        <a href={`tel:${PERSONAL.phone.replace(/\s/g, '')}`} className="lights-link">
          <span className="mono">Phone</span><span>{PERSONAL.phone}</span><span className="arr">↗</span>
        </a>
      </div>

      <footer className="foot mono">
        <span>Priyanshu Doshi · {PERSONAL.location}</span>
        <span>Developed, stopped, fixed &amp; washed {new Date().getFullYear()}</span>
      </footer>
    </section>
  );
}
