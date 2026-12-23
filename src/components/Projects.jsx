import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { projects } from '../data';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const flagship = projects.filter((p) => p.status === 'live');
  const secondary = projects.filter((p) => p.status === 'secondary');
  const filters = ['All', 'AI Agents', 'RAG', 'LLM Evaluation', 'Fine-tuning', 'MCP', 'Production Systems'];
  const matches = (project) => filter === 'All' || project.categories?.includes(filter);
  const visibleFlagship = flagship.filter(matches);
  const visibleSecondary = secondary.filter(matches);

  const renderCards = (items) => (
    <div className="grid md:grid-cols-2 gap-5">
      <AnimatePresence mode="popLayout">
        {items.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </AnimatePresence>
    </div>
  );

  return (
    <section id="work" className="relative py-28 px-6 max-w-6xl mx-auto">
      <p className="eyebrow">Work</p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="font-display font-semibold text-4xl md:text-5xl mb-14 tracking-tight"
      >
        Shipped, not just prototyped.
      </motion.h2>

      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter projects by category">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={`rounded-full border px-3 py-1.5 font-mono text-xs transition-colors ${filter === item ? 'border-[var(--mint)] bg-[var(--mint)] text-[var(--bg)]' : 'border-[var(--glass-border)] text-[var(--ink-muted)] hover:border-[var(--mint)]/60 hover:text-[var(--ink)]'}`}
          >
            {item}
          </button>
        ))}
      </div>

      {visibleFlagship.length > 0 && renderCards(visibleFlagship)}

      {visibleSecondary.length > 0 && <p className="eyebrow mt-16">More work</p>}
      {visibleSecondary.length > 0 && renderCards(visibleSecondary)}
      {visibleFlagship.length === 0 && visibleSecondary.length === 0 && (
        <p className="rounded-2xl border border-dashed border-[var(--glass-border)] p-8 text-sm text-[var(--ink-muted)]">No projects in this category yet. Try another filter.</p>
      )}
    </section>
  );
}
