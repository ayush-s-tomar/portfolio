import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

// Every figure comes from my own eval runs; keep in sync with Evidence.jsx and the repos.
const stats = [
  { value: 88.5, decimals: 1, suffix: '%', label: 'verdict accuracy', sub: 'synthetic data; 44.4% on hand-written resumes' },
  { value: 5.39, decimals: 2, suffix: ' pts', label: 'mean score error', sub: 'down from 32.03 on the same 96 examples' },
  { value: 9, decimals: 0, prefix: '8–', suffix: ' / 10', label: 'LLM-judge score', sub: 'AskMyDocs range across later runs, 7.1 in run 1; self-graded' },
  { value: 103, decimals: 0, suffix: '', label: 'unit tests', sub: 'AskMyDocs, run in CI on every push' },
];

function CountUp({ to, decimals, prefix = '', suffix }) {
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
      {prefix}
      {n.toFixed(decimals)}
      <span className="text-[var(--mint)] text-2xl md:text-3xl">{suffix}</span>
    </span>
  );
}

export default function ProofStrip() {
  return (
    <section aria-label="Key results" data-strip="ruled" className="relative px-6 pt-4 pb-20 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="eyebrow">Results</p>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--glass-border)] border-y border-[var(--glass-border)]">
          {stats.map((s) => (
            <li key={s.label} className="bg-[var(--bg)] p-5 md:p-6">
              <p aria-hidden="true" className="font-display text-4xl md:text-5xl font-semibold">
                <CountUp to={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="sr-only">{s.prefix}{s.value}{s.suffix} {s.label}</p>
              <p className="mt-2 text-sm text-[var(--ink)]">{s.label}</p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">{s.sub}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}