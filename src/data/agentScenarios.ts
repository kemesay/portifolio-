// Illustrative agent traces for the Agent Lab replay.
// They mirror architectures used in production work; all values are sample data, not live model calls.

export type NodeId = 'user' | 'supervisor' | 'retriever' | 'tools' | 'analyst' | 'guard' | 'human' | 'answer';
export type StepKind = 'input' | 'plan' | 'route' | 'tool' | 'retrieve' | 'reason' | 'guard' | 'human' | 'output';

export interface TraceStep {
  node: NodeId;
  kind: StepKind;
  text: string;
  result?: string;
  ms: number;
  tok: number;
}

export interface Scenario {
  id: string;
  label: string;
  domain: string;
  patterns: string[];
  steps: TraceStep[];
}

export const NODES: Record<NodeId, { x: number; y: number; label: string; sub: string; color: string }> = {
  user:       { x: 58,  y: 180, label: 'User',       sub: 'request',        color: '#9494B0' },
  supervisor: { x: 182, y: 180, label: 'Supervisor', sub: 'plan · route',   color: '#00FFB2' },
  retriever:  { x: 326, y: 66,  label: 'Retriever',  sub: 'hybrid RAG',     color: '#00D4FF' },
  tools:      { x: 326, y: 180, label: 'Tool Agent', sub: 'APIs · DB',      color: '#FFB800' },
  analyst:    { x: 326, y: 294, label: 'Analyst',    sub: 'ML · reasoning', color: '#A78BFA' },
  guard:      { x: 470, y: 180, label: 'Guardrails', sub: 'policy · evals', color: '#FF6B6B' },
  human:      { x: 470, y: 300, label: 'Human',      sub: 'approval',       color: '#34D399' },
  answer:     { x: 592, y: 180, label: 'Response',   sub: 'cited · logged', color: '#00FFB2' },
};

export const EDGES: [NodeId, NodeId][] = [
  ['user', 'supervisor'],
  ['supervisor', 'retriever'], ['supervisor', 'tools'], ['supervisor', 'analyst'],
  ['retriever', 'guard'], ['tools', 'guard'], ['analyst', 'guard'],
  ['guard', 'human'], ['guard', 'answer'], ['human', 'answer'],
];

export const KIND_COLOR: Record<StepKind, string> = {
  input: '#9494B0', plan: '#00FFB2', route: '#00FFB2', tool: '#FFB800', retrieve: '#00D4FF',
  reason: '#A78BFA', guard: '#FF6B6B', human: '#34D399', output: '#00FFB2',
};

export const scenarios: Scenario[] = [
  {
    id: 'loan', label: 'Loan triage', domain: 'Fintech · Lending',
    patterns: ['Supervisor routing', 'Tool calling', 'Hybrid RAG', 'ML scoring', 'Human-in-the-loop'],
    steps: [
      { node: 'user', kind: 'input', text: 'Assess SME loan A-1042 · 850,000 ETB · 24 months', ms: 0, tok: 0 },
      { node: 'supervisor', kind: 'plan', text: 'plan: cash-flow → bureau → policy → risk score', ms: 640, tok: 412 },
      { node: 'tools', kind: 'tool', text: 'bank_statements.fetch(applicant="A-1042", months=12)', result: '12 statements · avg inflow 214k ETB/mo', ms: 182, tok: 96 },
      { node: 'tools', kind: 'tool', text: 'credit_bureau.lookup(tin="•••4471")', result: '2 prior facilities · 0 defaults', ms: 240, tok: 88 },
      { node: 'retriever', kind: 'retrieve', text: 'policy.search("SME unsecured limit")', result: '24 candidates → rerank top-3 · Lending Policy §4.2', ms: 310, tok: 1240 },
      { node: 'analyst', kind: 'reason', text: 'risk_model.score(features=37) + rationale', result: 'PD 4.1% · risk band B+', ms: 520, tok: 860 },
      { node: 'guard', kind: 'guard', text: 'rule: amount > auto-approval limit (500k)', result: 'interrupt() → escalate to credit officer', ms: 12, tok: 0 },
      { node: 'human', kind: 'human', text: 'credit officer reviews evidence pack', result: 'approved · condition: 20% collateral', ms: 0, tok: 0 },
      { node: 'answer', kind: 'output', text: 'decision letter drafted with citations', result: 'audit trail persisted · checkpoint saved', ms: 380, tok: 540 },
    ],
  },
  {
    id: 'rag', label: 'Policy Q&A', domain: 'Enterprise knowledge',
    patterns: ['Intent routing', 'BM25 + vector search', 'Cross-encoder rerank', 'Faithfulness eval'],
    steps: [
      { node: 'user', kind: 'input', text: 'Can branches waive the account-opening fee for diaspora customers?', ms: 0, tok: 0 },
      { node: 'supervisor', kind: 'route', text: 'intent = knowledge question → retriever', ms: 210, tok: 180 },
      { node: 'retriever', kind: 'retrieve', text: 'hybrid_search(bm25 + vector, k=24)', result: '24 chunks from 6 documents', ms: 140, tok: 320 },
      { node: 'retriever', kind: 'retrieve', text: 'rerank(cross_encoder, top_n=4)', result: 'kept: Fee Schedule §3 · Diaspora Circular 07', ms: 95, tok: 0 },
      { node: 'analyst', kind: 'reason', text: 'draft answer grounded ONLY in top-4 chunks', result: 'answer + 3 inline citations', ms: 880, tok: 1460 },
      { node: 'guard', kind: 'guard', text: 'faithfulness_check(claims vs. sources) + PII scan', result: '3/3 claims supported ✓ · no PII', ms: 260, tok: 410 },
      { node: 'answer', kind: 'output', text: 'answer returned with source links', result: 'latency budget met · trace logged', ms: 40, tok: 0 },
    ],
  },
  {
    id: 'dispatch', label: 'Dispatch incident', domain: 'Logistics ops',
    patterns: ['Planner–executor', 'Live API tools', 'Policy guardrail', 'Interrupt & resume'],
    steps: [
      { node: 'user', kind: 'input', text: 'Trip T-889: driver 40 min late, rider waiting', ms: 0, tok: 0 },
      { node: 'supervisor', kind: 'plan', text: 'plan: confirm status → recompute ETA → remedy', ms: 520, tok: 350 },
      { node: 'tools', kind: 'tool', text: 'trips.get("T-889")', result: 'driver 6.2 mi away · incident on route', ms: 120, tok: 70 },
      { node: 'tools', kind: 'tool', text: 'eta.recompute(trip="T-889")', result: 'ETA 18 min · alternate driver 9 min away', ms: 210, tok: 64 },
      { node: 'analyst', kind: 'reason', text: 'compare: wait vs. reassign vs. credit', result: 'recommend reassign + $15 ride credit', ms: 610, tok: 720 },
      { node: 'guard', kind: 'guard', text: 'policy: credits > $10 need dispatcher approval', result: 'interrupt() → dispatcher', ms: 8, tok: 0 },
      { node: 'human', kind: 'human', text: 'dispatcher reviews recommendation', result: 'approved', ms: 0, tok: 0 },
      { node: 'answer', kind: 'output', text: 'reassign driver · notify rider (push + SMS)', result: 'state checkpointed · incident closed', ms: 300, tok: 210 },
    ],
  },
];
