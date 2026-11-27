import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { scrollTo, setDark } from '../lib/motion';
import { useDark } from '../lib/hooks';
import './Chrome.css';

/* ── Cursor: a camera viewfinder. Four corner brackets float with the pointer
      and snap around whatever you can click, like a focus lock. ── */
const LOCKABLE = '[data-cursor], a, button, [role="button"], input, textarea';

export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = root.current!;
    const corners = Array.from(el.querySelectorAll<HTMLElement>('.vf-c'));
    const dot = el.querySelector<HTMLElement>('.vf-dot')!;
    const tag = el.querySelector<HTMLElement>('.vf-tag')!;
    document.body.classList.add('has-cursor');
    let mx = -200, my = -200, raf = 0, target: HTMLElement | null = null, down = false;
    const box = { x: -200, y: -200, w: 26, h: 26 };
    const magnets = () => Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));

    const pick = (t: Element | null) => {
      const hit = (t as HTMLElement | null)?.closest?.(LOCKABLE) as HTMLElement | null;
      if (hit) {
        const r = hit.getBoundingClientRect();
        // huge things (whole sections) don't get locked onto
        target = r.width * r.height < window.innerWidth * window.innerHeight * 0.45 ? hit : null;
      } else target = null;
      setLabel(target?.dataset.cursor ?? '');
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      pick(e.target as Element);
      el.classList.remove('hidden');
      for (const m of magnets()) {
        const r = m.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = mx - cx, dy = my - cy, d = Math.hypot(dx, dy);
        const reach = Math.max(r.width, r.height) * 0.9;
        m.style.transform = d < reach ? `translate(${(dx * 0.22).toFixed(1)}px, ${(dy * 0.3).toFixed(1)}px)` : '';
      }
    };
    const rescan = () => pick(document.elementFromPoint(mx, my));
    const leave = () => el.classList.add('hidden');
    const press = () => { down = true; el.classList.add('shutter'); };
    const release = () => { down = false; window.setTimeout(() => el.classList.remove('shutter'), 120); };

    const loop = () => {
      let tx: number, ty: number, tw: number, th: number;
      if (target && target.isConnected) {
        const r = target.getBoundingClientRect();
        const pad = 7;
        tx = r.left - pad; ty = r.top - pad; tw = r.width + pad * 2; th = r.height + pad * 2;
      } else {
        const s = down ? 18 : 26;
        tx = mx - s / 2; ty = my - s / 2; tw = s; th = s;
      }
      const k = target ? 0.22 : 0.35;
      box.x += (tx - box.x) * k; box.y += (ty - box.y) * k;
      box.w += (tw - box.w) * k; box.h += (th - box.h) * k;
      const pts = [[box.x, box.y], [box.x + box.w, box.y], [box.x, box.y + box.h], [box.x + box.w, box.y + box.h]];
      corners.forEach((c, i) => { c.style.transform = `translate(${pts[i][0]}px, ${pts[i][1]}px)`; });
      dot.style.transform = `translate(${mx}px, ${my}px)`;
      tag.style.transform = `translate(${box.x + box.w / 2}px, ${box.y + box.h + 8}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    window.addEventListener('scroll', rescan, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('scroll', rescan);
      document.documentElement.removeEventListener('pointerleave', leave);
      document.body.classList.remove('has-cursor');
    };
  }, []);

  return (
    <div ref={root} className={`vf hidden ${label ? 'locked' : ''}`} aria-hidden="true">
      <span className="vf-c tl" /><span className="vf-c tr" /><span className="vf-c bl" /><span className="vf-c br" />
      <span className="vf-dot" />
      <span className="vf-tag mono">{label}</span>
    </div>
  );
}

/* ── Nav ── */
const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'source', label: 'Open source' },
  { id: 'log', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dark = useDark();
  const loc = useLocation();
  const home = loc.pathname === '/';

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setHidden(y > 300 && y > last + 2);
      if (y < last - 2) setHidden(false);
      setScrolled(y > 40);
      last = y;
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  const go = (id: string) => {
    setOpen(false);
    if (home) scrollTo(`#${id}`);
    else window.location.href = `/#${id}`;
  };

  return (
    <>
      <header className={`nav ${hidden && !open ? 'nav-hidden' : ''} ${scrolled ? 'nav-solid' : ''}`}>
        <Link to="/" className="nav-mark" data-swarm-block data-cursor="HOME" aria-label="Priyanshu Doshi · home">
          <span>Priyanshu</span><em>Doshi</em>
        </Link>
        <nav className="nav-links" data-swarm-block aria-label="Sections">
          {LINKS.map((l) => (
            <button key={l.id} className="nav-link" onClick={() => go(l.id)}>{l.label}</button>
          ))}
          <Link to="/projects" className="nav-link">All projects</Link>
          <Link to="/chat" className="nav-link">Ask JARVIS <sup>↗</sup></Link>
        </nav>
        <button className="nav-room mono" data-swarm-block onClick={() => setDark(!dark)} aria-pressed={dark} data-cursor={dark ? 'DAY' : 'DARK'}>
          <span className={`room-dot ${dark ? 'on' : ''}`} />
          <span className="room-label">{dark ? 'Darkroom' : 'Daylight'}</span>
        </button>
        <a href="/resume.pdf" download="Priyanshu_Doshi_Resume.pdf" className="nav-resume mono" data-swarm-block data-magnetic data-cursor="CV">Resume ↓</a>
        <button className={`nav-burger ${open ? 'x' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span /><span />
        </button>
      </header>

      <div className={`menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="menu-inner">
          {LINKS.map((l, i) => (
            <button key={l.id} className="menu-link" style={{ transitionDelay: `${0.1 + i * 0.05}s` }} onClick={() => go(l.id)}>
              <span className="mono">0{i + 1}</span>{l.label}
            </button>
          ))}
          <Link to="/projects" className="menu-link" style={{ transitionDelay: '0.3s' }} onClick={() => setOpen(false)}>
            <span className="mono">05</span>All projects
          </Link>
          <Link to="/chat" className="menu-link" style={{ transitionDelay: '0.35s' }} onClick={() => setOpen(false)}>
            <span className="mono">06</span>Ask JARVIS
          </Link>
          <div className="menu-foot mono">
            <a href="/resume.pdf" download="Priyanshu_Doshi_Resume.pdf">Resume ↓</a>
            <a href="mailto:doshipriyanshu3@gmail.com">Email</a>
            <a href="https://github.com/Priyanshu-byte-coder" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </>
  );
}
