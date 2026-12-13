import { useMemo, useState } from 'react';
import { projects, gisProjects } from '../data/projects.js';
import ProjectImage from './ProjectImage.jsx';

export default function MoreWork() {
  const others = projects.filter((p) => !p.featured);
  const tags = useMemo(() => ['All', ...new Set(others.flatMap((p) => p.tags))], [others]);
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? others : others.filter((p) => p.tags.includes(active));

  return (
    <section className="section alt">
      <div className="container">
        <h2 className="section-title">More work</h2>
        <div className="filter-row" role="tablist">
          {tags.map((t) => (
            <button key={t} className={t === active ? 'chip active' : 'chip'} onClick={() => setActive(t)}>
              {t}
            </button>
          ))}
        </div>

        <div className="mini-grid">
          {shown.map((p) => (
            <article key={p.slug} className="mini-card">
              {p.image && <ProjectImage src={p.image} title={p.title} className="mini-img" />}
              <span className="muted mono">{p.period}</span>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <div className="tech-row">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              {(p.links.github || p.links.demo || p.links.doc) && (
                <div className="link-row">
                  {p.links.github && (
                    <a href={p.links.github} target="_blank" rel="noreferrer">
                      Code
                    </a>
                  )}
                  {p.links.doc && (
                    <a href={p.links.doc} target="_blank" rel="noreferrer">
                      Report
                    </a>
                  )}
                  {p.links.demo && (
                    <a href={p.links.demo} target="_blank" rel="noreferrer">
                      Live
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>

        <h3 className="sub-title">GIS landscape analysis</h3>
        <div className="mini-grid">
          {gisProjects.map((g) => (
            <article key={g.title} className="mini-card">
              {g.image && <ProjectImage src={g.image} title={g.title} className="mini-img" />}
              <h3>{g.title}</h3>
              <p>{g.summary}</p>
              {g.doc && (
                <div className="link-row">
                  <a href={g.doc} target="_blank" rel="noreferrer">
                    Full project
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
