import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, animate, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import GithubIcon from './GithubIcon';

function parseMetric(value) {
  const m = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  return { target: parseFloat(m[1]), decimals: (m[1].split('.')[1] || '').length, suffix: m[2] };
}

function AnimatedMetric({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const parsed = parseMetric(value);
  const [display, setDisplay] = useState(parsed ? parsed.target : 0);

  useEffect(() => {
    const p = parseMetric(value);
    if (!inView || !p || reduce) return undefined;
    setDisplay(0);
    const controls = animate(0, p.target, { duration: 1, ease: 'easeOut', onUpdate: setDisplay });
    return () => controls.stop();
  }, [inView, reduce, value]);

  if (!parsed) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(parsed.decimals)}
      {parsed.suffix}
    </span>
  );
}

const link = 'inline-flex items-center gap-1.5 text-[var(--ink-muted)] hover:text-[var(--mint)] transition-colors';

export default function ProjectCard({ project, index }) {
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);

  useEffect(() => {
    if (!caseStudyOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setCaseStudyOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [caseStudyOpen]);

  return (
    <motion.article
      id={`project-${project.id}`}
      data-card="flat"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.06, ease: 'easeOut' }}
      className="project-card rounded-2xl glass p-6 flex flex-col justify-between min-h-[300px] hover:border-white/25 transition-colors"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <p className="font-mono text-xs text-[var(--mint)] mb-1">{project.tag}</p>
            <h3 className="font-display font-semibold text-2xl">{project.name}</h3>
          </div>
          <div className="text-right shrink-0">
            <p className="font-display text-lg font-semibold">
              <AnimatedMetric value={project.metric.value} />
            </p>
            <p className="font-mono text-[10px] text-[var(--ink-muted)]">{project.metric.label}</p>
          </div>
        </div>
        <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-3">{project.blurb}</p>
        <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{project.detail}</p>
        <button type="button" onClick={() => setCaseStudyOpen(true)} className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--mint)] hover:opacity-80">
          open case study <ArrowUpRight size={13} />
        </button>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.map((s) => (
            <span key={s} className="font-mono text-[11px] px-2 py-1 rounded-md border border-white/10 text-[var(--ink-muted)]">
              {s}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 font-mono text-xs">
          <a href={project.links.github} target="_blank" rel="noreferrer" className={link}>
            <GithubIcon size={14} /> code
          </a>
          {project.links.demo && project.links.demo !== '#' && (
            <a href={project.links.demo} target="_blank" rel="noreferrer" className={link}>
              <ExternalLink size={14} /> live demo
            </a>
          )}
        </div>
      </div>

      <AnimatePresence>
        {caseStudyOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setCaseStudyOpen(false); }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`case-study-${project.id}`}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--glass-border)] bg-[var(--bg-soft)] p-6 md:p-10 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="eyebrow !text-[var(--mint)]">Case study · {project.tag}</p>
                  <h2 id={`case-study-${project.id}`} className="font-display text-3xl font-semibold tracking-tight">{project.name}</h2>
                </div>
                <button type="button" aria-label="Close case study" onClick={() => setCaseStudyOpen(false)} className="rounded-full border border-[var(--glass-border)] p-2 text-[var(--ink-muted)] hover:text-[var(--ink)]">
                  <X size={18} />
                </button>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                <div>
                  <p className="font-mono text-xs text-[var(--mint)] mb-2">01 · problem</p>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{project.blurb}</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[var(--mint)] mb-2">02 · approach</p>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{project.detail}</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[var(--mint)] mb-2">03 · result</p>
                  <p className="font-display text-2xl font-semibold">{project.metric.value}</p>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{project.metric.label}</p>
                </div>
              </div>
              {project.caseStudy && (
                <div className="mt-8 border-t border-[var(--glass-border)] pt-6">
                  <p className="font-mono text-xs text-[var(--mint)] mb-3">what changed</p>
                  <div className="space-y-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {project.caseStudy.split('\n\n').map((para) => <p key={para}>{para}</p>)}
                  </div>
                </div>
              )}
              <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs">
                <a href={project.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] px-4 py-2 hover:border-[var(--mint)] transition-colors">code <ArrowUpRight size={13} /></a>
                {project.links.demo && project.links.demo !== '#' && <a href={project.links.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-[var(--bg)]">live demo <ArrowUpRight size={13} /></a>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
