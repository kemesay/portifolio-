import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDGES, KIND_COLOR, NODES, scenarios, type NodeId } from '../data/agentScenarios';
gsap.registerPlugin(ScrollTrigger);

const STEP_MS = 1100;
const NW = 108, NH = 52; // node box size in SVG units

function edgePath(a: NodeId, b: NodeId) {
  const A = NODES[a], B = NODES[b];
  if (Math.abs(A.x - B.x) < 10) return `M ${A.x} ${A.y + NH / 2} L ${B.x} ${B.y - NH / 2}`;
  const x1 = A.x + NW / 2, y1 = A.y, x2 = B.x - NW / 2, y2 = B.y;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

const patterns = [
  { t: 'Supervisor / Worker Routing', d: 'A planner breaks the task down and routes each part to a specialist agent with a narrow toolset.', f: 'Runaway loops: step budgets & recursion limits' },
  { t: 'Typed Tool Calling', d: 'Every tool has a validated schema. Calls are retried, idempotent and logged with inputs and outputs.', f: 'Hallucinated arguments: schema validation' },
  { t: 'Hybrid RAG + Reranking', d: 'BM25 + vector retrieval, cross-encoder reranking, and answers that must cite their sources.', f: 'Ungrounded answers: citation-required prompts' },
  { t: 'Human-in-the-Loop', d: 'Graph interrupts pause high-impact actions for approval, then resume from the saved checkpoint.', f: 'Irreversible actions: approval gates' },
  { t: 'Guardrails & Policy', d: 'PII redaction, output validation and business-rule checks run before anything reaches a user.', f: 'Policy breaches: deterministic rule layer' },
  { t: 'Evals & Observability', d: 'Golden datasets, LLM-as-judge scoring and full traces with cost and latency budgets per run.', f: 'Silent regressions: evals in CI' },
  { t: 'State & Memory', d: 'Persisted graph state, short-term scratchpads and long-term memory scoped to each user and task.', f: 'Lost context: checkpointed state' },
  { t: 'On-Prem & Local LLMs', d: 'Ollama-served open models for banking workloads where data cannot leave the building.', f: 'Data residency: self-hosted inference' },
];

export default function AgentLab() {
  const ref = useRef<HTMLElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);
  const [scn, setScn] = useState(0);
  const [n, setN] = useState(0);
  const [running, setRunning] = useState(false);
  const steps = scenarios[scn].steps;

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const run = (i: number) => {
    setScn(i);
    if (reduced()) { setN(scenarios[i].steps.length); setRunning(false); return; }
    setN(0);
    setRunning(true);
  };

  useEffect(() => {
    if (!running) return;
    if (n >= steps.length) { setRunning(false); return; }
    const t = setTimeout(() => setN(x => x + 1), n === 0 ? 300 : STEP_MS);
    return () => clearTimeout(t);
  }, [running, n, steps.length]);

  useEffect(() => {
    const el = consoleRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [n]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.al-reveal', { opacity: 0, y: 36 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
      gsap.fromTo('.al-pattern', { opacity: 0, y: 24 }, {
        opacity: 1, y: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: '.al-patterns', start: 'top 85%' },
      });
      ScrollTrigger.create({ trigger: '.al-console-wrap', start: 'top 75%', once: true, onEnter: () => run(0) });
    }, ref);
    return () => ctx.revert();
  }, []);

  const shown = steps.slice(0, n);
  const active = shown[shown.length - 1]?.node;

  const { visited, litEdges } = useMemo(() => {
    const v = new Set<NodeId>();
    const e = new Set<string>();
    for (const s of shown) {
      for (const [a, b] of EDGES) if (b === s.node && v.has(a)) e.add(`${a}-${b}`);
      v.add(s.node);
    }
    return { visited: v, litEdges: e };
  }, [shown]);

  const elapsed = shown.reduce((a, s) => a + s.ms, 0);
  const tokens = shown.reduce((a, s) => a + s.tok, 0);
  const toolCalls = shown.filter(s => s.kind === 'tool' || s.kind === 'retrieve').length;
  const status = running ? 'running' : n >= steps.length ? 'completed' : 'idle';
  const statusColor = status === 'running' ? '#FFB800' : status === 'completed' ? 'var(--status-live)' : 'var(--text-muted)';

  let clock = 0;

  return (
    <section ref={ref} id="agents" className="py-32 px-6 relative overflow-hidden bg-section">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--accent)_25%,transparent)] to-transparent" />
      <div className="absolute -left-40 top-1/4 w-[520px] h-[520px] rounded-full bg-[#00FFB2]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="section-label"><span>02 — Agent Lab</span><div /></div>

        <div className="al-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-theme-primary leading-[1.05]">
            Agents that reason,<br /><span className="text-gradient">act, and know when to ask.</span>
          </h2>
          <p className="prose-body max-w-md">
            I design multi-agent systems the way I'd design any critical backend: typed tools, grounded retrieval, guardrails, human checkpoints and a trace of every step.
          </p>
        </div>

        {/* Lab console */}
        <div className="al-reveal al-console-wrap card-glass rounded-3xl border border-theme overflow-hidden" style={{ boxShadow: 'var(--shadow-card)' }}>
          {/* Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 lg:px-7 py-4 border-b border-theme">
            <div className="flex items-center gap-3">
              <span className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FF6B6B]/80" />
                <span className="w-3 h-3 rounded-full bg-[#FFB800]/80" />
                <span className="w-3 h-3 rounded-full bg-[#34D399]/80" />
              </span>
              <span className="font-mono text-sm text-theme-muted">agent-lab / {scenarios[scn].id}.graph</span>
            </div>
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Agent scenarios">
              {scenarios.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === scn}
                  onClick={() => run(i)}
                  className={`px-3.5 py-2 rounded-lg font-mono text-xs md:text-sm border transition-all ${i === scn ? 'badge-accent font-semibold' : 'border-theme text-theme-secondary hover:text-theme-primary'}`}
                >
                  {s.label}
                </button>
              ))}
              <button type="button" onClick={() => run(scn)} className="btn-live btn-live-primary text-xs md:text-sm px-4 py-2">
                {status === 'completed' ? '↻ Replay' : running ? '● Running' : '▶ Run'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Graph */}
            <div className="lg:col-span-3 p-4 lg:p-6 border-b lg:border-b-0 lg:border-r border-theme">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="prose-caption mr-1">{scenarios[scn].domain}</span>
                {scenarios[scn].patterns.map(p => (
                  <span key={p} className="platform-pill">{p}</span>
                ))}
              </div>
              <svg viewBox="0 0 652 356" className="w-full h-auto" role="img" aria-label="Multi-agent workflow graph">
                <defs>
                  <pattern id="al-dots" width="16" height="16" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1" fill="var(--grid-line)" />
                  </pattern>
                </defs>
                <rect width="652" height="356" fill="url(#al-dots)" />
                {EDGES.map(([a, b]) => {
                  const lit = litEdges.has(`${a}-${b}`);
                  const d = edgePath(a, b);
                  return (
                    <g key={`${a}-${b}`}>
                      <path d={d} fill="none" stroke="var(--border-strong)" strokeWidth={1.5} />
                      {lit && (
                        <path d={d} fill="none" stroke={NODES[b].color} strokeWidth={2} className="edge-flow"
                          style={{ filter: `drop-shadow(0 0 4px ${NODES[b].color})` }} />
                      )}
                    </g>
                  );
                })}
                {(Object.keys(NODES) as NodeId[]).map(id => {
                  const nd = NODES[id];
                  const on = id === active;
                  const seen = visited.has(id);
                  return (
                    <g key={id} transform={`translate(${nd.x - NW / 2}, ${nd.y - NH / 2})`} style={{ transition: 'opacity .4s' }} opacity={seen || n === 0 ? 1 : 0.45}>
                      {on && <rect x={-6} y={-6} width={NW + 12} height={NH + 12} rx={16} fill="none" stroke={nd.color} strokeOpacity={0.4} className="node-pulse" />}
                      <rect width={NW} height={NH} rx={12}
                        fill={on ? `${nd.color}22` : 'var(--card-bg)'}
                        stroke={seen ? nd.color : 'var(--border-strong)'}
                        strokeWidth={on ? 2 : 1.2}
                        style={{ filter: on ? `drop-shadow(0 0 10px ${nd.color}88)` : undefined, transition: 'all .35s' }} />
                      <circle cx={14} cy={NH / 2} r={4} fill={seen ? nd.color : 'var(--text-faint)'} />
                      <text x={26} y={22} fill="var(--text-primary)" fontFamily="Syne, sans-serif" fontWeight={700} fontSize={13}>{nd.label}</text>
                      <text x={26} y={38} fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize={9.5}>{nd.sub}</text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Trace */}
            <div className="lg:col-span-2 flex flex-col min-h-[360px]">
              <div className="flex items-center justify-between px-5 py-3 border-b border-theme">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-theme-muted">trace</span>
                <span className="flex items-center gap-1.5 font-mono text-xs font-semibold" style={{ color: statusColor }}>
                  <span className={`w-1.5 h-1.5 rounded-full bg-current ${running ? 'animate-pulse' : ''}`} />{status}
                </span>
              </div>
              <div ref={consoleRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-3 max-h-[380px] font-mono text-[12.5px] leading-relaxed" aria-live="polite">
                {shown.length === 0 && <p className="text-theme-muted">Press ▶ Run to replay the agent graph.</p>}
                {shown.map((s, i) => {
                  clock += s.ms;
                  return (
                    <div key={`${scn}-${i}`} className="palette-in">
                      <div className="flex gap-2">
                        <span className="text-theme-faint flex-shrink-0">{(clock / 1000).toFixed(2)}s</span>
                        <span className="font-semibold flex-shrink-0" style={{ color: KIND_COLOR[s.kind] }}>{s.kind.padEnd(8, ' ')}</span>
                        <span className="text-theme-primary break-words min-w-0">{s.text}</span>
                      </div>
                      {s.result && (
                        <div className="pl-[4.6rem] text-theme-secondary break-words">↳ {s.result}</div>
                      )}
                    </div>
                  );
                })}
                {running && <span className="caret" />}
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-theme">
            {[
              { k: 'Steps', v: `${n}/${steps.length}` },
              { k: 'Tool + retrieval calls', v: toolCalls },
              { k: 'Tokens', v: tokens.toLocaleString() },
              { k: 'Agent time', v: `${(elapsed / 1000).toFixed(2)}s` },
            ].map((m, i) => (
              <div key={m.k} className={`px-5 lg:px-7 py-4 ${i > 0 ? 'md:border-l' : ''} ${i % 2 ? 'border-l md:border-l' : ''} ${i > 1 ? 'border-t md:border-t-0' : ''} border-theme`}>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-theme-muted">{m.k}</div>
                <div className="font-display text-2xl font-extrabold text-theme-primary mt-1 tabular-nums">{m.v}</div>
              </div>
            ))}
          </div>
        </div>
        <p className="al-reveal font-mono text-xs text-theme-muted mt-3">
          Simulated replay of architectures I build in production (LangGraph · CrewAI). Sample data only, no live model calls.
        </p>

        {/* Patterns */}
        <div className="mt-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <h3 className="font-display text-3xl md:text-4xl font-extrabold text-theme-primary">
              Agent design patterns <span className="text-gradient">I ship with</span>
            </h3>
            <p className="font-body text-base md:text-lg text-theme-secondary max-w-md">
              A demo agent is easy. A production agent needs a plan for each way it can fail.
            </p>
          </div>
          <div className="al-patterns grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {patterns.map((p, i) => (
              <div key={p.t} className="al-pattern card-glass rounded-2xl p-5 border border-theme card-hover flex flex-col">
                <span className="font-mono text-xs text-accent-et mb-3">{String(i + 1).padStart(2, '0')}</span>
                <h4 className="font-display text-lg font-bold text-theme-primary mb-2 leading-snug">{p.t}</h4>
                <p className="font-body text-sm md:text-base text-theme-secondary leading-relaxed mb-4 flex-1">{p.d}</p>
                <p className="font-mono text-xs text-theme-muted pt-3 border-t border-theme">
                  <span className="text-[#FF6B6B]">guards against</span> · {p.f.split(':')[0]}
                  <span className="block mt-1 text-theme-secondary">{p.f.split(':')[1]?.trim()}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--accent)_25%,transparent)] to-transparent" />
    </section>
  );
}
