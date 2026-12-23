import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import ShippingLog from './components/ShippingLog';
import Evidence from './components/Evidence';
import PipelineExplorer from './components/PipelineExplorer';
import Terminal from './components/Terminal';
import Brief from './components/Brief';
import ProofStrip from './components/ProofStrip';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ScrollProgress from './components/ScrollProgress';
import CommandPalette from './components/CommandPalette';
import AmbientBackdrop from './components/AmbientBackdrop';
import RecruiterMode from './components/RecruiterMode';

export default function App() {
  const [recruiterMode, setRecruiterMode] = useState(false);

  useEffect(() => {
    if (!recruiterMode) return undefined;
    const frame = requestAnimationFrame(() => {
      document.getElementById('recruiter-summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [recruiterMode]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <AmbientBackdrop />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--bg)]"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <CommandPalette />
        <Nav recruiterMode={recruiterMode} onRecruiterModeChange={setRecruiterMode} />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <AnimatePresence>{recruiterMode && <RecruiterMode />}</AnimatePresence>
          <ProofStrip />
          <Projects />
          <Evidence />
          <PipelineExplorer />
          <ShippingLog />
          <Terminal />
          <About />
          <Skills />
          <Brief />
          <Contact />
        </main>
        <Analytics />
      </div>
    </MotionConfig>
  );
}
