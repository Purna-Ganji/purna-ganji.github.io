import { useEffect, useState } from 'react';
import { maps } from '../data/projects.js';
import ProjectImage from './ProjectImage.jsx';

export default function Gallery() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % maps.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + maps.length) % maps.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section id="maps" className="section">
      <div className="container">
        <h2 className="section-title">Cartography</h2>
        <p className="section-intro">Thematic maps of U.S., state and international data: choropleths, bivariate maps, cartograms, flow maps and interpolated surfaces. Click a map to enlarge it.</p>
        <div className="gallery">
          {maps.map((m, i) => (
            <button key={m.title} className="gallery-item" onClick={() => setOpen(i)}>
              <ProjectImage src={m.image} title={m.title} className="gallery-img" />
              <span>{m.title}</span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-label={maps[open].title}>
          <figure onClick={(e) => e.stopPropagation()}>
            <ProjectImage src={maps[open].image} title={maps[open].title} className="lightbox-img" />
            <figcaption>{maps[open].title}</figcaption>
          </figure>
          <button className="lightbox-close" onClick={() => setOpen(null)} aria-label="Close">
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
