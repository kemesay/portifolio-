import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Skill { n: string; lvl: number; }
interface Group { cat: string; color: string; icon: string; skills: Skill[]; }

const groups: Group[] = [
  { cat:'Agentic AI & LLM Systems', color:'#00FFB2', icon:'🤖', skills:[
    {n:'Multi-Agent Orchestration (LangGraph / CrewAI)',lvl:93},{n:'Tool / Function Calling & Integrations',lvl:92},
    {n:'RAG: Hybrid Retrieval & Reranking',lvl:90},{n:'Agent State, Memory & Human-in-the-Loop',lvl:88},
    {n:'LLM Evals, Guardrails & Observability',lvl:86},{n:'OpenAI / Claude / Local LLMs (Ollama)',lvl:92},
  ]},
  { cat:'AI/ML & Research', color:'#00D4FF', icon:'🧠', skills:[
    {n:'Machine Learning & Feature Engineering',lvl:90},{n:'Deep Learning (TensorFlow / PyTorch)',lvl:84},
    {n:'Computer Vision',lvl:82},{n:'Experiment Design & Evaluation',lvl:86},{n:'MLOps & Model Serving',lvl:80},
  ]},
  { cat:'Backend & Data Engineering', color:'#FFB800', icon:'🛠️', skills:[
    {n:'Python / FastAPI',lvl:95},{n:'Node.js',lvl:88},{n:'Spring Boot / Java',lvl:84},
    {n:'PostgreSQL / SQL',lvl:90},{n:'Microservices & REST APIs',lvl:90},{n:'ETL & Business Intelligence',lvl:88},
  ]},
  { cat:'Web, Mobile & Release', color:'#A78BFA', icon:'📱', skills:[
    {n:'Flutter / Dart (iOS + Android)',lvl:90},{n:'React / TypeScript',lvl:84},{n:'App Store & Google Play Releases',lvl:88},
    {n:'Docker & CI/CD',lvl:84},{n:'Payments Integration (Square)',lvl:82},
  ]},
];

const tools = ['Python','PyTorch','TensorFlow','scikit-learn','LangGraph','CrewAI','Ollama','OpenAI API','Claude',
  'FastAPI','Spring Boot','Node.js','PostgreSQL','Kafka','Spark','Hadoop','React','TypeScript','Flutter','Dart',
  'Docker','CI/CD','Git','Linux','App Store Connect','Google Play Console','Cursor','Claude Code'];

const tier = (lvl: number) => (lvl >= 90 ? 'Expert' : lvl >= 84 ? 'Advanced' : 'Proficient');

export default function Skills() {
  const ref = useRef<HTMLElement>(null);

  useEffect(()=>{
    const ctx = gsap.context(()=>{
      gsap.fromTo('.sk-group',{opacity:0,y:40},{opacity:1,y:0,stagger:0.12,duration:0.8,ease:'power3.out',
        scrollTrigger:{trigger:'.sk-grid',start:'top 75%'}});
      document.querySelectorAll<HTMLElement>('.sk-bar').forEach(bar=>{
        const w = bar.getAttribute('data-w')!;
        gsap.fromTo(bar,{width:'0%'},{width:`${w}%`,duration:1.2,ease:'power3.out',
          scrollTrigger:{trigger:bar,start:'top 92%'}});
      });
    },ref);
    return ()=>ctx.revert();
  },[]);

  return (
    <section ref={ref} id="skills" className="py-32 px-6 relative bg-section">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00FFB2]/18 to-transparent"/>
      <div className="max-w-7xl mx-auto">
        <div className="section-label"><span>04 — Skills</span><div/></div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-theme-primary leading-tight">
            Technical <span className="text-gradient">Expertise</span>
          </h2>
          <p className="prose-body max-w-md">Research depth in AI/ML, backend engineering underneath it, and full-stack web and mobile on top, shipped on all three platforms.</p>
        </div>

        <div className="sk-grid grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {groups.map(g=>(
            <div key={g.cat} className="sk-group card-glass rounded-2xl p-6 border border-white/5 card-hover hover:border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                  style={{background:`${g.color}12`,border:`1px solid ${g.color}25`}}>
                  {g.icon}
                </div>
                <h3 className="font-display text-base font-bold" style={{color:g.color}}>{g.cat}</h3>
              </div>
              <div className="space-y-4">
                {g.skills.map(s=>(
                  <div key={s.n}>
                    <div className="flex justify-between mb-1.5">
                      <span className="font-body text-sm text-theme-secondary">{s.n}</span>
                      <span className="font-mono text-xs" style={{color:g.color}}>{tier(s.lvl)}</span>
                    </div>
                    <div className="h-0.5 bg-[#1a1a2e] rounded-full overflow-hidden">
                      <div className="sk-bar h-full rounded-full" data-w={s.lvl}
                        style={{width:'0%',background:`linear-gradient(90deg,${g.color}60,${g.color})`,boxShadow:`0 0 6px ${g.color}40`}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Agentic coding tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {[
            {tool:'Cursor',dur:'2 Years',col:'#00FFB2',desc:'Agent-assisted development: refactoring, architecture exploration, test generation and rapid prototyping across complex codebases.'},
            {tool:'Claude Code',dur:'1 Year',col:'#00D4FF',desc:'Agentic coding for production systems: multi-file changes, design reviews, AI workflow development and technical documentation.'},
          ].map(a=>(
            <div key={a.tool} className="card-glass rounded-xl p-5 border card-hover" style={{borderColor:`${a.col}18`}}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{background:a.col}}/>
                  <span className="font-display font-bold text-theme-primary">{a.tool}</span>
                  <span className="font-mono text-xs text-theme-muted">Agentic Coding</span>
                </div>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full border"
                  style={{color:a.col,borderColor:`${a.col}30`,background:`${a.col}08`}}>{a.dur}</span>
              </div>
              <p className="font-body text-sm text-theme-secondary leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>

        {/* Marquee */}
        <div>
          <p className="prose-caption mb-5">Full Tech Stack</p>
          <div className="overflow-hidden relative">
            <div className="absolute left-0 inset-y-0 w-16 bg-gradient-to-r from-[#0c0c18] to-transparent z-10 pointer-events-none"/>
            <div className="absolute right-0 inset-y-0 w-16 bg-gradient-to-l from-[#0c0c18] to-transparent z-10 pointer-events-none"/>
            <div className="marquee-track">
              {[...tools,...tools].map((t,i)=><span key={i} className="skill-pill mx-1.5 flex-shrink-0">{t}</span>)}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00FFB2]/18 to-transparent"/>
    </section>
  );
}
