import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile } from '../data/profile';

const CLONE_CMD = 'git clone https://github.com/psreyas09/dotfiles';
const WHOAMI_CMD = 'whoami';
const DEFAULT_DESC = 'A desktop environment I build and use daily.';

const MODULES = [
  { id: 'settings-app', label: 'settings-app/', desc: 'Custom GTK4/Libadwaita settings application' },
  { id: 'dock', label: 'dock/', desc: 'Custom dock built for my Niri workflow' },
  { id: 'window-switcher', label: 'window-switcher/', desc: 'Custom window switcher for Wayland' },
  { id: 'theming', label: 'theming/', desc: 'Dynamic theming across the desktop' },
  { id: 'shell', label: 'shell/', desc: 'Shell tooling and scripts, Python + Rust' },
];

export default function DotfilesTerminal() {
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [copied, setCopied] = useState(false);
  const [typedWhoami, setTypedWhoami] = useState(WHOAMI_CMD);
  const containerRef = useRef(null);
  const copyTimerRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  const activeId = hoveredId ?? selectedId;
  const activeModule = MODULES.find((m) => m.id === activeId);
  const description = activeModule ? activeModule.desc : DEFAULT_DESC;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        let index = 0;
        setTypedWhoami('');
        const interval = window.setInterval(() => {
          index += 1;
          setTypedWhoami(WHOAMI_CMD.slice(0, index));
          if (index >= WHOAMI_CMD.length) {
            window.clearInterval(interval);
          }
        }, 70);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CLONE_CMD);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CLONE_CMD;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div ref={containerRef} className="dotfiles-block">
      <div className="project-row-head-inline">
        <span className="project-row-num">05</span>
        <div className="project-row-title-line">
          <h3 className="project-row-title">Dotfiles — Fedora + Niri setup</h3>
          <span className="project-row-status">Daily Driver</span>
        </div>
      </div>

      <div className="term-window" role="region" aria-label="Dotfiles terminal overview">
        <div className="term-bar">
          <div className="term-bar-left">
            <span className="term-dots" aria-hidden="true">
              <span className="term-dot" />
              <span className="term-dot" />
              <span className="term-dot" />
            </span>
            <span className="term-title">sreyas@fedora: ~/dotfiles</span>
          </div>
          <a
            href={profile.dotfiles}
            target="_blank"
            rel="noopener noreferrer"
            className="term-repo-link"
          >
            <span>View repo</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>

        <div className="term-body">
          <div className="term-line">
            <span className="term-prompt" aria-hidden="true">$</span>{' '}
            <span className="term-cmd">{typedWhoami}</span>
          </div>
          <div className="term-line term-output">
            sreyas — Fedora + Niri (Wayland) daily driver
          </div>

          <div className="term-line term-gap">
            <span className="term-prompt" aria-hidden="true">$</span>{' '}
            <span className="term-cmd">ls</span>{' '}
            <span className="term-path">~/dotfiles</span>
          </div>
          <div className="term-chips" role="group" aria-label="Dotfiles components">
            {MODULES.map((mod) => {
              const isSelected = selectedId === mod.id;
              const isActive = activeId === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  className="term-chip"
                  data-active={isActive}
                  aria-pressed={isSelected}
                  onMouseEnter={() => setHoveredId(mod.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(mod.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => setSelectedId((prev) => (prev === mod.id ? null : mod.id))}
                >
                  {mod.label}
                </button>
              );
            })}
          </div>

          <div className="term-clone-row term-gap">
            <code className="term-clone-code">
              <span className="term-prompt" aria-hidden="true">$</span>{' '}
              <span className="term-cmd">git clone</span>{' '}
              <span className="term-url">{profile.dotfiles}</span>
            </code>
            <button
              type="button"
              className="term-copy-btn"
              onClick={handleCopy}
              aria-label={copied ? 'Copied clone command' : 'Copy git clone command'}
            >
              {copied ? (
                <>
                  <Check size={12} aria-hidden="true" />
                  <span>Copied ✓</span>
                </>
              ) : (
                <>
                  <Copy size={12} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <p className="term-caption" aria-live="polite">
        {activeModule ? (
          <>
            <span className="term-caption-key">{activeModule.id}:</span> {activeModule.desc}
          </>
        ) : (
          description
        )}
      </p>
    </div>
  );
}
