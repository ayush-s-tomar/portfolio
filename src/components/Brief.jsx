import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, FileText, Mail } from 'lucide-react';
import { results } from '../results';

const EMAIL = 'ayushsinghtomar22@gmail.com';

const rows = [
  ['Target roles', 'AI Engineer, GenAI Developer, LLM evaluation / agentic AI'],
  ['Availability', 'Full-time from 2027 (final-year B.Tech IT, MITS Gwalior). Freelance work now.'],
  ['Location', 'Gwalior, India (UTC+05:30)'],
  ['Fastest in', 'Python, LangGraph, FastAPI, RAG, LoRA/PEFT, LLM-as-judge evals'],
];

const proof = [
  `LoRA fine-tune: verdict accuracy ${results.lora.zeroShotAccuracy}% to ${results.lora.fineTunedAccuracy}% on ${results.lora.evalExamples} held-out examples`,
  `RAG: hybrid retrieval, a built-in LLM-judge eval (${results.rag.firstRunScore} to ${results.rag.latestRunScore} over ${results.rag.runCount} runs), and ${results.askMyDocs.unitTests} unit tests in CI`,
  'Built an LLM-as-judge harness, then found and fixed a bug in the judge itself',
];

const summary = [
  'Ayush Singh Tomar: AI Agent & RAG Developer',
  ...rows.map(([k, v]) => k + ': ' + v),
  'Proof:',
  ...proof.map((p) => '- ' + p),
  'Portfolio: https://ayush-s-tomar.vercel.app',
  'GitHub: https://github.com/ayush-s-tomar',
  'LinkedIn: https://www.linkedin.com/in/ayushsinghtomar',
  'Email: ' + EMAIL,
].join('\n');

export default function Brief() {
  const [state, setState] = useState('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setState('copied');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 2200);
  };

  const btn = 'inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sm font-mono hover:border-[var(--mint)] transition-colors';

  return (
    <section id="brief" className="relative py-28 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-8 md:p-12"
      >
        <p className="eyebrow">Brief</p>
        <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight mb-8">The 30-second version.</h2>

        <div className="grid gap-10 md:grid-cols-2">
          <dl className="space-y-4">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-xs text-[var(--ink-muted)] mb-1">{k}</dt>
                <dd className="text-sm leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="font-mono text-xs text-[var(--ink-muted)] mb-2">proof</p>
            <ul className="space-y-3 text-sm leading-relaxed">
              {proof.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden="true" className="text-[var(--mint)]">&gt;</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={'mailto:' + EMAIL} className={btn}><Mail size={15} /> email</a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className={btn}><FileText size={15} /> resume</a>
          <button onClick={copy} className={btn}>
            {state === 'copied' ? <Check size={15} /> : <Copy size={15} />}
            {state === 'copied' ? 'copied' : state === 'failed' ? 'copy failed' : 'copy this summary'}
          </button>
          <span role="status" className="sr-only">{state === 'copied' ? 'Summary copied to clipboard' : ''}</span>
        </div>
      </motion.div>
    </section>
  );
}
