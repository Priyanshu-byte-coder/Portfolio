import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECT_BY_ID, type ProjectDetail } from '../projects-data';
import { coverFor } from '../lib/media';
import { PrintArt } from '../components/PrintArt';
import { Peg, usePendulum } from '../components/Hang';
import './Line.css';

const HUNG: { id: string; note: string }[] = [
  { id: 'prahari', note: 'Gujarat Police' },
  { id: 'baaki', note: 'Razorpay Buildathon' },
  { id: 'vouch', note: 'Threws Odyssey' },
  { id: 'sentinel', note: 'runs on a Pi 5' },
  { id: 'solv-ai', note: 'team lead' },
  { id: 'keeptrack', note: 'zero telemetry' },
  { id: 'lunar-ice', note: 'ISRO · Chandrayaan' },
  { id: 'mzhub', note: 'shipped for a client' },
];

const SAG = 26; // px at the middle of a wire

function cols() {
  return window.innerWidth > 1100 ? 4 : window.innerWidth > 640 ? 2 : 1;
}

function Print({ p, note, drop, rest }: { p: ProjectDetail; note: string; drop: number; rest: number }) {
  const ref = usePendulum<HTMLAnchorElement>({ max: 6, rest });
  const cover = coverFor(p.id);
  return (
    <Link ref={ref} to={`/projects/${p.id}`} className="print leak-host" style={{ marginTop: drop }} data-cursor="VIEW">
      <Peg />
      <span className="print-paper">
        <span className="print-img leak">
          {cover ? <img src={cover} alt="" loading="lazy" /> : <PrintArt seed={p.id} motif={p.motif} />}
        </span>
        <span className="print-cap">
          <span className="mono">{p.year}</span>
          <span className="print-title">{p.title}</span>
          <span className="print-sub">{p.subtitle}</span>
        </span>
        <span className="print-note hand">{note}</span>
      </span>
    </Link>
  );
}

export function Line() {
  const [n, setN] = useState(cols);
  useEffect(() => {
    const on = () => setN(cols());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);

  const items = useMemo(() => HUNG.map((h) => ({ ...h, p: PROJECT_BY_ID[h.id] })).filter((x) => x.p), []);
  const rows = useMemo(() => {
    if (n === 1) return [items];
    const out: (typeof items)[] = [];
    for (let i = 0; i < items.length; i += n) out.push(items.slice(i, i + n));
    return out;
  }, [n, items]);

  return (
    <section id="line" className="sec line">
      <div className="sec-head">
        <span className="sec-num mono">03 / On the line</span>
        <h2 className="sec-title">More prints, <em>drying</em></h2>
        <p className="sec-kicker">Hackathon builds, research and client work, pegged up to dry. Brush past them and they sway.</p>
      </div>

      <div className="line-rows">
        {rows.map((row, ri) => {
          const scroll = n === 1;
          return (
            <div key={ri} className={`line-row ${scroll ? 'scrolls' : ''}`}>
              <div className="line-track" style={scroll ? undefined : { ['--cols' as string]: n }}>
                <svg className="wire" aria-hidden="true" viewBox="0 0 1000 80" preserveAspectRatio="none">
                  <path d={scroll ? 'M0 14 L1000 14' : `M0 14 Q 500 ${14 + SAG * 2} 1000 14`} />
                </svg>
                {row.map(({ p, note }, i) => {
                  const t = (i + 0.5) / row.length;
                  const drop = scroll ? 0 : Math.round(4 * SAG * t * (1 - t));
                  return <Print key={p.id} p={p} note={note} drop={drop} rest={((i * 7 + ri * 3) % 5) - 2} />;
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
