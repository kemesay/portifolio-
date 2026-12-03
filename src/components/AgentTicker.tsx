import { useEffect, useState } from 'react';

const LINES: { who: string; kind: string; msg: string; c: string }[] = [
  { who: 'supervisor', kind: 'plan',    msg: 'decompose(task) → 3 subtasks',         c: '#00FFB2' },
  { who: 'tool_agent', kind: 'call',    msg: 'credit_bureau.lookup() ✓ 182ms',       c: '#FFB800' },
  { who: 'retriever',  kind: 'rag',     msg: 'hybrid k=24 → rerank top-4',           c: '#00D4FF' },
  { who: 'analyst',    kind: 'reason',  msg: 'risk band B+ · PD 4.1%',               c: '#A78BFA' },
  { who: 'guardrail',  kind: 'eval',    msg: 'faithfulness 3/3 ✓ · no PII',          c: '#FF6B6B' },
  { who: 'human',      kind: 'approve', msg: 'interrupt resumed from checkpoint',    c: '#34D399' },
  { who: 'supervisor', kind: 'done',    msg: 'answer + citations · 2.4s',            c: '#00FFB2' },
];
const VISIBLE = 5;

export default function AgentTicker() {
  const [head, setHead] = useState(VISIBLE);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setHead(h => h + 1), 1500);
    return () => clearInterval(t);
  }, []);

  const rows = Array.from({ length: VISIBLE }, (_, i) => {
    const idx = head - VISIBLE + i;
    return { ...LINES[idx % LINES.length], key: idx };
  });

  return (
    <button
      type="button"
      onClick={() => document.getElementById('agents')?.scrollIntoView({ behavior: 'smooth' })}
      className="w-full max-w-[360px] text-left rounded-xl border border-theme overflow-hidden card-hover group"
      style={{ background: 'var(--card-bg)', backdropFilter: 'blur(16px)' }}
      aria-label="Agent trace demo, open the Agent Lab"
    >
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-theme">
        <span className="flex items-center gap-2 font-mono text-[11px] text-theme-muted">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
          agent.trace
        </span>
        <span className="font-mono text-[10px] text-theme-muted group-hover:text-accent-et transition-colors">open lab →</span>
      </div>
      <div className="px-3.5 py-2.5 space-y-1 font-mono text-[11px] leading-[1.55]">
        {rows.map((r, i) => (
          <div key={r.key} className={`flex gap-2 whitespace-nowrap overflow-hidden ${i === VISIBLE - 1 ? 'palette-in' : ''}`}
            style={{ opacity: 0.45 + (i / (VISIBLE - 1)) * 0.55 }}>
            <span className="flex-shrink-0 w-[74px] truncate" style={{ color: r.c }}>{r.who}</span>
            <span className="flex-shrink-0 text-theme-faint">▸ {r.kind}</span>
            <span className="text-theme-secondary truncate">{r.msg}</span>
          </div>
        ))}
      </div>
    </button>
  );
}
