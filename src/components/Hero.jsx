import { useState } from 'react';
import { profile } from '../data/profile.js';
import { scrollToSection } from './Nav.jsx';

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section className="hero section">
      <div className="hex-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <p className="kicker">{profile.kicker}</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.headline}</p>
          {profile.roles && (
            <ul className="hero-now">
              {profile.roles.map((r) => (
                <li key={r}>
                  <span className="hex-dot" aria-hidden="true" /> {r}
                </li>
              ))}
            </ul>
          )}
          <p className="hero-copy">{profile.intro}</p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
              See selected work
            </button>
            {profile.resume && (
              <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
                Download résumé
              </a>
            )}
            {profile.links.linkedin && (
              <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
          </div>
        </div>
        <aside className="hero-card glass" aria-label={`Quick facts about ${profile.name}`}>
          <div className="hex-photo">
            {photoOk ? (
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} onError={() => setPhotoOk(false)} />
            ) : (
              <div className="photo-fallback">PG</div>
            )}
          </div>
          <ul>
            {profile.quickFacts.map(([k, v]) => (
              <li key={k}>
                <span>{k}</span>
                <strong>{v}</strong>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
