import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BriefcaseBusiness } from 'lucide-react';

const links = [
  { href: '#work', label: 'work' },
  { href: '#evidence', label: 'evidence' },
  { href: '#ask', label: 'ask' },
  { href: '#about', label: 'about' },
  { href: '#stack', label: 'stack' },
  { href: '#contact', label: 'contact' },
];

export default function Nav({ recruiterMode, onRecruiterModeChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive('#' + entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Primary"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass-blur' : 'bg-transparent'}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#top" className="font-display font-semibold text-lg tracking-tight flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--mint)]" />
          Ayush Singh Tomar
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="relative transition-colors" style={{ color: active === l.href ? 'var(--mint)' : 'var(--ink-muted)' }}>
              {l.label}
              {active === l.href && (
                <motion.span
                  layoutId="nav-active-dot"
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--mint)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-2">
          <motion.button
            type="button"
            aria-pressed={recruiterMode}
            onClick={() => onRecruiterModeChange(!recruiterMode)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors ${recruiterMode ? 'bg-[var(--mint)] text-[var(--bg)]' : 'glass'}`}
          >
            <BriefcaseBusiness size={14} />
            {recruiterMode ? 'exit recruiter view' : 'recruiter view'}
          </motion.button>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm group overflow-hidden relative"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--mint)]" />
            let's talk
          </motion.a>
        </div>
      </div>

      {/* Phones: the desktop links are hidden, so show a scrollable strip instead */}
      <div className="md:hidden border-t border-[var(--glass-border)]">
        <div className="max-w-6xl mx-auto px-6 py-2 flex gap-5 overflow-x-auto text-xs [scrollbar-width:none]">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="shrink-0 py-1 transition-colors"
              style={{ color: active === l.href ? 'var(--mint)' : 'var(--ink-muted)' }}
            >
              {l.label}
            </a>
          ))}
          <button type="button" aria-pressed={recruiterMode} onClick={() => onRecruiterModeChange(!recruiterMode)} className={`shrink-0 py-1 transition-colors ${recruiterMode ? 'text-[var(--mint)]' : 'text-[var(--ink-muted)]'}`}>
            {recruiterMode ? 'exit recruiter' : 'recruiter view'}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
