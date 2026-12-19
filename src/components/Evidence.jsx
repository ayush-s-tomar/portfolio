import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { results } from '../results';

const cases = [
  {
    id: 'verdict',
    source: 'Resume Screener, LoRA',
    title: 'Fine-tuning fixed judgment, not format',
    metric: `Verdict accuracy on ${results.lora.evalExamples} held-out examples (higher is better)`,
    unit: '%',
    max: 100,
    bars: [
      { label: 'Base model, zero-shot', value: results.lora.zeroShotAccuracy },
      { label: 'Zero-shot with rubric in prompt', value: results.lora.promptedAccuracy },
      { label: `LoRA fine-tuned (${results.lora.trainedWeightPercent}% of weights)`, value: results.lora.fineTunedAccuracy },
    ],
    note: 'Both versions return valid JSON, and the rubric alone barely moved the needle. Only the adapter made the right call.',
    href: 'https://github.com/ayush-s-tomar/resume-screener-lora',
    linkLabel: 'view repo',
  },
  {
    id: 'error',
    source: 'Resume Screener, LoRA',
    title: 'Scores land closer to the truth',
    metric: 'Mean absolute error on the ATS score (lower is better)',
    unit: ' pts',
    max: 35,
    lowerIsBetter: true,
    bars: [
      { label: 'Base model, zero-shot', value: results.lora.baselineMeanAbsoluteError },
      { label: 'LoRA fine-tuned', value: results.lora.fineTunedMeanAbsoluteError },
    ],
    note: 'Same base model, same examples. The adapter does not just format the answer, it estimates the score better.',
    href: 'https://github.com/ayush-s-tomar/resume-screener-lora',
    linkLabel: 'view repo',
  },
  {
    id: 'judge',
    source: 'AskMyDocs, eval harness',
    title: 'An eval that admits its own noise',
    metric: `Average LLM-judge score, 0 to 10, over ${results.rag.questions} questions (higher is better)`,
    unit: '',
    max: 10,
    badge: `±${results.rag.runToRunNoise} run to run`,
    bars: results.rag.runScores.map((value, i) => ({
      label: ['Run 1: original prompts', 'Run 2: same code, re-run', 'Run 3: one shared chat/eval prompt', 'Run 4: softer refusal wording', 'Run 5: exact-term question reworded', 'Run 6: same code, fresh upload'][i],
      value,
    })),
    note: `Runs 1 and 2 ran identical code and differed by ${Math.abs(results.rag.runScores[1] - results.rag.runScores[0]).toFixed(1)} point, so read this as a rough band, not a precise gain. Self-graded: the same model family answers and judges. Run 5 scored ${results.rag.runScores[4]} of ${results.rag.questions} questions.`,
    href: 'https://github.com/ayush-s-tomar/intellect-docs-ai#rag-quality-evaluation',
    linkLabel: 'read the full eval notes',
  },
];

function delta(c) {
  if (c.badge) return c.badge;
  const first = c.bars[0].value;
  const last = c.bars[c.bars.length - 1].value;
  return c.lowerIsBetter
    ? '-' + Math.round((1 - last / first) * 100) + '%'
    : (last / first).toFixed(1) + 'x';
}

export default function Evidence() {
  const reduce = useReducedMotion();

  return (
    <section id="evidence" className="relative py-28 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 max-w-2xl"
      >
        <p className="eyebrow">Evidence</p>
        <h2 className="font-display font-semibold text-4xl md:text-5xl tracking-tight mb-4">
          Measured, not claimed.
        </h2>
        <p className="text-[var(--ink-muted)] leading-relaxed">
          Numbers from evals I built and ran on my own projects, with their limits stated next to them.
        </p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3">
        {cases.map((c) => (
          <article key={c.id} className="glass rounded-2xl p-6 flex flex-col">
            <div className="flex items-start justify-between gap-3 mb-2">
              <p className="font-mono text-xs text-[var(--ink-muted)]">{c.source}</p>
              <span className="font-mono text-xs rounded-full px-2.5 py-1 border border-[var(--mint)] text-[var(--mint)] shrink-0">
                {delta(c)}
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold leading-snug mb-1">{c.title}</h3>
            <p className="font-mono text-[11px] text-[var(--ink-muted)] mb-6">{c.metric}</p>

            <ul className="space-y-4 mb-6">
              {c.bars.map((b, i) => {
                const pct = (b.value / c.max) * 100 + '%';
                const winner = i === c.bars.length - 1;
                return (
                  <li key={b.label}>
                    <div className="flex items-baseline justify-between gap-3 mb-1.5">
                      <span className={'text-sm ' + (winner ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]')}>
                        {b.label}
                      </span>
                      <span className={'font-mono text-sm tabular-nums ' + (winner ? 'text-[var(--mint)]' : 'text-[var(--ink-muted)]')}>
                        {b.value}{c.unit}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
                      <motion.div
                        className={'h-full rounded-full ' + (winner ? 'bg-[var(--mint)]' : 'bg-white/30')}
                        initial={{ width: reduce ? pct : 0 }}
                        whileInView={{ width: pct }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.9, delay: 0.1 * i, ease: 'easeOut' }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-5">{c.note}</p>
            <a
              href={c.href}
              target="_blank" rel="noreferrer"
              className="mt-auto inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--mint)] transition-colors"
            >
              <ExternalLink size={13} /> {c.linkLabel}
            </a>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[var(--ink-muted)]">
        <span>Eval harness: LLM-as-judge plus deterministic checks. CI runs {results.askMyDocs.unitTests} unit tests, lint and a build on every push.</span>
        <a
          href="https://intellect-docs-ai.vercel.app/eval"
          target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-1.5 underline underline-offset-2 hover:text-[var(--mint)] transition-colors"
        >
          <ExternalLink size={13} /> open the live eval dashboard
        </a>
      </div>
    </section>
  );
}
