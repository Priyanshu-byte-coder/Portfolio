import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { InkTray } from '../gl/ink';
import { Peg, usePendulum } from '../components/Hang';
import { getDark, onDark, reducedMotion, scrollTo, scrollVelocity } from '../lib/motion';
import { useIntroRunning, useSwarmPage, type Group } from '../lib/swarm';
import './Hero.css';

/** How the home page is built: the first screen at once, every section as it scrolls in. */
const HOME_BUILD: Group[] = [
  { sel: '[data-swarm-block]', intro: true, agents: 6 },
  { sel: '#about .sec-head > *' }, { sel: '#about .flip' }, { sel: '#about .sleep .hand, #about .edu', agents: 2 },
  { sel: '#work .roll-head > *', agents: 2 },
  { sel: '#line .sec-head > *' }, { sel: '#line .print', chunk: 4, agents: 4 },
  { sel: '#source .sec-head > *' }, { sel: '#source .table', agents: 1 },
  { sel: '#log .sec-head > *' }, { sel: '#log .log-row', chunk: 3 },
  { sel: '#proof .sec-head > *' }, { sel: '#proof .stamp-card', chunk: 4, agents: 4 },
  { sel: '#proof .paper', agents: 2 }, { sel: '#proof .bottle', agents: 3 }, { sel: '#proof .cert', agents: 2 },
  { sel: '#contact .sec-num, #contact .lights-title, #contact .lights-sub' }, { sel: '#contact .lights-mail' , agents: 1 }, { sel: '#contact .lights-link', chunk: 4, agents: 4 },
];

const NAME = 'PRIYANSHU'.split('');
const WIRE_Y = 104; // px from the top of the hero: the wire's y at its ends
// wire y(t) = WIRE_Y + 4·sag·t·(1−t), t = x / heroWidth; sag scales with the screen
const sagFor = (w: number) => Math.round(Math.max(10, Math.min(48, w * 0.032)));

const TICKER = [
  'Merged by Linus Torvalds',
  'Winner · UNIHACK 2026',
  'Winner · HackAMined 2026',
  '22,700+ PyPI downloads',
  '321★ devtrack · 1,194 PRs merged',
  'PyTorch core ×4 · CNCF ×5',
  'IEEE Sensors Letters 2026',
  'National rank 4 · Mitsubishi Electric Cup',
  'International finalist · FARAWAY',
];

/**
 * The first name, one letter per card, pegged to the wire. Cards are coupled
 * pendulums: brush one and the swing travels down the line to its neighbours.
 */
function Bunting({ tile }: { tile: number }) {
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el || reducedMotion()) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.nb-card'));
    const n = cards.length;
    const ang = new Float32Array(n), vel = new Float32Array(n);
    // a little wave once they are all pegged up
    const hello = window.setTimeout(() => { vel[0] = -5; }, 900 + n * 70);
    const ptr = { x: -1e4, y: -1e4, vx: 0, t: 0 };
    const pm = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(8, now - ptr.t);
      ptr.vx = ((e.clientX - ptr.x) / dt) * 16;
      ptr.x = e.clientX; ptr.y = e.clientY; ptr.t = now;
    };
    window.addEventListener('pointermove', pm, { passive: true });
    let raf = 0, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); });
    io.observe(el);

    function loop(now: number) {
      raf = 0;
      if (!visible) return;
      const sv = Math.max(-0.5, Math.min(0.5, scrollVelocity() * 0.01));
      for (let i = 0; i < n; i++) {
        const r = cards[i].getBoundingClientRect();
        if (ptr.x > r.left && ptr.x < r.right && ptr.y > r.top - 10 && ptr.y < r.bottom + 10) {
          const lever = Math.max(0.25, (ptr.y - r.top) / r.height);
          vel[i] -= Math.max(-8, Math.min(8, ptr.vx)) * 0.09 * lever;
        }
        const left = i > 0 ? ang[i - 1] : ang[i];
        const right = i < n - 1 ? ang[i + 1] : ang[i];
        vel[i] += (left + right - 2 * ang[i]) * 0.045;      // coupling: the ripple
        vel[i] += -ang[i] * 0.022 + sv;                       // spring back + scroll draught
        vel[i] += Math.sin(now / 1500 + i * 0.7) * 0.004;     // the room is never perfectly still
        vel[i] *= 0.935;
      }
      for (let i = 0; i < n; i++) {
        ang[i] = Math.max(-24, Math.min(24, ang[i] + vel[i]));
        cards[i].style.setProperty('--swing', `${ang[i].toFixed(2)}deg`);
      }
      ptr.vx *= 0.6;
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); clearTimeout(hello); io.disconnect(); window.removeEventListener('pointermove', pm); };
  }, []);

  return (
    <div ref={row} className="nb" style={{ ['--tile' as string]: `${tile}px` }} aria-hidden="true">
      {NAME.map((ch, i) => (
        <span key={i} className="nb-card" style={{ ['--i' as string]: i }} data-sag>
          <span className="nb-drop" data-swarm-block>
            <Peg className="peg-sm" />
            <span className="nb-paper">{ch}</span>
          </span>
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const print = usePendulum<HTMLElement>({ max: 7, rest: 2 });
  const [tile, setTile] = useState(0);
  const [sag, setSag] = useState(() => sagFor(window.innerWidth));
  const [inView, setIn] = useState(false);

  useEffect(() => { const t = window.setTimeout(() => setIn(true), 60); return () => clearTimeout(t); }, []);

  // Built live by a swarm of named cursors (swarm-build, MIT), once per session.
  useSwarmPage('home', HOME_BUILD, tile > 0);
  const building = useIntroRunning();
  // sticky: once the swarm has built the hero, its own entrance animations must not replay
  const [swarmed, setSwarmed] = useState(false);
  useEffect(() => { if (building) setSwarmed(true); }, [building]);

  // size the letter cards to the copy column (and never taller than ~22% of the screen),
  // then drop every hanging thing onto the wire's curve
  useLayoutEffect(() => {
    const c = copy.current, sec = section.current;
    if (!c || !sec) return;
    const fit = () => {
      const W = c.clientWidth;
      const byWidth = W / (NAME.length + (NAME.length - 1) * 0.11);
      const byHeight = (window.innerHeight * 0.22) / 1.5;
      setTile(Math.floor(Math.min(byWidth, byHeight, 118)));
      const sg = sagFor(sec.clientWidth);
      setSag(sg);
      requestAnimationFrame(() => {
        const hr = sec.getBoundingClientRect();
        sec.querySelectorAll<HTMLElement>('[data-sag]').forEach((el) => {
          const r = el.getBoundingClientRect();
          const t = Math.max(0, Math.min(1, (r.left + r.width / 2 - hr.left) / hr.width));
          el.style.marginTop = `${(4 * sg * t * (1 - t)).toFixed(1)}px`;
        });
      });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(sec);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const cv = canvas.current, sec = section.current;
    if (!cv || !sec) return;
    let ink: InkTray;
    try { ink = new InkTray(cv); } catch { cv.style.display = 'none'; return; }
    ink.setDark(getDark());
    const off = onDark((d) => ink.setDark(d));
    const pm = (e: PointerEvent) => ink.move(e.clientX, e.clientY);
    const tm = (e: TouchEvent) => { const t = e.touches[0]; if (t) ink.move(t.clientX, t.clientY); };
    window.addEventListener('pointermove', pm, { passive: true });
    window.addEventListener('touchmove', tm, { passive: true });
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? ink.start() : ink.stop()));
    io.observe(sec);
    const vis = () => (document.hidden ? ink.stop() : ink.start());
    document.addEventListener('visibilitychange', vis);
    let rt = 0;
    const rs = () => { clearTimeout(rt); rt = window.setTimeout(() => ink.resize(), 150); };
    window.addEventListener('resize', rs);
    return () => {
      off(); io.disconnect();
      window.removeEventListener('pointermove', pm);
      window.removeEventListener('touchmove', tm);
      window.removeEventListener('resize', rs);
      document.removeEventListener('visibilitychange', vis);
      ink.destroy();
    };
  }, []);

  return (
    <section ref={section} id="top" className={`hero ${inView ? 'in' : ''} ${swarmed ? 'swarming' : ''}`} style={{ ['--wire-y' as string]: `${WIRE_Y}px` }}>
      <canvas ref={canvas} className="hero-ink" aria-hidden="true" />
      <svg className="hero-wire" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1000 100">
        <path d={`M0 0 Q 500 ${sag * 2} 1000 0`} />
      </svg>

      <div className="hero-grid">
        <div ref={copy} className="hero-copy">
          <h1 className="hero-name">
            <span className="sr-only">Priyanshu Doshi</span>
            {tile > 0 && <Bunting tile={tile} />}
            <span className="hero-last" data-swarm-block aria-hidden="true" style={{ fontSize: tile ? tile * 2.3 : undefined }}>Doshi</span>
          </h1>
          <p className="hero-lede">
            <span className="mono" data-swarm-block>AI / ML engineer</span>
            <span data-swarm-block>I build AI that leaves the notebook and ships.</span>
          </p>
          <div className="hero-actions">
            <button className="hero-btn" data-swarm-block onClick={() => scrollTo('#work')} data-cursor="WORK" data-magnetic>See the work <span>↓</span></button>
            <span className="hero-now" data-swarm-block>Now: SDE Intern at <b>Valura.ai</b></span>
          </div>
        </div>

        <figure ref={print} className="hero-print" data-swarm-block data-sag data-cursor="HELLO">
          <Peg />
          <div className="hp-paper">
            <img src="/portrait.jpg" alt="Priyanshu Doshi" className="hp-img" width={720} height={900} />
            <figcaption className="hp-cap">
              <span className="hand">me, Ahmedabad, ’26</span>
            </figcaption>
          </div>
        </figure>
      </div>

      <div className="hero-ticker mono" aria-label="Highlights">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}<b>✦</b></span>)}
        </div>
      </div>
    </section>
  );
}
