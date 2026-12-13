import { useState } from 'react';
import { profile } from '../data/profile.js';

const sections = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['maps', 'Maps'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];

export function scrollToSection(id) {
  if (window.location.hash.startsWith('#/project/')) {
    // Leave the project page first, then scroll once the home page renders.
    window.location.hash = '';
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 50);
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function Nav({ onProjectPage, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="nav">
      <div className="container nav-inner">
        <button
          className="brand"
          onClick={() => {
            setOpen(false);
            if (onProjectPage) window.location.hash = '';
            else window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {profile.name}
        </button>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {sections.map(([id, label]) => (
            <button key={id} onClick={() => go(id)}>
              {label}
            </button>
          ))}
          {profile.resume && (
            <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
          )}
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={onToggleTheme} aria-label="Toggle dark mode">
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}
