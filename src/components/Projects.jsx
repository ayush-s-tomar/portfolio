import { motion } from 'framer-motion';
import { projects } from '../data';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const flagship = projects.filter((p) => p.status === 'live');
  const secondary = projects.filter((p) => p.status === 'secondary');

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

      <div className="grid md:grid-cols-2 gap-5">
        {flagship.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>

      <p className="eyebrow mt-16">More work</p>
      <div className="grid md:grid-cols-2 gap-5">
        {secondary.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
