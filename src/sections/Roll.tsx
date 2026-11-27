import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PROJECT_BY_ID, PROJECT_DETAILS } from '../projects-data';
import { coverFor } from '../lib/media';
import { PrintArt } from '../components/PrintArt';
import { Logo, techIcon } from '../components/Logo';
import { gsap, reducedMotion } from '../lib/motion';
import './Roll.css';

const ROLL: { id: string; tag: string }[] = [
  { id: 'veritas', tag: 'Winner · UNIHACK 2026' },
  { id: 'contextrot', tag: '22.7K PyPI downloads' },
  { id: 'helioops', tag: 'International finalist · FARAWAY' },
  { id: 'spectra-scan', tag: 'National rank 4 · Mitsubishi Electric Cup' },
  { id: 'devtrack', tag: '321★ · 290+ contributors' },
  { id: 'lumin-ai', tag: 'Winner · HackAMined 2026' },
  { id: 'airlock', tag: '22/22 attacks caught' },
  { id: 'thirst', tag: 'On PyPI · water-aware GPU jobs' },
];

export function Roll() {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const p = pin.current, t = track.current;
    if (!p || !t) return;
    const frames = Array.from(t.querySelectorAll<HTMLElement>('.rf'));
    const develop = () => {
      const mid = window.innerWidth / 2;
      for (const f of frames) {
        const r = f.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - mid) / (window.innerWidth * 0.5);
        f.style.setProperty('--p', Math.max(0, Math.min(1, (1 - d) * 2.2 - 0.55)).toFixed(3));
      }
    };
    if (reducedMotion()) { frames.forEach((f) => f.style.setProperty('--p', '1')); return; }
    const ctx = gsap.context(() => {
      const dist = () => t.scrollWidth - window.innerWidth;
      gsap.to(t, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: p, start: 'top top', end: () => `+=${dist()}`,
          pin: true, scrub: 0.7, invalidateOnRefresh: true, onUpdate: develop, onRefresh: develop,
        },
      });
    }, p);
    develop();
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" className="roll">
      <div ref={pin} className="roll-pin">
        <div className="roll-head">
          <span className="sec-num mono">02 / Selected work</span>
          <h2 className="sec-title">The <em>roll</em></h2>
          <p className="roll-hint mono">Scroll · each frame develops as it reaches the gate</p>
        </div>

        <div ref={track} className="roll-track">
          {ROLL.map(({ id, tag }, i) => {
            const p = PROJECT_BY_ID[id];
            if (!p) return null;
            const cover = coverFor(id);
            return (
              <Link key={id} to={`/projects/${id}`} className="rf leak-host" data-cursor="VIEW" style={{ ['--p' as string]: 0 }}>
                <span className="rf-edge mono"><span>DOSHI 400</span><span>▸ {i + 1}A</span></span>
                <span className="rf-win leak">
                  {cover
                    ? <img src={cover} alt={`${p.title} screenshot`} loading="lazy" />
                    : <PrintArt seed={p.id} motif={p.motif} />}
                </span>
                <span className="rf-cap">
                  <span className="rf-n mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="rf-title">{p.title}</span>
                  <span className="rf-sub">{p.subtitle}</span>
                  <span className="rf-tag mono">{tag}</span>
                  <span className="rf-stack">
                    {p.tech.map(techIcon).filter((x, k, a): x is string => !!x && a.indexOf(x) === k).slice(0, 5).map((ic) => <Logo key={ic} id={ic} size={18} mono />)}
                  </span>
                </span>
              </Link>
            );
          })}
          <Link to="/projects" className="rf-end" data-cursor="ALL">
            <span className="hand">end of roll</span>
            <span className="rf-end-t">All {PROJECT_DETAILS.length} projects <span>→</span></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
