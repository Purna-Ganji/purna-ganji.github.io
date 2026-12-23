import { useEffect, useState } from 'react';
import { profile } from '../data/profile.js';

const sections = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['projects', 'Projects'],
  ['maps', 'Maps'],
  ['skills', 'Skills'],
  ['references', 'References'],
  ['contact', 'Contact'],
];

export function scrollToSection(id) {
  if (window.location.hash.startsWith('#/project/') || window.location.hash.startsWith('#/gis')) {
    // Leave the project page first, then scroll once the home page renders.
    window.location.hash = '';
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 50);
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function Nav({ onProjectPage }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="nav">
      <div className="container nav-inner glass">
        <button
          className="brand"
          onClick={() => {
            setOpen(false);
            if (onProjectPage) window.location.hash = '';
            else window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          PG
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
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
