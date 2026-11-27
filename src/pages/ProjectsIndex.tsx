import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS_CHRONO } from '../projects-data';
import { coverFor } from '../lib/media';
import { PrintArt } from '../components/PrintArt';
import { useSeo } from '../hooks/useSeo';
import { useSwarmPage } from '../lib/swarm';
import './ProjectsIndex.css';

export function ProjectsIndex() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = window.setTimeout(() => setMounted(true), 60); return () => clearTimeout(t); }, []);
  useSwarmPage('projects', [
    { sel: '.ix-head > *', intro: true, agents: 3 },
    { sel: '.ix-frame', chunk: 3, agents: 3 },
  ], mounted);
  useSeo({
    title: 'All projects · Priyanshu Doshi',
    description: 'Every project by Priyanshu Doshi: industrial computer vision, edge AI, voice agents, GenAI platforms, hackathon winners and open-source developer tools.',
    path: '/projects',
  });

  return (
    <main className={`ix ${mounted ? 'in' : ''}`}>
      <header className="ix-head">
        <span className="mono ix-kicker">Contact sheet · {PROJECTS_CHRONO.length} exposures · newest first</span>
        <h1 className="ix-title">Every <em>print</em></h1>
        <p className="ix-sub">Every project, newest first. Open one for the full story.</p>
      </header>

      <div className="ix-sheet">
        {PROJECTS_CHRONO.map((p, i) => {
          const cover = coverFor(p.id);
          return (
            <Link key={p.id} to={`/projects/${p.id}`} className="ix-frame leak-host" data-cursor="VIEW" style={{ ['--i' as string]: i }}>
              <span className="ix-img leak">
                {cover ? <img src={cover} alt="" loading="lazy" /> : <PrintArt seed={p.id} motif={p.motif} />}
                <span className="ix-num mono">{String(i + 1).padStart(2, '0')}</span>
              </span>
              <span className="ix-cap">
                <span className="ix-name">{p.title}</span>
                <span className="mono">{p.year}</span>
                <span className="ix-cat">{p.subtitle}</span>
                {p.badge && <span className="ix-badge hand">{p.badge.split('·')[0].trim()}</span>}
              </span>
            </Link>
          );
        })}
      </div>

      <footer className="ix-foot">
        <Link to="/#contact" className="mono">Get in touch →</Link>
      </footer>
    </main>
  );
}
