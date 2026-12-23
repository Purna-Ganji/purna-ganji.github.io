import { useEffect } from 'react';
import { gisPage } from '../data/gisPage.js';
import { gisProjects } from '../data/gis.js';

// All GIS landscape analysis projects on one page, like the original
// GIS-Landscape-Analysis-Projects page. #/gis/<id> scrolls to that project.
export default function GisPage({ target }) {
  useEffect(() => {
    if (!target) {
      window.scrollTo(0, 0);
      return;
    }
    // Images above the target change the page height as they load, so scroll
    // once now and again after every image on the page has finished loading.
    let cancelled = false;
    const go = () => !cancelled && document.getElementById(target)?.scrollIntoView({ block: 'start' });
    const frame = requestAnimationFrame(() => {
      go();
      const imgs = [...document.querySelectorAll('.gis-page img')];
      Promise.all(imgs.map((img) => (img.complete ? null : img.decode().catch(() => null)))).then(go);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [target]);

  const docFor = (id) => gisProjects.find((g) => g.id === id)?.doc;

  return (
    <article className="section gis-page">
      <div className="container">
        <a className="back" href="#/">
          ← All projects
        </a>
        <h1 className="gis-page-title">GIS Landscape Analysis Projects</h1>
        <p className="section-intro">
          Spatial analysis projects in ArcGIS Pro: overlay analysis, interpolation, viewsheds, watershed hydrology and
          spatiotemporal mapping.
        </p>
        <nav className="gis-toc" aria-label="Projects on this page">
          {gisPage.map((p) => (
            <a key={p.id} href={`#/gis/${p.id}`} className="chip">
              {p.title.split(/\s[-–—]\s|\s\(/)[0]}
            </a>
          ))}
        </nav>

        {gisPage.map((p) => {
          const doc = docFor(p.id);
          return (
            <section key={p.id} id={p.id} className="gis-project glass" aria-labelledby={`${p.id}-title`}>
              <h2 id={`${p.id}-title`}>{p.title}</h2>
              {p.subtitle && <p className="gis-subtitle">{p.subtitle}</p>}
              <a className="gis-hero" href={p.map || p.image} target="_blank" rel="noreferrer">
                <img src={p.image} alt={p.alt || p.title} />
              </a>
              {p.intro && <p className="gis-intro" dangerouslySetInnerHTML={{ __html: p.intro }} />}
              {(p.map || doc) && (
                <div className="btn-row">
                  {p.map && (
                    <a className="btn btn-primary" href={p.map} target="_blank" rel="noreferrer">
                      {p.mapLabel || 'View Map (Image)'}
                    </a>
                  )}
                  {doc && (
                    <a className="btn btn-ghost" href={doc} target="_blank" rel="noreferrer">
                      Full Project
                    </a>
                  )}
                </div>
              )}
              <div className="gis-body" dangerouslySetInnerHTML={{ __html: p.body }} />
              <p className="gis-top">
                <a href="#/gis">↑ Back to top</a>
              </p>
            </section>
          );
        })}
      </div>
    </article>
  );
}
