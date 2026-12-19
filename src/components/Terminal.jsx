import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { projects, skills } from '../data';
import { results } from '../results';

const EMAIL = 'ayushsinghtomar22@gmail.com';
const chips = ['help', 'whoami', 'projects', 'evals', 'bugs', 'hire'];

function respond(raw) {
  const [cmd = '', ...rest] = raw.trim().toLowerCase().split(/\s+/);
  const arg = rest.join(' ');

  switch (cmd) {
    case 'help':
      return {
        out: [
          'commands:',
          '  whoami        who is Ayush',
          '  projects      shipped work, with the headline metric',
          '  project <n>   details, e.g. project askmydocs',
          '  evals         before/after eval results',
          '  bugs          production bugs I found and fixed',
          '  stack         what I build with',
          '  hire          availability and what I am looking for',
          '  contact       how to reach me',
          '  resume        open the resume',
          '  clear         clear the screen',
        ],
      };
    case 'whoami':
      return {
        out: [
          'Ayush Singh Tomar. AI Agent & RAG developer from Gwalior, India.',
          'Final-year B.Tech IT at MITS Gwalior (2027). I build agents and RAG systems, measure them with evals, and ship them to live URLs.',
        ],
      };
    case 'projects':
    case 'ls':
      return {
        out: [
          ...projects.map((p) => p.name.padEnd(26) + p.metric.value + ' ' + p.metric.label),
          '',
          'details: project <name>   e.g. project askmydocs',
        ],
      };
    case 'project': {
      if (!arg) return { out: ['usage: project <name>   (see: projects)'] };
      const p = projects.find((x) => x.id.includes(arg) || x.name.toLowerCase().includes(arg));
      if (!p) return { out: ['no project matching "' + arg + '". try: projects'] };
      const out = [p.name + '  [' + p.tag + ']', p.blurb, 'stack: ' + p.stack.join(', '), 'code: ' + p.links.github];
      if (p.links.demo && p.links.demo !== '#') out.push('demo: ' + p.links.demo);
      return { out };
    }
    case 'evals':
      return {
        out: [
          `Resume Screener (LoRA, ${results.lora.evalExamples} held-out examples)`,
          `  verdict accuracy   ${results.lora.zeroShotAccuracy}% zero-shot -> ${results.lora.fineTunedAccuracy}% fine-tuned`,
          `  mean score error   ${results.lora.baselineMeanAbsoluteError} pts -> ${results.lora.fineTunedMeanAbsoluteError} pts`,
          `AskMyDocs (RAG, LLM judge, ${results.rag.questions} questions, self-graded)`,
          `  judge score        ${results.rag.firstRunScore} (run 1) -> ${results.rag.latestRunScore} (run ${results.rag.runCount}), about +/-${results.rag.runToRunNoise} between identical runs`,
          `  unit tests         ${results.askMyDocs.unitTests} in CI`,
          'live dashboard: https://intellect-docs-ai.vercel.app/eval',
        ],
      };
    case 'bugs':
      return {
        out: [
          '1. Chunks were cut mid-word, and only the first 512 chars of each ~800-char chunk were embedded.',
          '2. Questions were embedded as search_document instead of search_query.',
          '3. "Hybrid" search was secretly vector-only: websearch_to_tsquery ANDs every term.',
          '4. My LLM judge saw less context than the model it was grading.',
          '5. A reasoning model returned empty answers with no error. Found via finish_reason logging.',
          'the full stage-by-stage story is in the pipeline section above.',
        ],
      };
    case 'stack':
      return { out: Object.entries(skills).map(([k, v]) => k + ': ' + v.join(', ')) };
    case 'hire':
      return {
        out: [
          'Open to full-time AI Engineer / GenAI Developer roles (graduating 2027) and freelance work on agent systems and RAG pipelines.',
          'Strongest fit: LLM evaluation, RAG, agent orchestration, LoRA fine-tuning.',
          'start here: mailto:' + EMAIL,
        ],
      };
    case 'contact':
      return {
        out: [
          'email:    mailto:' + EMAIL,
          'github:   https://github.com/ayush-s-tomar',
          'linkedin: https://www.linkedin.com/in/ayushsinghtomar',
          'dev.to:   https://dev.to/ayushsinghtomar',
          'upwork:   https://www.upwork.com/freelancers/ayushtomar',
        ],
      };
    case 'resume':
      return { out: ['opening /resume.pdf in a new tab...'], open: '/resume.pdf' };
    case 'sudo':
      return arg === 'hire ayush'
        ? { out: ['[sudo] permission granted.', 'next step: mailto:' + EMAIL] }
        : { out: ['permission denied. (nice try)'] };
    case 'clear':
      return { out: [], clear: true };
    default:
      return { out: ['command not found: ' + cmd + '. type help'] };
  }
}

function Linkified({ text }) {
  return text.split(/(https?:\/\/[^\s]+|mailto:[^\s]+)/g).map((part, i) =>
    /^(https?:|mailto:)/.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noreferrer" className="underline underline-offset-2 text-[var(--mint)]">
        {part}
      </a>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function Terminal() {
  const [lines, setLines] = useState([{ kind: 'out', text: 'Ask the portfolio. Type help, or tap a command below.' }]);
  const [value, setValue] = useState('');
  const [past, setPast] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const logRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = (raw) => {
    if (!raw.trim()) return;
    const res = respond(raw);
    if (res.clear) setLines([]);
    else setLines((prev) => [...prev, { kind: 'in', text: raw }, ...res.out.map((text) => ({ kind: 'out', text }))]);
    setPast((p) => [...p, raw]);
    setCursor(-1);
    setValue('');
    if (res.open) window.open(res.open, '_blank', 'noopener,noreferrer');
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(cursor + 1, past.length - 1);
      if (next >= 0) {
        setCursor(next);
        setValue(past[past.length - 1 - next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(next);
      setValue(next < 0 ? '' : past[past.length - 1 - next]);
    }
  };

  return (
    <section id="ask" className="relative py-28 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 max-w-2xl"
      >
        <p className="eyebrow">Ask</p>
        <h2 className="font-display font-semibold text-4xl md:text-5xl tracking-tight mb-4">Don't scroll. Ask.</h2>
        <p className="text-[var(--ink-muted)] leading-relaxed">
          Answers come straight from this site's own project data, no backend and no guessing. Try{' '}
          <span className="font-mono text-[var(--ink)]">evals</span> or{' '}
          <span className="font-mono text-[var(--ink)]">project askmydocs</span>.
        </p>
      </motion.div>

      <div className="glass rounded-2xl overflow-hidden max-w-3xl">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--glass-border)]">
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">ayush@portfolio ~ %</span>
        </div>

        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-label="Terminal output"
          tabIndex={0}
          onClick={() => inputRef.current?.focus({ preventScroll: true })}
          className="max-h-80 min-h-40 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed space-y-1"
        >
          {lines.map((l, i) =>
            l.kind === 'in' ? (
              <p key={i}>
                <span className="text-[var(--mint)]">$ </span>
                {l.text}
              </p>
            ) : (
              <p key={i} className="text-[var(--ink-muted)] whitespace-pre-wrap">
                <Linkified text={l.text} />
              </p>
            )
          )}
        </div>

        <div className="flex flex-wrap gap-2 px-4 pt-3">
          {chips.map((c) => (
            <button
              key={c}
              onClick={() => submit(c)}
              className="rounded-full px-3 py-1 font-mono text-xs border border-[var(--glass-border)] text-[var(--ink-muted)] hover:text-[var(--mint)] hover:border-[var(--mint)] transition-colors"
            >
              {c}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(value);
          }}
          className="flex items-center gap-2 px-4 py-3"
        >
          <span aria-hidden="true" className="font-mono text-sm text-[var(--mint)]">$</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Type a command"
            placeholder="type a command, e.g. help"
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent outline-none font-mono text-sm placeholder:text-[var(--ink-muted)]"
          />
        </form>
      </div>
    </section>
  );
}
