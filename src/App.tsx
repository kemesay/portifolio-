import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Cursor  from './components/Cursor';
import Loader  from './components/Loader';
import Navbar  from './components/Navbar';
import Footer  from './components/Footer';
import CommandPalette from './components/CommandPalette';

import Hero     from './sections/Hero';
import About    from './sections/About';
import AgentLab from './sections/AgentLab';
import Lifecycle from './sections/Lifecycle';
import Skills   from './sections/Skills';
import Work     from './sections/Work';
import Projects from './sections/Projects';
import Research from './sections/Research';
import Contact  from './sections/Contact';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { document.body.style.overflow = 'hidden'; }, []);

  const onDone = () => {
    setLoaded(true);
    document.body.style.overflow = '';
    setTimeout(() => ScrollTrigger.refresh(), 100);
  };

  return (
    <div className="noise-overlay min-h-screen bg-app text-theme-primary">
      <Cursor />
      {!loaded && <Loader onComplete={onDone} />}
      {loaded && (
        <>
          <Navbar />
          <CommandPalette />
          <main>
            <Hero />
            <About />
            <AgentLab />
            <Lifecycle />
            <Skills />
            <Work />
            <Projects />
            <Research />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
