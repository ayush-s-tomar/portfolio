import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { projects } from '../data';

const highlights = projects.filter((project) => ['askmydocs', 'salesagent', 'resume-screener'].includes(project.id));

export default function RecruiterMode() {
  return (
    <motion.section
      id="recruiter-summary"
      initial={{ opacity: 0, height: 0, y: -12 }}
      animate={{ opacity: 1, height: 'auto', y: 0 }}
      exit={{ opacity: 0, height: 0, y: -12 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative z-20 border-y border-[var(--mint)]/20 bg-[var(--mint)]/[0.035]"
      aria-label="Recruiter summary"
    >
      <div className="max-w-6xl mx-auto px-6 py-8 md:py-10">
        <div className="flex flex-wrap items-start justify-between gap-5 mb-7">
          <div>
            <p className="eyebrow !text-[var(--mint)]">Recruiter view · 60-second summary</p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">An AI engineer who measures what ships.</h2>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-[var(--bg)]">
              <FileText size={14} /> resume
            </a>
            <a href="mailto:ayushsinghtomar22@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] px-4 py-2 hover:border-[var(--mint)] transition-colors">
              <Mail size={14} /> contact
            </a>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <p className="font-mono text-xs text-[var(--ink-muted)] mb-1">target</p>
              <p className="text-sm">AI Engineer · GenAI Developer · Agentic AI / LLM evaluation</p>
            </div>
            <div>
              <p className="font-mono text-xs text-[var(--ink-muted)] mb-1">availability</p>
              <p className="text-sm">Internships and full-time roles · Graduating July 2027 · Gwalior, India</p>
            </div>
            <div>
              <p className="font-mono text-xs text-[var(--ink-muted)] mb-1">core strengths</p>
              <p className="text-sm">Python, LangGraph, FastAPI, RAG, LoRA/PEFT, LLM-as-judge evals</p>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs text-[var(--ink-muted)] mb-3">best three projects</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {highlights.map((project) => (
                <a key={project.id} href={`#project-${project.id}`} className="group rounded-xl border border-[var(--glass-border)] bg-[var(--glass)] p-4 hover:border-[var(--mint)]/50 transition-colors">
                  <span className="font-display font-semibold text-sm">{project.name}</span>
                  <span className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                    {project.metric.value} {project.metric.label}
                    <ArrowUpRight size={13} className="text-[var(--mint)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
