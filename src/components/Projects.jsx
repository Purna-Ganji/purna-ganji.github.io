import { useMemo, useState } from 'react';
import { projects, gisProjects } from '../data/projects.js';
import { reports } from '../data/reports.js';
import ProjectImage from './ProjectImage.jsx';

const hasCaseStudy = (p) => Boolean(p.problem || p.method || p.result);

function Links({ p }) {
  const report = Boolean(reports[p.slug]);
  const { github, demo, poster, files, paper, docLabel } = p.links;
  // An online report replaces the external document link on the card.
  const doc = report ? '' : p.links.doc;
  if (!github && !demo && !doc && !poster && !files && !paper && !report && !hasCaseStudy(p)) return null;
  return (
    <p className="project-links">
      {report ? (
        <a href={`#/project/${p.slug}`}>Read report</a>
      ) : (
        hasCaseStudy(p) && <a href={`#/project/${p.slug}`}>Case study</a>
      )}
      {paper && (
        <a href={paper} target="_blank" rel="noreferrer">
          Read report
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noreferrer">
          View code
        </a>
      )}
      {doc && (
        <a href={doc} target="_blank" rel="noreferrer">
          {docLabel || 'Report'}
        </a>
      )}
      {demo && (
        <a href={demo} target="_blank" rel="noreferrer">
          {demo.includes('arcgis.com') ? 'View dashboard' : 'Live demo'}
        </a>
      )}
      {files && (
        <a href={files} target="_blank" rel="noreferrer">
          Project files
        </a>
      )}
      {poster && (
        <a href={poster} target="_blank" rel="noreferrer">
          Poster
        </a>
      )}
    </p>
  );
}

export default function Projects() {
  const primary = projects.filter((p) => p.primary);
  const others = projects.filter((p) => !p.primary);
  const tags = useMemo(() => ['All', ...new Set(others.flatMap((p) => p.tags))], [others]);
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? others : others.filter((p) => p.tags.includes(active));

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Selected projects</h2>
        <div className="project-grid primary-grid">
          {primary.map((p) => (
            <article key={p.slug} className="project-card project-card--primary glass">
              <ProjectImage src={p.image} title={p.title} className="project-img" />
              <div>
                <p className="meta">
                  {p.period}
                  {p.context && ` · ${p.context}`}
                </p>
                <h3>{p.title}</h3>
                {p.subtitle && <p className="project-sub">{p.subtitle}</p>}
                {p.points ? (
                  <ul className="project-details">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{p.summary}</p>
                )}
                <p className="stack">{p.tech.join(' · ')}</p>
                <Links p={p} />
              </div>
            </article>
          ))}
        </div>

        <div className="more-head">
          <h3>More projects</h3>
          <div className="filter-row" role="group" aria-label="Filter projects">
            {tags.map((t) => (
              <button
                key={t}
                className={t === active ? 'chip active' : 'chip'}
                aria-pressed={t === active}
                onClick={() => setActive(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="project-grid more-grid">
          {shown.map((p) => (
            <article key={p.slug} className="project-card project-card--secondary glass">
              {p.image && <ProjectImage src={p.image} title={p.title} className="project-img" />}
              <div>
                <p className="meta">{p.period}</p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <p className="stack">{p.tech.join(' · ')}</p>
                <Links p={p} />
              </div>
            </article>
          ))}
        </div>

        <div className="more-head">
          <h3>GIS landscape analysis</h3>
        </div>
        <div className="project-grid gis-grid">
          {gisProjects.map((g) => (
            <article key={g.id} className="project-card project-card--secondary glass">
              {g.image && (
                <a href={`#/gis/${g.id}`} target="_blank" rel="noreferrer" aria-label={`View project: ${g.title}`}>
                  <ProjectImage src={g.image} title={g.title} className="project-img" />
                </a>
              )}
              <div>
                {g.meta && <p className="meta">{g.meta}</p>}
                <h3>{g.title}</h3>
                <p>{g.summary}</p>
                <p className="project-links">
                  <a href={`#/gis/${g.id}`} target="_blank" rel="noreferrer">
                    View project ↗
                  </a>
                  {g.doc && (
                    <a href={g.doc} target="_blank" rel="noreferrer">
                      Full project
                    </a>
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
