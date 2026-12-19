import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileText } from 'lucide-react';
import GithubIcon from './GithubIcon';
import AgentTrace from './AgentTrace';
import GraphBoundary from './GraphBoundary';

// Separate chunk, and only mounted once the browser is idle (never on data-saver),
// so the hero text and buttons always paint first.
const AgentGraph = lazy(() => import('./AgentGraph'));

function useIdleMount() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined;
    // Phones get the lightweight hero: the 3D graph is skipped below 768px.
    if (!window.matchMedia('(min-width: 768px)').matches) return undefined;
    const start = () => setReady(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 400);
    return () => clearTimeout(id);
  }, []);
  return ready;
}

export default function Hero() {
  const graphReady = useIdleMount();

  return (
    <section id="top" className="relative min-h-screen flex items-center grid-bg overflow-hidden">
      {graphReady && (
        <GraphBoundary>
          <Suspense fallback={null}>
            <AgentGraph />
          </Suspense>
        </GraphBoundary>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg)]/40 to-[var(--bg)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <AgentTrace />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-mono text-sm text-[var(--mint)] mb-5"
        >
          <span className="text-[var(--ink-muted)]">$</span> whoami
          <span className="inline-block w-2 h-4 bg-[var(--mint)] ml-1 align-middle motion-safe:animate-pulse" />
        </motion.p>

        {/* LCP element: rendered visible immediately, no entrance animation. */}
        <h1 className="font-display font-semibold text-5xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight max-w-4xl">
          I build AI agents<br />that <span className="text-gradient">actually ship.</span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mt-6 text-lg text-[var(--ink-muted)] max-w-xl leading-relaxed"
        >
          AI Agent &amp; RAG Developer from Gwalior, India. I design multi-agent
          systems and RAG pipelines with LangGraph, CrewAI, and FastAPI, test them
          with evals, then take them all the way to production.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--ink)] text-[var(--bg)] font-medium text-sm hover:scale-[1.03] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mint)]"
          >
            View projects <ArrowDown size={16} />
          </a>
          <a
            href="/resume.pdf"
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-sm font-mono hover:border-[var(--mint)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mint)]"
          >
            <FileText size={16} /> resume
          </a>
          <a
            href="https://github.com/ayush-s-tomar"
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-sm font-mono hover:border-[var(--violet)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mint)]"
          >
            <GithubIcon size={16} /> github
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-14 space-y-4"
        >
          <p className="inline-flex items-center gap-2.5 rounded-full glass px-4 py-1.5 font-mono text-xs text-[var(--ink)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--mint)] opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--mint)]" />
            </span>
            Open to full-time AI Engineer roles, graduating 2027
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-sm text-[var(--ink)] opacity-80">
            <span>RAG with a built-in LLM-judge eval</span>
            <span>LoRA fine-tune: 17.7% to 88.5% verdict accuracy</span>
            <span>NPTEL Elite, Top 5% (IIT Kanpur)</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}