import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { SYSTEM_PROMPT } from '../knowledge/context';
import { fetchGithubContext } from '../lib/github';
import { Aperture } from '../components/Aperture';
import { useSeo } from '../hooks/useSeo';
import { useSwarmPage } from '../lib/swarm';
import './Chat.css';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTIONS = [
  'What has he shipped?',
  'Tell me about the Linus Torvalds merge',
  'What does he do at Valura.ai?',
  'Which hackathons has he won?',
  'What is contextrot?',
  'Best project for an ML role?',
];

// ── Gemini streaming ────────────────────────────────────────────────
async function streamGemini(
  systemPrompt: string,
  history: { role: string; content: string }[],
  apiKey: string,
  signal: AbortSignal,
  onChunk: (acc: string) => void,
): Promise<string> {
  // Gemini requires conversation to start with a user message
  const firstUser = history.findIndex(m => m.role === 'user');
  const contents = history.slice(firstUser).map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${apiKey}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      contents,
      systemInstruction: { parts: [{ text: systemPrompt }] },
      // 2.5 Flash "thinks" out of the output budget by default, which cut answers off mid-word
      generationConfig: { temperature: 0.6, maxOutputTokens: 1024, thinkingConfig: { thinkingBudget: 0 } },
    }),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => '');
    throw new Error(`Gemini ${res.status}: ${msg.slice(0, 120)}`);
  }

  const reader  = res.body!.getReader();
  const decoder = new TextDecoder();
  let acc = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    for (const line of decoder.decode(value, { stream: true }).split('\n')) {
      if (!line.startsWith('data: ')) continue;
      const data = line.slice(6).trim();
      if (!data || data === '[DONE]') continue;
      try {
        const delta = JSON.parse(data).candidates?.[0]?.content?.parts?.[0]?.text;
        if (delta) { acc += delta; onChunk(acc); }
      } catch { /* skip malformed */ }
    }
  }

  return acc;
}

// ── Groq streaming ──────────────────────────────────────────────────
async function streamGroq(
  systemPrompt: string,
  history: { role: string; content: string }[],
  apiKey: string,
  signal: AbortSignal,
  onChunk: (acc: string) => void,
): Promise<string> {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    signal,
    body: JSON.stringify({
      // llama-3.3-70b-versatile was retired on Groq; gpt-oss-120b is the current flagship
      model: 'openai/gpt-oss-120b',
      messages: [{ role: 'system', content: systemPrompt }, ...history],
      stream: true,
      temperature: 0.6,
      max_tokens: 1400,
      reasoning_effort: 'low',
      include_reasoning: false,
    }),
  });

  if (!res.ok) throw new Error(`Groq ${res.status}`);

  const reader  = res.body!.getReader();
  const decoder = new TextDecoder();
  let acc = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    for (const line of decoder.decode(value, { stream: true }).split('\n')) {
      if (!line.startsWith('data: ')) continue;
      const data = line.slice(6);
      if (data === '[DONE]') continue;
      try {
        const delta = JSON.parse(data).choices?.[0]?.delta?.content;
        if (delta) { acc += delta; onChunk(acc); }
      } catch { /* skip */ }
    }
  }

  return acc;
}

// ────────────────────────────────────────────────────────────────────
const MAX_HISTORY = 20;
function uid() { return Math.random().toString(36).slice(2, 9); }

/** Light formatting: paragraphs, "- " bullet lists, **bold**, and bare links. */
function Rich({ text }: { text: string }) {
  const clean = text
    .replace(/[‐‑]/g, '-') // non-breaking hyphens → plain hyphens
    // no em/en dashes on this site: ranges between numbers read "to", anything else becomes a comma
    .replace(/(\w)\s*[–—]\s*(\w)/g, (_m, a: string, b: string) => (/\d/.test(a) && /\d/.test(b) ? `${a} to ${b}` : `${a}, ${b}`))
    .replace(/\s*[–—]\s*/g, ', ');
  const blocks = clean.split(/\n{2,}/);
  const inline = (line: string, k: number) =>
    line.split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/\S+)/g).map((part, i) => {
      if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) return <code key={`${k}-${i}`}>{part.slice(1, -1)}</code>;
      if (part.startsWith('**') && part.endsWith('**')) return <b key={`${k}-${i}`}>{part.slice(2, -2)}</b>;
      if (/^https?:\/\//.test(part)) return <a key={`${k}-${i}`} href={part} target="_blank" rel="noreferrer">{part.replace(/^https?:\/\/(www\.)?/, '')}</a>;
      return <span key={`${k}-${i}`}>{part}</span>;
    });
  return (
    <>
      {blocks.map((b, bi) => {
        const lines = b.split('\n').filter(Boolean);
        if (lines.length && lines.every((l) => /^\s*[-•*]\s+/.test(l))) {
          return <ul key={bi}>{lines.map((l, li) => <li key={li}>{inline(l.replace(/^\s*[-•*]\s+/, ''), li)}</li>)}</ul>;
        }
        return <p key={bi}>{lines.map((l, li) => <span key={li}>{inline(l, li)}{li < lines.length - 1 && <br />}</span>)}</p>;
      })}
    </>
  );
}

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [systemPrompt, setSystemPrompt] = useState<string | null>(null);
  const [apiErr, setApiErr] = useState(false);
  const [streaming, setStreaming] = useState('');
  const [provider, setProvider] = useState<'gemini' | 'groq' | null>(null);

  useSwarmPage('chat', [
    { sel: '.jv-top > *', intro: true, agents: 3 },
    { sel: '.jv-hello > *', intro: true, agents: 4 },
    { sel: '.jv-input', intro: true, agents: 1 },
  ]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useSeo({
    title: 'Ask JARVIS · Priyanshu Doshi',
    description: "Ask JARVIS, Priyanshu Doshi's portfolio assistant, about his projects, research, skills, experience, and open-source work.",
    path: '/chat',
  });

  useEffect(() => {
    const gKey = import.meta.env.VITE_GEMINI_API_KEY;
    const qKey = import.meta.env.VITE_GROQ_API_KEY;
    if (!gKey && !qKey) { setApiErr(true); return; }
    fetchGithubContext().then((ctx) => setSystemPrompt(SYSTEM_PROMPT.replace('{GITHUB_CONTEXT}', ctx)));
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, streaming, loading]);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const send = useCallback(async (text: string) => {
    if (!text.trim() || loading || !systemPrompt) return;
    const gKey = import.meta.env.VITE_GEMINI_API_KEY;
    const qKey = import.meta.env.VITE_GROQ_API_KEY;
    if (!gKey && !qKey) return;

    const userMsg: Message = { id: uid(), role: 'user', content: text.trim() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput('');
    setLoading(true);
    setStreaming('');

    const history = next.slice(-MAX_HISTORY).map((m) => ({ role: m.role, content: m.content }));
    abortRef.current = new AbortController();
    const { signal } = abortRef.current;
    const onChunk = (acc: string) => setStreaming(acc);
    let acc = '';
    // Gemini first: the knowledge base is ~7K tokens, which trips Groq's free-tier
    // tokens-per-minute limit on back-to-back questions. Groq is the fallback.
    const attempts: (['gemini' | 'groq', () => Promise<string>])[] = [];
    if (gKey) attempts.push(['gemini', () => streamGemini(systemPrompt, history, gKey, signal, onChunk)]);
    if (qKey) attempts.push(['groq', () => streamGroq(systemPrompt, history, qKey, signal, onChunk)]);
    try {
      let lastErr: unknown = null;
      for (const [name, run] of attempts) {
        try {
          setProvider(name);
          setStreaming('');
          acc = await run();
          if (acc.trim()) { lastErr = null; break; }
        } catch (err) {
          if (err instanceof Error && err.name === 'AbortError') throw err;
          lastErr = err;
        }
      }
      if (lastErr || !acc.trim()) throw lastErr ?? new Error('empty reply');
      setMessages((prev) => [...prev, { id: uid(), role: 'assistant', content: acc }]);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setMessages((prev) => [...prev, { id: uid(), role: 'assistant', content: 'Both of my brains are offline right now. Try again in a minute, or email doshipriyanshu3@gmail.com.' }]);
    } finally {
      setStreaming('');
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [loading, systemPrompt, messages]);

  const stop = () => {
    abortRef.current?.abort();
    setLoading(false);
    if (streaming) setMessages((prev) => [...prev, { id: uid(), role: 'assistant', content: streaming }]);
    setStreaming('');
  };

  const ready = !!systemPrompt && !apiErr;
  const empty = messages.length === 0 && !streaming;

  return (
    <main className="jv">
      <header className="jv-top">
        <Link to="/" className="jv-back mono" data-cursor="HOME">← Portfolio</Link>
        <div className="jv-id">
          <span className="jv-ava"><Aperture size={24} /></span>
          <span>
            <b>JARVIS</b>
            <span className={`jv-status ${ready ? 'ok' : apiErr ? 'err' : ''}`}>
              {ready ? `online · ${provider === 'gemini' ? 'Gemini 2.5 Flash' : 'GPT-OSS 120B'}` : apiErr ? 'offline, no API key' : 'waking up…'}
            </span>
          </span>
        </div>
        {messages.length > 0 && <button className="jv-clear mono" onClick={() => { stop(); setMessages([]); }}>New chat</button>}
      </header>

      <div className="jv-list" ref={listRef} data-lenis-prevent>
        {empty ? (
          <div className="jv-hello">
            <span className="jv-hello-ava"><Aperture size={56} /></span>
            <h1>Ask me anything about <em>Priyanshu.</em></h1>
            <p>Projects, open source, research, internships, hackathons. I have read his whole portfolio and his latest GitHub activity.</p>
            <div className="jv-chips">
              {SUGGESTIONS.map((q) => (
                <button key={q} className="jv-chip" onClick={() => send(q)} disabled={!ready} data-cursor="ASK">{q}</button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((m) => (
              <div key={m.id} className={`jv-msg ${m.role}`}>
                {m.role === 'assistant' && <span className="jv-ava sm"><Aperture size={18} /></span>}
                <div className="jv-bubble">{m.role === 'assistant' ? <Rich text={m.content} /> : m.content}</div>
              </div>
            ))}
            {(streaming || loading) && (
              <div className="jv-msg assistant">
                <span className="jv-ava sm"><Aperture size={18} spin /></span>
                <div className="jv-bubble">
                  {streaming ? <Rich text={streaming} /> : <span className="jv-dots"><i /><i /><i /></span>}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <form className="jv-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <textarea
          ref={inputRef}
          rows={1}
          value={input}
          placeholder={ready ? 'Ask about a project, a skill, a hackathon…' : apiErr ? 'Chat is offline: no API key configured' : 'Loading his portfolio…'}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }}
          disabled={!ready}
        />
        {loading
          ? <button type="button" className="jv-send stop" onClick={stop} aria-label="Stop">■</button>
          : <button type="submit" className="jv-send" disabled={!ready || !input.trim()} aria-label="Send" data-cursor="SEND">↑</button>}
      </form>
      <p className="jv-fine mono">JARVIS can be wrong. For anything important, check the project pages or email him.</p>
    </main>
  );
}
