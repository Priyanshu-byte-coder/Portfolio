import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Cursor, Nav } from './components/Chrome';
import { finishAll, useIntroRunning } from './lib/swarm';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Roll } from './sections/Roll';
import { Line } from './sections/Line';
import { LightTable } from './sections/LightTable';
import { Log } from './sections/Log';
import { Proof } from './sections/Proof';
import { Lights } from './sections/Lights';
import { Chat } from './pages/Chat';
import { ProjectPage } from './pages/ProjectPage';
import { ProjectsIndex } from './pages/ProjectsIndex';
import { useSeo } from './hooks/useSeo';
import { ScrollTrigger, scrollTo, startSmoothScroll } from './lib/motion';

function Home() {
  useSeo({ path: '/' });

  useEffect(() => {
    // arriving with /#section from another page
    const id = window.location.hash.slice(1);
    const t1 = id ? window.setTimeout(() => scrollTo(`#${id}`), 450) : 0;
    const t2 = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    // section headings arrive as they scroll in
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.25 });
    document.querySelectorAll('.sec-head').forEach((el) => io.observe(el));
    return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('load', onLoad); io.disconnect(); };
  }, []);

  return (
    <main>
      <Hero />
      <About />
      <Roll />
      <Line />
      <LightTable />
      <Log />
      <Proof />
      <Lights />
    </main>
  );
}

function Curtain() {
  const loc = useLocation();
  // compare against the previous path (not a "first run" flag: StrictMode runs effects twice)
  const prev = useRef(loc.pathname);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (prev.current === loc.pathname) return;
    prev.current = loc.pathname;
    setN((x) => x + 1);
  }, [loc.pathname]);
  return n > 0 ? <div key={n} className="curtain play" aria-hidden="true"><span>developing…</span></div> : null;
}

function SwarmSkip() {
  const on = useIntroRunning();
  if (!on) return null;
  return (
    <button className="swarm-skip mono" onClick={finishAll} data-cursor="SKIP">
      Skip build <span>esc</span>
    </button>
  );
}

function Shell() {
  const loc = useLocation();
  useEffect(() => { startSmoothScroll(); }, []);
  useEffect(() => {
    if (!loc.hash) window.scrollTo(0, 0);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => clearTimeout(t);
  }, [loc.pathname, loc.hash]);

  const chat = loc.pathname === '/chat';
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="wash" aria-hidden="true" />
      <Curtain />
      <SwarmSkip />
      <Cursor />
      {!chat && <Nav />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/projects" element={<ProjectsIndex />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
