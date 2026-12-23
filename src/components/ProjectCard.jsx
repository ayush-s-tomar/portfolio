import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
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
  return (
    <motion.article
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
        {project.caseStudy && (
          <details className="mt-4">
            <summary className="cursor-pointer font-mono text-xs text-[var(--mint)] hover:opacity-80">
              read the debugging story
            </summary>
            <div className="mt-3 pl-3 border-l border-[var(--glass-border)] space-y-3">
              {project.caseStudy.split('\n\n').map((para, i) => (
                <p key={i} className="text-xs text-[var(--ink-muted)] leading-relaxed">{para}</p>
              ))}
            </div>
          </details>
        )}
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
    </motion.article>
  );
}
