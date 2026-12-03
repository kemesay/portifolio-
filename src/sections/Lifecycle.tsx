import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Step {
  n: string;
  title: string;
  verb: string;
  color: string;
  desc: string;
  deliver: string[];
  tools: string[];
  proof: string;
}

const steps: Step[] = [
  {
    n: '01', title: 'Research', verb: 'Frame & validate', color: '#A78BFA',
    desc: 'Turn a fuzzy business question into a testable hypothesis: literature review, data audits, baselines and an evaluation plan before any production code.',
    deliver: ['Problem framing & success metrics', 'Data feasibility audit', 'Baselines & experiment design'],
    tools: ['Python', 'Jupyter', 'PyTorch', 'TensorFlow', 'Pandas'],
    proof: 'Satellite cloud-removal research · credit-risk feature studies',
  },
  {
    n: '02', title: 'Model', verb: 'Train & evaluate', color: '#00FFB2',
    desc: 'Classical ML, deep learning and LLM / RAG / multi-agent systems, each measured against a baseline and stress-tested before it reaches users.',
    deliver: ['Feature pipelines', 'ML & deep-learning models', 'RAG + agent orchestration with evals'],
    tools: ['scikit-learn', 'TensorFlow', 'LangGraph', 'CrewAI', 'Vector DBs', 'Ollama'],
    proof: 'Michu Kiyya · Michu Mizan · RBF credit-scoring engines',
  },
  {
    n: '03', title: 'Backend', verb: 'Serve & scale', color: '#00D4FF',
    desc: 'APIs, microservices and data pipelines that put models and products behind real SLAs: auth, payments, reconciliation and observability.',
    deliver: ['REST APIs & microservices', 'Model serving', 'Payments, reconciliation & ETL'],
    tools: ['FastAPI', 'Spring Boot', 'Node.js', 'PostgreSQL', 'Kafka', 'Docker'],
    proof: 'Banking-switch reconciliation · ODA platform APIs',
  },
  {
    n: '04', title: 'Web & Mobile', verb: 'Build the product', color: '#FFB800',
    desc: 'React dashboards and Flutter apps for iOS and Android: the screens customers and operators actually use, wired end-to-end to the backend.',
    deliver: ['React web apps & dashboards', 'Flutter iOS + Android apps', 'Chatbots (Telegram)'],
    tools: ['React', 'TypeScript', 'Flutter', 'Dart', 'Tailwind'],
    proof: 'Souqpass lending app · ODA Transportation apps',
  },
  {
    n: '05', title: 'Ship', verb: 'Release & operate', color: '#FF6B6B',
    desc: 'CI/CD, store submissions, monitoring and iteration. Work is done when it is live and holding up under real traffic.',
    deliver: ['App Store & Google Play releases', 'CI/CD & containerized deploys', 'Monitoring & iteration'],
    tools: ['CI/CD', 'App Store Connect', 'Google Play Console', 'Linux', 'Git'],
    proof: 'Live on the web, App Store & Google Play',
  },
];

const CYCLE_MS = 5200;

export default function Lifecycle() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.lc-step', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, stagger: 0.09, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.lc-rail', start: 'top 80%' },
      });
      ScrollTrigger.create({
        trigger: ref.current, start: 'top 70%', end: 'bottom 30%',
        onToggle: self => setInView(self.isActive),
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  // Auto-advance while visible, until the visitor takes control.
  useEffect(() => {
    if (!auto || !inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setActive(a => (a + 1) % steps.length), CYCLE_MS);
    return () => clearTimeout(t);
  }, [active, auto, inView]);

  useEffect(() => {
    gsap.fromTo('.lc-detail', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' });
  }, [active]);

  const pick = (i: number) => { setAuto(false); setActive(i); };
  const s = steps[active];

  return (
    <section ref={ref} id="lifecycle" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="section-label"><span>03 — How I Ship</span><div /></div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-theme-primary leading-[1.05]">
            One engineer,<br /><span className="text-gradient">the whole lifecycle.</span>
          </h2>
          <p className="prose-body max-w-md">
            Most teams hand work off five times between research and release. I cover every stage myself, so nothing gets lost between them.
          </p>
        </div>

        {/* Rail */}
        <div className="lc-rail relative mb-8">
          <div className="hidden md:block absolute left-0 right-0 top-7 h-px" style={{ background: 'var(--section-line)' }} />
          <div
            className="hidden md:block absolute left-0 top-7 h-px transition-all duration-700 ease-out"
            style={{ width: `${(active / (steps.length - 1)) * 100}%`, background: `linear-gradient(90deg, ${steps[0].color}, ${s.color})`, boxShadow: `0 0 10px ${s.color}` }}
          />
          <div className="grid grid-cols-5 gap-2 md:gap-4 relative" role="tablist" aria-label="Delivery lifecycle">
            {steps.map((st, i) => {
              const on = i === active;
              const done = i < active;
              return (
                <button
                  key={st.n}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pick(i)}
                  className="lc-step group flex flex-col items-center text-center gap-3"
                >
                  <span
                    className="relative w-14 h-14 rounded-2xl flex items-center justify-center font-mono text-sm font-semibold border transition-all duration-500"
                    style={{
                      color: on || done ? st.color : 'var(--text-muted)',
                      borderColor: on ? st.color : done ? `${st.color}60` : 'var(--border-strong)',
                      background: on ? `${st.color}18` : 'var(--bg-primary)',
                      boxShadow: on ? `0 0 28px ${st.color}45` : 'none',
                      transform: on ? 'scale(1.08)' : 'none',
                    }}
                  >
                    {st.n}
                  </span>
                  <span className={`font-display text-sm md:text-lg font-bold transition-colors ${on ? 'text-theme-primary' : 'text-theme-muted group-hover:text-theme-secondary'}`}>
                    {st.title}
                  </span>
                  <span className="hidden md:block font-mono text-xs text-theme-muted">{st.verb}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail */}
        <div className="lc-detail card-glass rounded-2xl border overflow-hidden" style={{ borderColor: `${s.color}30` }} role="tabpanel">
          <div className="h-0.5 w-full" style={{ background: 'var(--section-line)' }}>
            {auto && inView && (
              <div key={active} className="lc-progress h-full" style={{ background: s.color, animationDuration: `${CYCLE_MS}ms` }} />
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 p-6 lg:p-10">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-sm font-semibold" style={{ color: s.color }}>{s.n} / 05</span>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-theme-muted">{s.verb}</span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold text-theme-primary mb-4">{s.title}</h3>
              <p className="font-body text-lg md:text-xl text-theme-secondary leading-relaxed mb-6">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.tools.map(t => (
                  <span key={t} className="font-mono text-sm px-3 py-1.5 rounded-lg border"
                    style={{ borderColor: `${s.color}35`, color: s.color, background: `${s.color}10` }}>{t}</span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2 flex flex-col gap-5">
              <div>
                <p className="prose-caption mb-3">What you get</p>
                <ul className="space-y-2.5">
                  {s.deliver.map(d => (
                    <li key={d} className="flex items-start gap-3 font-body text-base md:text-lg text-theme-secondary">
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: s.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" /></svg>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto rounded-xl p-4 border border-theme" style={{ background: 'var(--chip-bg)' }}>
                <p className="prose-caption mb-1.5">Proof in production</p>
                <p className="font-display text-base font-semibold text-theme-primary">{s.proof}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
