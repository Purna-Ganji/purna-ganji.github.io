import { useState } from 'react';
import { profile } from '../data/profile.js';
import { scrollToSection } from './Nav.jsx';

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">{profile.location}</p>
          <h1>
            {profile.name}
            <span className="headline">{profile.headline}</span>
          </h1>
          <p className="lede">{profile.tagline}</p>
          <div className="btn-row">
            <button className="btn primary" onClick={() => scrollToSection('projects')}>
              View projects
            </button>
            {profile.resume && (
              <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
                Download résumé
              </a>
            )}
            {profile.links.github && (
              <a className="btn ghost" href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
          </div>
        </div>
        <div className="hero-photo">
          {photoOk ? (
            <img src={profile.photo} alt={profile.name} onError={() => setPhotoOk(false)} />
          ) : (
            <div className="photo-fallback">PG</div>
          )}
          <div className="contour" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
