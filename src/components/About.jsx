import { motion } from 'framer-motion';
import { results } from '../results';

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-[1fr_1.4fr] gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="eyebrow">About</p>
          <h2 className="font-display font-semibold text-4xl tracking-tight">
            From coursework to production.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="space-y-5 text-[var(--ink-muted)] leading-relaxed text-lg"
        >
          <p>
            I'm a final-year B.Tech IT student at MITS Gwalior, graduating in 2027.
            Most of what I know about building AI systems came from shipping: each
            project went from an idea to a live URL, and most of the lessons came
            from what broke on the way.
          </p>
          <p>
            My focus is <span className="text-[var(--ink)]">multi-agent orchestration</span>,
            LangGraph and CrewAI systems that research, score and act, paired with{' '}
            <span className="text-[var(--ink)]">RAG pipelines</span> that hold up on
            real documents, not clean demo PDFs. I measure what I build: I wrote an
            LLM-judge eval for AskMyDocs, found a bug in the judge itself, and report
            its run-to-run noise (about {results.rag.runToRunNoise} point) next to the score.
          </p>
          <p>
            Currently freelancing on multi-agent systems and RAG builds while
            looking for a full-time AI Engineer / GenAI Developer role.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
