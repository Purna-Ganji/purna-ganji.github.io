import { useEffect, useRef, useState } from 'react';
import { maps } from '../data/projects.js';
import ProjectImage from './ProjectImage.jsx';
import Writeup from './Writeup.jsx';

export default function Gallery() {
  const [open, setOpen] = useState(null);
  const textRef = useRef(null);

  const next = () => setOpen((i) => (i + 1) % maps.length);
  const prev = () => setOpen((i) => (i - 1 + maps.length) % maps.length);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  // Start each map's write-up at the top.
  useEffect(() => {
    if (textRef.current) textRef.current.scrollTop = 0;
  }, [open]);

  const m = open !== null ? maps[open] : null;

  return (
    <section id="maps" className="section">
      <div className="container">
        <h2 className="section-title">Cartography</h2>
        <p className="section-intro">
          Thematic maps of U.S., state and international data: choropleths, bivariate maps, cartograms, flow maps and
          interpolated surfaces. Click a map to enlarge it and read how it was made.
        </p>
        <div className="gallery">
          {maps.map((mp, i) => (
            <button key={mp.title} className="gallery-item" onClick={() => setOpen(i)}>
              <ProjectImage src={mp.image} title={mp.title} className="gallery-img" />
              <span>{mp.title}</span>
              {mp.summary && <small>{mp.summary}</small>}
            </button>
          ))}
        </div>
      </div>

      {m && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={m.title}>
          <div className="map-viewer" onClick={(e) => e.stopPropagation()}>
            <figure className="map-figure">
              <ProjectImage src={m.image} title={m.title} className="lightbox-img" />
            </figure>
            <div className="map-text" ref={textRef}>
              <p className="meta">
                Map {open + 1} of {maps.length}
                {m.tags?.length > 0 && ` · ${m.tags.join(' · ')}`}
              </p>
              <h3>{m.title}</h3>
              {m.subtitle && <p className="project-sub">{m.subtitle}</p>}
              {m.summary && <p className="map-summary">{m.summary}</p>}
              {m.report && (
                <p>
                  <a className="btn btn-primary" href={m.report} target="_blank" rel="noreferrer">
                    Read full report
                  </a>
                </p>
              )}
              {m.sections?.length > 0 && <Writeup sections={m.sections} />}
            </div>
            <div className="map-nav">
              <button className="btn btn-ghost" onClick={prev} aria-label="Previous map">
                ← Previous
              </button>
              <button className="btn btn-ghost" onClick={next} aria-label="Next map">
                Next →
              </button>
            </div>
          </div>
          <button className="lightbox-close" onClick={() => setOpen(null)} aria-label="Close">
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
