import { useEffect, useState } from 'react';
import { swarmBuildPage, type SwarmBuild } from '../vendor/swarm-build/swarm-build.js';
import { reducedMotion } from './motion';

/**
 * Site-wide "cursor swarm" build, on top of swarm-build (vendored, MIT).
 * Each page is built once per browser session, in small groups that start as they
 * scroll into view, so cursors never park on screen waiting for content far below.
 */

/** The cursors, in the site palette. */
export const CREW = [
  { name: 'Lens', color: '#1d4e9e' },
  { name: 'Fixer', color: '#e5a03a', text: '#121821' },
  { name: 'Peg', color: '#c8362a' },
  { name: 'Grain', color: '#2f9e5b' },
  { name: 'Shutter', color: '#6b4fc9' },
  { name: 'Wire', color: '#121821' },
];

const live = new Set<SwarmBuild>();
const intros = new Set<SwarmBuild>();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/** False when motion is reduced, `?swarm=0` is set, or this page was already built this session. */
export function swarmAllowed(key: string) {
  if (typeof window === 'undefined' || reducedMotion()) return false;
  if (new URLSearchParams(window.location.search).get('swarm') === '0') return false;
  try { return sessionStorage.getItem(`swarm:${key}`) !== '1'; } catch { return true; }
}

function markBuilt(key: string) {
  try { sessionStorage.setItem(`swarm:${key}`, '1'); } catch { /* private mode */ }
}

interface RunOptions {
  /** Shows the "skip" pill while it runs (use for what is on screen at load). */
  intro?: boolean;
  /** How many cursors; they rotate through the crew. */
  agents?: number;
  /** Which crew member leads, so neighbouring groups get different colours. */
  offset?: number;
  speed?: number;
  start?: 'now' | 'visible';
  onDone?: () => void;
}

export function runSwarm(nodes: Element[], o: RunOptions = {}): SwarmBuild | null {
  if (!nodes.length) return null;
  const n = Math.max(1, Math.min(o.agents ?? 3, nodes.length));
  const agents = Array.from({ length: n }, (_, i) => CREW[((o.offset ?? 0) + i) % CREW.length]);
  let run: SwarmBuild | null = null;
  run = swarmBuildPage(nodes, {
    agents,
    speed: o.speed ?? 1.5,
    typeSpeed: 1.4,
    start: o.start ?? 'visible',
    zIndex: 120,
    onDone: () => {
      if (run) { live.delete(run); intros.delete(run); emit(); }
      o.onDone?.();
    },
  });
  live.add(run);
  if (o.intro) intros.add(run);
  emit();
  return run;
}

/** Jump every swarm on the page to its finished state. */
export function finishAll() {
  [...live].forEach((r) => r.finish());
}

function stopAll() {
  [...live].forEach((r) => r.destroy());
  live.clear();
  intros.clear();
  emit();
}

/** True while an intro swarm is building (drives the skip pill). */
export function useIntroRunning() {
  const [on, setOn] = useState(intros.size > 0);
  useEffect(() => {
    const l = () => setOn(intros.size > 0);
    listeners.add(l);
    l();
    return () => { listeners.delete(l); };
  }, []);
  return on;
}

/** One group of blocks: a selector, optionally split into chunks of `chunk` elements. */
export interface Group { sel: string; chunk?: number; intro?: boolean; agents?: number }

/**
 * Builds a page with the swarm, group by group. `ready` lets the caller wait until
 * its content has rendered (for example after measuring).
 */
export function useSwarmPage(key: string, groups: Group[], ready = true) {
  useEffect(() => {
    if (!ready || !swarmAllowed(key)) return;
    const root = document.documentElement;
    root.classList.add('swarm-on');
    let offset = 0;
    // marked inside the timer: StrictMode's throwaway first run is cleared before it fires
    const t = window.setTimeout(() => {
      markBuilt(key);
      for (const g of groups) {
        const nodes = Array.from(document.querySelectorAll(g.sel));
        const size = g.chunk ?? nodes.length;
        for (let i = 0; i < nodes.length; i += size) {
          runSwarm(nodes.slice(i, i + size), { intro: g.intro, agents: g.agents, offset: offset++, start: g.intro ? 'now' : 'visible' });
        }
      }
    }, 30);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') finishAll(); };
    window.addEventListener('keydown', esc);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', esc);
      stopAll();
      root.classList.remove('swarm-on');
    };
    // groups is a static description per page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, ready]);
}
