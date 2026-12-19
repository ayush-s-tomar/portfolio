import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import { projects } from '../data';

const sections = [
  { label: 'Work', href: '#work', hint: 'section' },
  { label: 'Evidence', href: '#evidence', hint: 'section' },
  { label: 'Pipeline', href: '#pipeline', hint: 'section' },
  { label: 'Ask the portfolio', href: '#ask', hint: 'section' },
  { label: 'Recruiter brief', href: '#brief', hint: 'section' },
  { label: 'About', href: '#about', hint: 'section' },
  { label: 'Stack', href: '#stack', hint: 'section' },
  { label: 'Contact', href: '#contact', hint: 'section' },
];

const items = [
  ...sections,
  ...projects.map((p) => {
    const external = !!(p.links.demo && p.links.demo !== '#');
    return { label: p.name, href: external ? p.links.demo : '#work', hint: p.tag, external };
  }),
];

const detectMac = () =>
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad|iPod/i.test(navigator.userAgentData?.platform || navigator.platform || '');

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [isMac] = useState(detectMac);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const returnFocusRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q));
  }, [query]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) {
      returnFocusRef.current = document.activeElement;
      inputRef.current?.focus();
    } else {
      setQuery('');
      setActive(0);
      returnFocusRef.current?.focus?.();
    }
  }, [open]);

  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const go = (item) => {
    if (!item) return;
    setOpen(false);
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else {
      document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const onInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(filtered[active]);
    }
  };

  const shortcut = isMac ? '⌘K' : 'Ctrl K';

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs font-mono text-[var(--ink-muted)] hover:border-[var(--mint)] hover:text-[var(--ink)] transition-colors fixed bottom-6 right-6 z-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mint)]"
        aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
      >
        <Search size={13} aria-hidden="true" /> <span className="sr-only">Open command palette </span><span>{shortcut}</span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              onKeyDown={(e) => {
                if (e.key === 'Tab') {
                  e.preventDefault();
                  inputRef.current?.focus();
                }
              }}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="fixed top-[18%] left-1/2 -translate-x-1/2 w-[92%] max-w-lg z-[101] rounded-2xl glass overflow-hidden"
              style={{ background: 'rgba(10,14,26,0.92)' }}
            >
              <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-[var(--glass-border)]">
                <Search size={16} className="text-[var(--mint)] shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKeyDown}
                  placeholder="Jump to a section or project…"
                  role="combobox"
                  aria-autocomplete="list"
                  aria-expanded="true"
                  aria-label="Search sections and projects"
                  aria-controls="palette-list"
                  aria-activedescendant={filtered[active] ? `palette-option-${active}` : undefined}
                  className="bg-transparent outline-none text-sm w-full placeholder:text-[var(--ink-muted)] font-mono"
                />
                <kbd className="text-[10px] text-[var(--ink-muted)] font-mono border border-[var(--glass-border)] rounded px-1.5 py-0.5">esc</kbd>
              </div>
              <div id="palette-list" role="listbox" ref={listRef} className="max-h-72 overflow-y-auto py-2">
                {filtered.length === 0 && (
                  <p className="px-4 py-6 text-sm text-[var(--ink-muted)] text-center">No matches</p>
                )}
                {filtered.map((item, i) => (
                  <button
                    key={item.label + i}
                    id={`palette-option-${i}`}
                    role="option"
                    aria-selected={i === active}
                    tabIndex={-1}
                    onClick={() => go(item)}
                    onMouseEnter={() => setActive(i)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${i === active ? 'bg-white/5' : ''}`}
                  >
                    <span>
                      <span className="text-sm">{item.label}</span>
                      <span className="block text-[11px] font-mono text-[var(--ink-muted)]">{item.hint}</span>
                    </span>
                    <ArrowRight
                      size={14}
                      className={`text-[var(--mint)] shrink-0 transition-opacity ${i === active ? 'opacity-100' : 'opacity-0'}`}
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
