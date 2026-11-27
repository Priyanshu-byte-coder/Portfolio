import { useEffect, useRef, useState } from 'react';
import { useDevTrackStats } from '../hooks/useDevTrackStats';
import { useMedia } from '../lib/hooks';
import { Logo } from '../components/Logo';
import { coverFor } from '../lib/media';
import './LightTable.css';

interface PR { title: string; ref: string; url: string }
interface Slide {
  id: string; org: string; repo: string; count: string; caption: string; color: string;
  own?: boolean; prs?: PR[]; blurb: string; logos?: string[];
}

const gh = (repo: string, n: number) => `https://github.com/${repo}/pull/${n}`;

const SLIDES: Slide[] = [
  {
    id: 'linus', org: 'torvalds', repo: 'GuitarPedal', count: '#28', caption: 'merged by Linus', color: '#e8c547', logos: ['gh-torvalds'],
    blurb: 'Patch merged by Linus Torvalds, creator of Linux and Git. The audio core retired a pot update’s sequence number even when it skipped init() for a bypassed effect, so coefficients were never recomputed on re-enable. A race in real-time C firmware, turned from “drop” back into “defer”.',
    prs: [{ title: 'Don’t lose a pot update that arrives while an effect is bypassed', ref: 'torvalds/GuitarPedal #28', url: gh('torvalds/GuitarPedal', 28) }],
  },
  {
    id: 'pytorch', org: 'pytorch', repo: 'pytorch', count: '×4', caption: 'landed in core', color: '#ee4c2c', logos: ['gh-pytorch'],
    blurb: 'Four commits in PyTorch core, landed by pytorchmergebot: the torch.amp public API surface, a missing Module.to() overload, Docathon docs modernization, and lint fixes.',
    prs: [
      { title: '[amp] Add __all__ to torch.amp', ref: '#183274', url: gh('pytorch/pytorch', 183274) },
      { title: 'nn: add missing memory_format overload to Module.to()', ref: '#185117', url: gh('pytorch/pytorch', 185117) },
      { title: '[Docathon] Convert rST stubs to MyST Markdown', ref: '#183279', url: gh('pytorch/pytorch', 183279) },
      { title: '[BE] Fix B018 useless-expression violations', ref: '#183273', url: gh('pytorch/pytorch', 183273) },
    ],
  },
  {
    id: 'cncf', org: 'CNCF', repo: 'Jaeger · OTel · Kubeflow', count: '×5', caption: 'cloud native', color: '#5b9bd5', logos: ['gh-jaegertracing', 'gh-open-telemetry', 'gh-kubeflow'],
    blurb: 'Five merges across Cloud Native Computing Foundation projects, distributed tracing, compile-time instrumentation, and MCP tool discovery for AI agents.',
    prs: [
      { title: 'mcptools: order get_span_names entries by span kind', ref: 'jaeger #9275', url: gh('jaegertracing/jaeger', 9275) },
      { title: 'Drop _get from SpanTreeOffset hover handlers', ref: 'jaeger-ui #4358', url: gh('jaegertracing/jaeger-ui', 4358) },
      { title: 'Record penalties on OpenAI completion requests', ref: 'otel-go-compile-instrumentation #1027', url: gh('open-telemetry/opentelemetry-go-compile-instrumentation', 1027) },
      { title: 'Return tool parameters from find_tools in semantic mode', ref: 'kubeflow/mcp-server #486', url: gh('kubeflow/mcp-server', 486) },
      { title: 'Tell agents how to reach tools in progressive & semantic mode', ref: 'kubeflow/mcp-server #557', url: gh('kubeflow/mcp-server', 557) },
    ],
  },
  {
    id: 'vscode', org: 'microsoft', repo: 'vscode', count: '#316396', caption: 'VS Code', color: '#3ea6f0', logos: ['visualstudiocode'],
    blurb: 'Terminal tab descriptions now clip properly when the panel is in text mode.',
    prs: [{ title: 'terminal: clip tab description text when panel is in text mode', ref: '#316396', url: gh('microsoft/vscode', 316396) }],
  },
  {
    id: 'tf', org: 'tensorflow', repo: 'tensorflow', count: '#118322', caption: 'tf.signal', color: '#ff8f00', logos: ['gh-tensorflow'],
    blurb: 'Corrected the tf.signal.idct docs, the n parameter is supported, with truncation/padding tests and Type-I validation.',
    prs: [{ title: 'Fix tf.signal.idct docstring: n parameter is supported', ref: '#118322', url: gh('tensorflow/tensorflow', 118322) }],
  },
  {
    id: 'keras', org: 'keras-team', repo: 'keras', count: '#23329', caption: 'LayerNorm', color: '#d00000', logos: ['gh-keras-team'],
    blurb: 'LayerNormalization.build() now raises a clear ValueError for an out-of-bounds axis instead of failing later with an opaque error.',
    prs: [{ title: 'Raise ValueError for out-of-bounds axis in LayerNormalization.build()', ref: '#23329', url: gh('keras-team/keras', 23329) }],
  },
  {
    id: 'lightning', org: 'Lightning-AI', repo: 'pytorch-lightning', count: '#21717', caption: 'ModelPruning', color: '#9b5cf0', logos: ['gh-Lightning-AI'],
    blurb: 'Iterative reuse of ModelPruning no longer raises a RuntimeError on non-leaf tensors.',
    prs: [{ title: 'Fix ModelPruning iterative reuse RuntimeError on non-leaf tensors', ref: '#21717', url: gh('Lightning-AI/pytorch-lightning', 21717) }],
  },
  {
    id: 'devtrack', own: true, org: 'Priyanshu-byte-coder', repo: 'devtrack', count: '321★', caption: 'founder', color: '#d8a868',
    blurb: 'A self-hostable GitHub productivity dashboard I built from scratch and grew into a community project: 1,194 pull requests reviewed and merged while keeping CI green, Playwright E2E and visual regression, Codecov, Sentry, Docker.',
  },
  {
    id: 'contextrot', own: true, org: 'Priyanshu-byte-coder', repo: 'contextrot', count: '22.7K', caption: 'creator', color: '#6fae5c', logos: ['contextrot'],
    blurb: 'A Python CLI that measures where your coding agent starts degrading, from your own session transcripts: five failure signals correlated with context fill, with confidence intervals. 22,700+ downloads on PyPI, 150+ stars.',
  },
];

// scattered resting places on the table (% of table box)
const SPOTS = [
  [6, 8, -6], [30, 4, 4], [55, 10, -3], [78, 6, 7],
  [12, 46, 5], [36, 40, -8], [60, 48, 3], [80, 44, -4],
  [44, 74, 6],
];

export function LightTable() {
  const table = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Slide | null>(null);
  const dt = useDevTrackStats();
  const coarse = useMedia('(pointer: coarse)');
  const narrow = useMedia('(max-width: 720px)');

  // mouse/pen drag; touch just taps (so the page can still scroll)
  useEffect(() => {
    const tb = table.current;
    if (!tb) return;
    let z = 10;
    const slides = Array.from(tb.querySelectorAll<HTMLElement>('.slide'));
    const cleanups = slides.map((el) => {
      let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false, moved = 0;
      const down = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        dragging = true; moved = 0;
        sx = e.clientX; sy = e.clientY;
        ox = el.offsetLeft; oy = el.offsetTop;
        el.setPointerCapture(e.pointerId);
        el.style.zIndex = String(++z);
        el.classList.add('lift');
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
        const maxX = tb.clientWidth - el.offsetWidth, maxY = tb.clientHeight - el.offsetHeight;
        el.style.left = `${Math.max(0, Math.min(maxX, ox + dx))}px`;
        el.style.top = `${Math.max(0, Math.min(maxY, oy + dy))}px`;
        el.style.setProperty('--tilt', `${Math.max(-14, Math.min(14, e.movementX * 0.8))}deg`);
      };
      const up = () => {
        if (!dragging) return;
        dragging = false;
        el.classList.remove('lift');
        el.style.setProperty('--tilt', '0deg');
        if (moved > 5) el.dataset.dragged = '1';
      };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      return () => {
        el.removeEventListener('pointerdown', down);
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up);
        el.removeEventListener('pointercancel', up);
      };
    });
    return () => cleanups.forEach((c) => c());
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  const click = (s: Slide, e: React.MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    if (el.dataset.dragged) { delete el.dataset.dragged; return; }
    setOpen(s);
  };

  return (
    <section id="source" className="sec source band">
      <div className="sec-head">
        <span className="sec-num mono">04 / Light table</span>
        <p className="sec-kicker">
          {coarse ? 'Tap a slide to look through the loupe.' : 'Drag the slides around. Click one to look through the loupe.'}{' '}
          45 merged pull requests in other people’s repositories, plus the two projects I run.
        </p>
        <h2 className="sec-title">Merged <em>upstream</em></h2>
      </div>

      <div ref={table} className={`table ${narrow ? 'narrow' : ''}`}>
        <div className="table-grid" aria-hidden="true" />
        <div className="tape-note" aria-hidden="true">
          <span className="tape" />
          <p className="hand">“Looks sane, merged.”</p>
          <span className="mono">Linus Torvalds, Jul 2026</span>
        </div>
        {SLIDES.map((s, i) => {
          const [x, y, r] = SPOTS[i];
          return (
            <button
              key={s.id}
              className={`slide ${s.own ? 'own' : ''}`}
              style={narrow ? { ['--tilt' as string]: '0deg', ['--rot' as string]: `${r * 0.6}deg` } : { left: `${x}%`, top: `${y}%`, ['--rot' as string]: `${r}deg`, ['--tilt' as string]: '0deg' }}
              onClick={(e) => click(s, e)}
              data-cursor={coarse ? undefined : 'DRAG'}
              aria-label={`${s.org}/${s.repo} ${s.caption}. Open details`}
            >
              <span className="slide-mount">
                <span className={`slide-win ${s.logos ? '' : 'photo'}`} style={{ ['--c' as string]: s.color }}>
                  {s.logos
                    ? <span className={`slide-logos n${s.logos.length}`}>{s.logos.map((l) => <Logo key={l} id={l} size={s.logos!.length > 1 ? 34 : 56} />)}</span>
                    : <img className="slide-shot" src={coverFor(s.id)} alt="" loading="lazy" />}
                  <span className="slide-repo">{s.repo}</span>
                  <span className="slide-count mono">{s.id === 'devtrack' && dt.stats ? `${dt.stats.stars}★` : s.count}</span>
                </span>
                <span className="slide-cap hand">{s.caption}</span>
              </span>
            </button>
          );
        })}
      </div>

      {open && (
        <div className="loupe-wrap" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={`${open.repo} details`}>
          <div className="loupe" style={{ ['--c' as string]: open.color }} onClick={(e) => e.stopPropagation()}>
            <button className="loupe-x mono" onClick={() => setOpen(null)} aria-label="Close">esc ✕</button>
            <span className="loupe-top">
              {open.logos ? open.logos.map((l) => <Logo key={l} id={l} size={34} />) : null}
              <span className="mono loupe-org">{open.org}/{open.repo}</span>
            </span>
            <h3 className="loupe-title">{open.caption}</h3>
            <p className="loupe-blurb">{open.blurb}</p>
            {open.prs && (
              <ul className="loupe-prs">
                {open.prs.map((p) => (
                  <li key={p.url}>
                    <a href={p.url} target="_blank" rel="noreferrer">
                      <span className="mono">{p.ref}</span>
                      <span>{p.title}</span>
                      <span className="arr">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {open.id === 'devtrack' && (
              <div className="loupe-stats">
                {[
                  ['Stars', dt.stats?.stars ?? 321], ['Forks', dt.stats?.forks ?? 451],
                  ['Merged PRs', dt.stats?.mergedPRs ?? 1243], ['Contributors', dt.stats?.contributors ?? 298],
                ].map(([k, v]) => (
                  <div key={k as string}><b>{Number(v).toLocaleString()}</b><span className="mono">{k}{dt.stats ? ' · live' : ''}</span></div>
                ))}
              </div>
            )}
            {open.own && (
              <a className="loupe-go mono" href={`https://github.com/${open.org}/${open.repo}`} target="_blank" rel="noreferrer">
                Open on GitHub ↗
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
