import { useState } from 'react';
import { profile } from '../data/profile.js';
import { scrollToSection } from './Nav.jsx';

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hex-photo">
          {photoOk ? (
            <img src={profile.photo} alt={profile.name} onError={() => setPhotoOk(false)} />
          ) : (
            <div className="photo-fallback">PG</div>
          )}
        </div>
        <h1 className="glow">{profile.name}</h1>
        <p className="roles">
          {profile.roles.map((r, i) => (
            <span key={r}>
              {i > 0 && <span className="sep"> | </span>}
              {r}
            </span>
          ))}
        </p>
        <p className="lede">{profile.tagline}</p>
        <div className="btn-row center">
          <button className="btn primary" onClick={() => scrollToSection('projects')}>
            View projects
          </button>
          <button className="btn" onClick={() => scrollToSection('skills')}>
            Technical skills
          </button>
          {profile.resume && (
            <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
