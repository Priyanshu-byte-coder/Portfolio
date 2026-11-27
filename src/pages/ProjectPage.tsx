import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PROJECT_BY_ID, nextProject } from '../projects-data';
import { PrintArt } from '../components/PrintArt';
import { useSeo, SITE } from '../hooks/useSeo';
import { useInView } from '../lib/hooks';
import { mediaFor } from '../lib/media';
import { Logo, techIcon } from '../components/Logo';
import { useSwarmPage, type Group } from '../lib/swarm';

const PROJECT_BUILD: Group[] = [
  { sel: '.pv-top > *', intro: true, agents: 2 },
  { sel: '.pv-print, .pv-meta > *', intro: true, agents: 5 },
  { sel: '.pv-num', agents: 4 },
  { sel: '.pv-summary', agents: 1 },
  { sel: '.pv-chapter', agents: 3 },
  { sel: '.pv-high, .pv-tech', agents: 2 },
  { sel: '.pv-shot', chunk: 3, agents: 3 },
  { sel: '.pv-next', agents: 1 },
];
import './ProjectPage.css';

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.12);
  return <div ref={ref} className={`pv-reveal ${inView ? 'in' : ''} ${className}`}>{children}</div>;
}

export function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const project = id ? PROJECT_BY_ID[id] : undefined;
  const [mounted, setMounted] = useState(false);
  useSwarmPage(`project:${id}`, PROJECT_BUILD, !!project && mounted);

  useEffect(() => {
    setMounted(false);
    const t = window.setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, [id]);

  const jsonLd = useMemo(() => {
    if (!project) return undefined;
    const isTool = /Tool|CLI|Extension|Desktop App|Developer/.test(project.category);
    const url = `${SITE}/projects/${project.id}`;
    return [
      {
        '@context': 'https://schema.org',
        '@type': isTool ? 'SoftwareApplication' : 'CreativeWork',
        name: project.title,
        headline: project.subtitle,
        description: project.summary,
        url,
        ...(isTool ? { applicationCategory: 'DeveloperApplication', operatingSystem: 'Cross-platform' } : {}),
        keywords: project.tech.join(', '),
        author: { '@type': 'Person', name: 'Priyanshu Doshi', url: SITE },
        dateCreated: project.date,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE}/projects` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ];
  }, [project]);

  useSeo({
    title: project ? `${project.title} ${project.subtitle} | Priyanshu Doshi` : 'Project not found · Priyanshu Doshi',
    description: project?.summary,
    path: project ? `/projects/${project.id}` : '/projects',
    jsonLd,
  });

  if (!project) {
    return (
      <main className="pv pv-missing">
        <span className="mono">404 · blank frame</span>
        <h1>Nothing developed here.</h1>
        <Link to="/projects" className="pv-back mono">← Back to the contact sheet</Link>
      </main>
    );
  }

  const media = mediaFor(project.id);
  const cover = media.find((m) => m.name.toLowerCase() === 'cover');
  const gallery = media.filter((m) => m !== cover);
  const next = nextProject(project.id);

  return (
    <main className={`pv ${mounted ? 'in' : ''}`} key={project.id}>
      <div className="pv-top">
        <Link to="/#work" className="pv-back mono" data-cursor="BACK">← Back to the line</Link>
        <span className="mono pv-crumb">{project.category}</span>
      </div>

      <header className="pv-head">
        <div className="pv-print">
          <span className="pv-peg" aria-hidden="true" />
          <div className="pv-paper">
            {cover
              ? (cover.isVideo
                ? <video src={cover.url} autoPlay muted loop playsInline className="pv-cover" />
                : <img src={cover.url} alt={`${project.title} cover`} className="pv-cover" />)
              : <PrintArt seed={project.id} motif={project.motif} className="pv-art" />}
            <span className="pv-note hand">{project.year}</span>
          </div>
        </div>

        <div className="pv-meta">
          {project.badge && <span className="pv-stamp"><span>{project.badge}</span></span>}
          <h1 className="pv-title"><span className="rise"><span>{project.title}</span></span></h1>
          <p className="pv-sub serif-i">{project.subtitle}</p>
          <dl className="pv-facts">
            <div><dt className="mono">Role</dt><dd>{project.role}</dd></div>
            <div><dt className="mono">When</dt><dd>{project.year}</dd></div>
          </dl>
          {project.links.length > 0 && (
            <div className="pv-links">
              {project.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="pv-link mono">{l.label} ↗</a>
              ))}
            </div>
          )}
        </div>
      </header>

      <Reveal className="pv-nums">
        {project.numbers.map((n) => (
          <div key={n.label} className="pv-num">
            <b>{n.value}</b>
            <span className="mono">{n.label}</span>
          </div>
        ))}
      </Reveal>

      <Reveal className="pv-summary"><p>{project.summary}</p></Reveal>

      <section className="pv-story">
        {project.story.map((s, i) => (
          <Reveal key={s.heading} className="pv-chapter">
            <span className="mono pv-ch-n">{String(i + 1).padStart(2, '0')}</span>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </Reveal>
        ))}
      </section>

      <Reveal className="pv-high">
        <h2 className="mono">Notes in the margin</h2>
        <ol>
          {project.highlights.map((h) => <li key={h}>{h}</li>)}
        </ol>
      </Reveal>

      <Reveal className="pv-tech">
        <h2 className="mono">Chemistry</h2>
        <div>{project.tech.map((t) => { const ic = techIcon(t); return <span key={t}>{ic && <Logo id={ic} size={16} />}{t}</span>; })}</div>
      </Reveal>

      {gallery.length > 0 && (
        <section className="pv-gallery">
          {gallery.map((m) => (
            <Reveal key={m.url} className="pv-shot">
              {m.isVideo
                ? <video src={m.url} controls playsInline preload="metadata" />
                : <img src={m.url} alt={m.name} loading="lazy" />}
              <span className="mono">{m.name}</span>
            </Reveal>
          ))}
        </section>
      )}

      <Link to={`/projects/${next.id}`} className="pv-next" data-cursor="NEXT">
        <span className="mono">Next print →</span>
        <span className="pv-next-title">{next.title}</span>
        <span className="pv-next-sub">{next.subtitle}</span>
        <PrintArt seed={next.id} motif={next.motif} className="pv-next-art" />
      </Link>
    </main>
  );
}
