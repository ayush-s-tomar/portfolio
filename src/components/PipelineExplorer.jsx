import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { results } from '../results';

// Every stage mirrors the AskMyDocs repo README (Engineering decisions + Eval sections).
const stages = [
  {
    id: 'chunk',
    label: 'Chunk',
    title: 'Chunking',
    does: 'Splits uploaded documents into pieces the retriever can match against a question.',
    problem: 'Chunk boundaries could land mid-sentence or mid-word, so a chunk could open halfway through a word.',
    fix: 'Rebuilt it sentence-aware (about 800 characters, 150 overlap), with overlap that snaps to a word boundary. Oversized text is split at whitespace or hard-cut, never truncated.',
    outcome: 'A regression test pins the word-boundary behaviour.',
  },
  {
    id: 'embed',
    label: 'Embed',
    title: 'Embedding',
    does: 'Turns chunks and questions into vectors (Cohere embed-english-light-v3.0, 384 dimensions, stored in Supabase pgvector).',
    problem:
      'Chunks were stored at about 800 characters but only the first 512 were embedded, so the back of every chunk was invisible to search. Questions were also embedded as search_document instead of search_query.',
    fix: 'The embed limit now exceeds chunk size, and questions use search_query, because Cohere\'s model is asymmetric by design.',
    outcome: 'Both bugs were invisible in normal use. They only showed up once retrieval quality was actually measured.',
  },
  {
    id: 'retrieve',
    label: 'Retrieve',
    title: 'Retrieval',
    does: 'Finds the best chunks for a question and keeps follow-ups in context.',
    problem:
      'The full-text half used websearch_to_tsquery, which ANDs every term. For a natural-language question that matches nothing, so hybrid search silently became vector-only. The similarity percentage on each source card was also a rank-based fusion score, not real similarity.',
    fix: 'The full-text leg now ORs the query terms, source cards show real cosine similarity, and 20 candidates from each leg are fused with reciprocal rank fusion (k = 60), top 5 returned. The last 6 messages are kept for follow-ups.',
    outcome: 'Retrieval is genuinely hybrid now, and the number on screen means what it says.',
  },
  {
    id: 'answer',
    label: 'Answer',
    title: 'Answering',
    does: 'Answers only from retrieved context, cites the exact source chunk, and declines when the document does not cover it.',
    problem:
      'On hard questions the reasoning model silently returned empty answers. max_tokens did not account for its hidden reasoning tokens, and no error was thrown.',
    fix: 'Found only by logging finish_reason on every call. The eval retries once with a larger budget, and chat tells the user when a response is empty or cut off.',
    outcome: 'A silent failure that no error would ever have surfaced.',
  },
  {
    id: 'judge',
    label: 'Judge',
    title: 'Evaluation',
    does: `An LLM judge scores each answer 0 to 10 across ${results.rag.questions} questions, and deterministic checks run without any LLM.`,
    problem: 'The judge saw a truncated slice of the context, so it penalised correct answers as unsupported.',
    fix: 'The judge now sees exactly what the answerer saw, and a lazy "not found" only scores high on the deliberate grounding probe.',
    outcome: `The eval is a public dashboard anyone can run. Scores vary about ${results.rag.runToRunNoise} point between identical runs, so I read it as a band, not a benchmark.`,
  },
];

export default function PipelineExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const stage = stages[active];

  const onKeyDown = (e) => {
    let next = null;
    if (e.key === 'ArrowRight') next = (active + 1) % stages.length;
    if (e.key === 'ArrowLeft') next = (active - 1 + stages.length) % stages.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = stages.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="pipeline" className="relative py-28 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 max-w-2xl"
      >
        <p className="eyebrow">Pipeline</p>
        <h2 className="font-display font-semibold text-4xl md:text-5xl tracking-tight mb-4">
          Where it broke, stage by stage.
        </h2>
        <p className="text-[var(--ink-muted)] leading-relaxed">
          A RAG system is a pipeline, and every stage hid a bug I only found by measuring.
          Click through AskMyDocs and see what broke, how I found it, and what changed.
        </p>
      </motion.div>

      <div role="tablist" aria-label="AskMyDocs pipeline stages" onKeyDown={onKeyDown} className="flex flex-wrap items-center gap-2">
        {stages.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2">
            <button
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={'tab-' + s.id}
              aria-selected={i === active}
              aria-controls="pipeline-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={
                'rounded-full px-4 py-2 font-mono text-sm border transition-colors ' +
                (i === active
                  ? 'border-[var(--mint)] text-[var(--mint)] bg-white/5'
                  : 'border-[var(--glass-border)] text-[var(--ink-muted)] hover:text-[var(--ink)]')
              }
            >
              <span>0{i + 1}</span> {s.label}
            </button>
            {i < stages.length - 1 && <ArrowRight size={14} aria-hidden="true" className="text-[var(--ink-muted)]" />}
          </div>
        ))}
      </div>

      <motion.div
        key={stage.id}
        id="pipeline-panel"
        role="tabpanel"
        aria-labelledby={'tab-' + stage.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="glass rounded-2xl p-6 md:p-8 mt-6 grid gap-8 md:grid-cols-[1fr_2fr]"
      >
        <div>
          <h3 className="font-display text-2xl font-semibold mb-2">{stage.title}</h3>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{stage.does}</p>
        </div>
        <dl className="space-y-5">
          <div>
            <dt className="font-mono text-xs text-[var(--amber)] mb-1">what broke</dt>
            <dd className="text-sm leading-relaxed">{stage.problem}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[var(--ink-muted)] mb-1">the fix</dt>
            <dd className="text-sm leading-relaxed">{stage.fix}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[var(--mint)] mb-1">result</dt>
            <dd className="text-sm leading-relaxed">{stage.outcome}</dd>
          </div>
        </dl>
      </motion.div>

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[var(--ink-muted)]">
        <a href="https://github.com/ayush-s-tomar/intellect-docs-ai" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-2 hover:text-[var(--mint)] transition-colors">
          <ExternalLink size={13} /> AskMyDocs repo
        </a>
        <a href="https://intellect-docs-ai.vercel.app/eval" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-2 hover:text-[var(--mint)] transition-colors">
          <ExternalLink size={13} /> live eval dashboard
        </a>
      </div>
    </section>
  );
}
