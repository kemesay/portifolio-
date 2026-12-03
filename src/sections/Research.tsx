import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Study {
  tag: string;
  period: string;
  org: string;
  title: string;
  question: string;
  method: string;
  outcome: string;
  color: string;
  status: 'Completed' | 'In production' | 'Ongoing';
}

const studies: Study[] = [
  {
    tag: 'Computer Vision', period: '2021', org: 'Ethiopian Space Science & Technology Institute',
    title: 'Cloud Removal in Satellite Imagery with Denoising Autoencoders',
    question: 'Can usable ground signal be recovered from cloud-covered satellite tiles?',
    method: 'Denoising autoencoder trained on cloudy and clear tiles, with a large-scale imagery preprocessing pipeline.',
    outcome: 'Cleaner imagery and high cloud-detection accuracy for downstream geospatial analysis.',
    color: '#A78BFA', status: 'Completed',
  },
  {
    tag: 'Applied ML · Fintech', period: '2022 — Present', org: 'Cooperative Bank of Oromia',
    title: 'Multi-Source Credit Scoring for Thin-File Borrowers',
    question: 'How do you score applicants who have little or no formal credit history?',
    method: 'Feature engineering across 10+ source types: bureau records, bank statements, LCs, audited financials and agricultural data.',
    outcome: 'Production scoring engines (Michu Kiyya, Mizan, RBF) that drive automated lending decisions.',
    color: '#00FFB2', status: 'In production',
  },
  {
    tag: 'LLMs · Agents', period: 'Ongoing', org: 'Enterprise & consulting work',
    title: 'Reliable Multi-Agent Workflows with Human-in-the-Loop',
    question: 'Where should agents act on their own, and where must a human keep control?',
    method: 'LangGraph and CrewAI orchestration over RAG retrieval, with explicit human checkpoints and evaluation loops.',
    outcome: 'Document and decision-support workflows running in production.',
    color: '#00D4FF', status: 'Ongoing',
  },
];

const interests = [
  'Trustworthy LLMs for regulated finance: grounding, evaluation and guardrails',
  'Agentic systems with human-in-the-loop control',
  'Credit-risk modelling with alternative and agricultural data',
  'NLP for low-resource Ethiopian languages',
  'Efficient on-prem and local LLM inference',
  'Computer vision for earth observation',
];

export default function Research() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.rs-left > *', { opacity: 0, x: -30 }, {
        opacity: 1, x: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
      gsap.fromTo('.rs-card', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.rs-cards', start: 'top 80%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="research" className="py-32 px-6 relative overflow-hidden grid-bg">
      <div className="absolute -right-40 top-1/3 w-[500px] h-[500px] rounded-full bg-[#A78BFA]/5 blur-[140px] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <div className="section-label"><span>07 — Research</span><div /></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: thesis + interests */}
          <div className="rs-left lg:col-span-5">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-theme-primary leading-[1.05] mb-6">
              Research that<br /><span className="text-gradient">survives contact</span><br />with production.
            </h2>
            <p className="prose-body mb-8">
              I work as a researcher first: I ask what's actually true about the data, set a baseline, and measure. Then I engineer the result into something users depend on.
            </p>

            <div className="card-glass rounded-2xl p-6 border border-theme">
              <p className="prose-caption mb-4">Current research interests</p>
              <ul className="space-y-3">
                {interests.map((t, i) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="font-mono text-xs mt-1.5 text-accent-et">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-body text-base md:text-lg text-theme-secondary leading-snug">{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {['Hypothesis-driven', 'Baseline-first', 'Reproducible', 'Measured in production'].map(t => (
                <span key={t} className="skill-pill">{t}</span>
              ))}
            </div>
          </div>

          {/* Right: studies */}
          <div className="rs-cards lg:col-span-7 space-y-5">
            {studies.map(st => (
              <article key={st.title} className="rs-card card-glass rounded-2xl p-6 lg:p-7 border card-hover" style={{ borderColor: `${st.color}25` }}>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: `${st.color}15`, color: st.color }}>{st.tag}</span>
                    <span className="font-mono text-xs text-theme-muted">{st.period}</span>
                  </div>
                  <span className="flex items-center gap-1.5 font-mono text-xs status-live">
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />{st.status}
                  </span>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-extrabold text-theme-primary leading-snug">{st.title}</h3>
                <p className="font-mono text-sm text-theme-muted mt-1 mb-5">{st.org}</p>

                <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { k: 'Question', v: st.question },
                    { k: 'Method', v: st.method },
                    { k: 'Outcome', v: st.outcome },
                  ].map(row => (
                    <div key={row.k} className="rounded-xl p-4 border border-theme" style={{ background: 'var(--chip-bg)' }}>
                      <dt className="font-mono text-xs uppercase tracking-[0.18em] mb-2" style={{ color: st.color }}>{row.k}</dt>
                      <dd className="font-body text-sm md:text-base text-theme-secondary leading-relaxed">{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
