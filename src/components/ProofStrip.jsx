import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

// Every figure comes from my own eval runs; keep in sync with Evidence.jsx and the repos.
const stats = [
  { value: 88.5, decimals: 1, suffix: '%', label: 'verdict accuracy', sub: 'LoRA fine-tune, up from 17.7% zero-shot' },
  { value: 5.39, decimals: 2, suffix: ' pts', label: 'mean score error', sub: 'down from 32.03 on the same 96 examples' },
  { value: 9.3, decimals: 1, suffix: ' / 10', label: 'LLM-judge score', sub: 'AskMyDocs latest run, 7.1 in run 1; self-graded' },
  { value: 45, decimals: 0, suffix: '', label: 'unit tests', sub: 'AskMyDocs, run in CI on every push' },
];

function CountUp({ to, decimals, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      setN(to);
      return undefined;
    }
    const controls = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: setN });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function ProofStrip() {
  return (
    <section aria-label="Key results" className="relative px-6 pt-4 pb-20 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="font-mono text-xs text-[var(--ink-muted)] mb-4">
          $ ./results --summary <span className="opacity-60"># measured on my own eval sets</span>
        </p>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <li key={s.label} className="glass rounded-2xl p-5">
              <p aria-hidden="true" className="font-display text-4xl md:text-5xl font-semibold text-gradient">
                <CountUp to={s.value} decimals={s.decimals} suffix={s.suffix} />
              </p>
              <p className="sr-only">{s.value}{s.suffix} {s.label}</p>
              <p className="mt-2 text-sm text-[var(--ink)]">{s.label}</p>
              <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">{s.sub}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}