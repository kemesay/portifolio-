import { useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { liveProjects } from '../data/liveProjects';
import { profile } from '../data/profile';

interface Cmd { id: string; group: string; label: string; hint?: string; run: () => void; }

export const OPEN_PALETTE_EVENT = 'open-command-palette';

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const open = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

export default function CommandPalette() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Cmd[]>(() => [
    ...[
      ['hero', 'Home'], ['about', 'About'], ['agents', 'Agent Lab'], ['lifecycle', 'How I Ship'], ['skills', 'Skills'],
      ['work', 'Experience'], ['projects', 'Live Projects'], ['research', 'Research'], ['contact', 'Contact'],
    ].map(([id, label]) => ({ id: `go-${id}`, group: 'Navigate', label, hint: `#${id}`, run: () => scrollTo(id) })),
    ...liveProjects.map(p => ({ id: `live-${p.id}`, group: 'Open live work', label: p.title, hint: p.tag, run: () => open(p.url) })),
    {
      id: 'copy-email', group: 'Contact', label: 'Copy email address', hint: profile.email,
      run: () => { navigator.clipboard?.writeText(profile.email).then(() => setToast('Email copied')); },
    },
    { id: 'email', group: 'Contact', label: 'Send an email', hint: 'mailto', run: () => { window.location.href = `mailto:${profile.email}`; } },
    { id: 'linkedin', group: 'Contact', label: 'Open LinkedIn', hint: 'linkedin.com', run: () => open(profile.linkedin) },
    { id: 'upwork', group: 'Contact', label: 'Hire on Upwork', hint: 'upwork.com', run: () => open(profile.upwork) },
    { id: 'theme', group: 'Preferences', label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`, hint: 'T', run: toggleTheme },
  ], [theme, toggleTheme]);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return commands;
    return commands.filter(c => `${c.group} ${c.label} ${c.hint ?? ''}`.toLowerCase().includes(t));
  }, [q, commands]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(o => !o); }
      else if (e.key === 'Escape') setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener(OPEN_PALETTE_EVENT, onOpen); };
  }, []);

  useEffect(() => {
    if (isOpen) { setQ(''); setSel(0); setTimeout(() => inputRef.current?.focus(), 10); }
  }, [isOpen]);

  useEffect(() => setSel(0), [q]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const exec = (c: Cmd) => { setOpen(false); setTimeout(c.run, 60); };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(s + 1, filtered.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter' && filtered[sel]) { e.preventDefault(); exec(filtered[sel]); }
  };

  let lastGroup = '';

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-start justify-center pt-[14vh] px-4" onMouseDown={() => setOpen(false)}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="palette-in relative w-full max-w-xl card-glass rounded-2xl border border-theme overflow-hidden"
            style={{ boxShadow: 'var(--shadow-card)' }}
            onMouseDown={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-theme">
              <svg className="w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" /></svg>
              <input
                ref={inputRef}
                value={q}
                onChange={e => setQ(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Jump to a section, open live work, copy email…"
                className="flex-1 bg-transparent outline-none font-body text-base text-theme-primary placeholder:text-[color:var(--text-faint)]"
              />
              <span className="kbd">esc</span>
            </div>
            <div className="max-h-[52vh] overflow-y-auto py-2">
              {filtered.length === 0 && (
                <p className="px-5 py-6 font-mono text-sm text-theme-muted">No matches for “{q}”.</p>
              )}
              {filtered.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                const on = i === sel;
                return (
                  <div key={c.id}>
                    {header && <p className="px-5 pt-3 pb-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-theme-muted">{header}</p>}
                    <button
                      type="button"
                      onMouseEnter={() => setSel(i)}
                      onClick={() => exec(c)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-2.5 text-left transition-colors"
                      style={on ? { background: 'color-mix(in srgb, var(--accent) 10%, transparent)' } : undefined}
                    >
                      <span className={`font-body text-base ${on ? 'text-accent-et' : 'text-theme-primary'}`}>{c.label}</span>
                      {c.hint && <span className="font-mono text-xs text-theme-muted truncate max-w-[45%]">{c.hint}</span>}
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 px-5 py-3 border-t border-theme font-mono text-xs text-theme-muted">
              <span className="flex items-center gap-1.5"><span className="kbd">↑</span><span className="kbd">↓</span> navigate</span>
              <span className="flex items-center gap-1.5"><span className="kbd">↵</span> select</span>
              <span className="ml-auto flex items-center gap-1.5"><span className="kbd">⌘</span><span className="kbd">K</span> toggle</span>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[10001] palette-in px-5 py-3 rounded-xl badge-accent border font-mono text-sm">
          {toast}
        </div>
      )}
    </>
  );
}
