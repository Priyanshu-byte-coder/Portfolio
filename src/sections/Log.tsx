import { useEffect, useRef, useState } from 'react';
import { EXPERIENCES } from '../data';
import { gsap, reducedMotion } from '../lib/motion';
import { Logo } from '../components/Logo';
import './Log.css';

const MARK: Record<string, string> = {
  'Valura.ai · Office of the CTO': 'valura',
  'Velino AI': 'fav-velino',
  'Team CON-SOL-E': 'fav-mitsubishi',
  'MZHUB Faithtech': 'fav-mzhub',
  'ACM Student Chapter, Nirma': 'fav-nirma',
};

export function Log() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.log-fill', { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.log-list', start: 'top 70%', end: 'bottom 60%', scrub: true },
      });
      gsap.utils.toArray<HTMLElement>('.log-row').forEach((row) => {
        gsap.from(row, {
          opacity: 0, y: 50, duration: 1.1, ease: 'expo.out',
          scrollTrigger: { trigger: row, start: 'top 88%' },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="log" className="sec log">
      <div className="sec-head">
        <span className="sec-num mono">05 / Exposure log</span>
        <p className="sec-kicker">Where the hours went. Hover or tap a line for the notes.</p>
        <h2 className="sec-title">Time <em>in the tray</em></h2>
      </div>

      <div className="log-list">
        <div className="log-rail" aria-hidden="true"><span className="log-fill" /></div>
        {EXPERIENCES.map((e, i) => {
          const isOpen = open === i;
          const now = /present/i.test(e.duration);
          return (
            <div
              key={e.company}
              className={`log-row ${isOpen ? 'open' : ''} ${now ? 'now' : ''}`}
              onMouseEnter={() => setOpen(i)}
            >
              <button className="log-head" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                <span className="log-n mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="log-when mono">{e.duration}</span>
                <span className="log-role">{e.role}</span>
                <span className="log-co">
                  <span className={`log-mark ${MARK[e.company] === 'valura' ? 'wide' : ''}`}>
                    {MARK[e.company] ? <Logo id={MARK[e.company]} size={MARK[e.company] === 'valura' ? 26 : 30} /> : <i>{e.company.split(' ').map((w) => w[0]).join('').slice(0, 2)}</i>}
                  </span>
                  <span className="serif-i">{e.company}</span>
                  {now && <span className="log-live mono"><i /> developing</span>}
                </span>
                <span className="log-type mono">{e.type}</span>
              </button>
              <div className="log-body">
                <div><p>{e.desc}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
