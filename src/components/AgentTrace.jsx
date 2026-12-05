import { motion, useReducedMotion } from 'framer-motion';

// Illustrative only: mirrors the plan -> act -> reflect -> loop pattern of AgentLoop.
// No real run data is shown.
const steps = [
  { tag: 'plan', color: 'var(--violet)', text: 'split the question into sub-questions' },
  { tag: 'search', color: 'var(--mint)', text: 'query the live web for each one' },
  { tag: 'reflect', color: 'var(--amber)', text: 'notes have a gap, not enough yet' },
  { tag: 'loop', color: 'var(--amber)', text: 'search again, aimed at the gap' },
  { tag: 'report', color: 'var(--mint)', text: 'write the answer with cited sources' },
];

export default function AgentTrace() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden="true" className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 w-[360px]">
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduce ? 0 : 1.1, duration: 0.7 }}
        className="rounded-2xl glass overflow-hidden shadow-[0_0_80px_-30px_rgba(41,246,198,0.35)]"
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--glass-border)]">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-2 font-mono text-[11px] text-[var(--ink-muted)]">agent.trace</span>
        </div>
        <ol className="px-4 py-4 space-y-3 font-mono text-[13px]">
          {steps.map((s, i) => (
            <motion.li
              key={s.tag}
              initial={{ opacity: 0, x: reduce ? 0 : -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: reduce ? 0 : 1.6 + i * 0.8, duration: 0.4 }}
              className="flex gap-3"
            >
              <span className="w-16 shrink-0" style={{ color: s.color }}>{s.tag}</span>
              <span className="text-[var(--ink-muted)]">{s.text}</span>
            </motion.li>
          ))}
        </ol>
        <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--glass-border)] font-mono text-[11px] text-[var(--ink-muted)]">
          <span>illustrative trace · see AgentLoop</span>
          <span className="inline-block w-1.5 h-3.5 bg-[var(--mint)] motion-safe:animate-pulse" />
        </div>
      </motion.div>
    </div>
  );
}