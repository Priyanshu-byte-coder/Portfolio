import { useState } from 'react';
import { useInView } from '../lib/hooks';
import { Logo } from '../components/Logo';
import './About.css';

const ICONS = [
  // a ruler
  <svg key="m" viewBox="0 0 48 48"><rect x="6" y="18" width="36" height="12" rx="2" /><path d="M12 18v5M18 18v7M24 18v5M30 18v7M36 18v5" /></svg>,
  // a little ship
  <svg key="s" viewBox="0 0 48 48"><path d="M8 30h32l-5 9H13z" /><path d="M24 30V9l11 15H24" /><path d="M5 43c4 0 4-2 8-2s4 2 8 2 4-2 8-2 4 2 8 2 4-2 6-2" /></svg>,
  // a wrench
  <svg key="w" viewBox="0 0 48 48"><path d="M30 8a9 9 0 0 0-8.6 11.7L9 32.1a3.5 3.5 0 0 0 5 5l12.4-12.4A9 9 0 0 0 38 16l-5.5 5.5-5-1-1-5L32 10a9 9 0 0 0-2-2z" /></svg>,
];

const CARDS = [
  {
    word: 'Measure',
    back: 'Ablations before opinions. 10-model LLM bake-offs, walk-forward validation, benchmarks on the actual Raspberry Pi.',
    proof: '97.20% accuracy, IEEE Sensors Letters',
  },
  {
    word: 'Ship',
    back: 'Factory gantries, live phone calls, a fintech release train. If it only works in a notebook, it is not done.',
    proof: '19 projects · 4 internships · 2 national wins',
  },
  {
    word: 'Maintain',
    back: 'Shipping is day one. Reviewing other people’s pull requests and keeping CI green is the rest of the year.',
    proof: '1,194 PRs merged on devtrack',
  },
];

function Flip({ c, i }: { c: (typeof CARDS)[number]; i: number }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return (
    <button
      className={`flip ${flipped ? 'on' : ''}`}
      style={{ ['--i' as string]: i, ['--tx' as string]: `${tilt.x}deg`, ['--ty' as string]: `${tilt.y}deg` }}
      onClick={() => setFlipped((f) => !f)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -10, y: ((e.clientX - r.left) / r.width - 0.5) * 12 });
      }}
      onPointerLeave={() => { setTilt({ x: 0, y: 0 }); setFlipped(false); }}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setFlipped(true); }}
      data-cursor={flipped ? 'FLIP BACK' : 'FLIP'}
      aria-pressed={flipped}
    >
      <span className="flip-in">
        <span className="flip-face front">
          <span className="flip-n mono">0{i + 1}</span>
          <span className="flip-icon" aria-hidden="true">{ICONS[i]}</span>
          <span className="flip-word">{c.word}</span>
          <span className="flip-hint mono">hover · tap</span>
        </span>
        <span className="flip-face back">
          <span className="flip-note">{c.back}</span>
          <span className="flip-proof mono">{c.proof}</span>
        </span>
      </span>
    </button>
  );
}

export function About() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  return (
    <section id="about" className="sec about">
      <div className="sec-head">
        <span className="sec-num mono">01 / About</span>
        <h2 className="sec-title">Models are easy. <em>Shipping them is the job.</em></h2>
      </div>

      <div className="flips">
        {CARDS.map((c, i) => <Flip key={c.word} c={c} i={i} />)}
      </div>

      <div ref={ref} className={`sleep ${inView ? 'in' : ''}`}>
        <p className="hand">
          I teach machines how to think while I’m still figuring out how to get{' '}
          <span className="sleep-mark">8 hours of sleep
            <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 14 C 60 4, 120 22, 180 12 S 270 6, 297 15" /></svg>
          </span>.
        </p>
        <div className="edu">
          <Logo id="fav-nirma" size={36} title="Nirma University" />
          <span><b>B.Tech, AI &amp; ML</b> · Nirma University · 2024 to 2028 · CGPA 8.65</span>
        </div>
      </div>
    </section>
  );
}
