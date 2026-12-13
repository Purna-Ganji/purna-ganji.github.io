import { projects } from '../data/projects.js';
import ProjectImage from './ProjectImage.jsx';

const steps = [
  ['problem', 'The problem'],
  ['data', 'Data'],
  ['method', 'Method'],
  ['result', 'Result'],
];

export default function ProjectPage({ project }) {
  const featured = projects.filter((p) => p.featured);
  const idx = featured.findIndex((p) => p.slug === project.slug);
  const next = idx >= 0 ? featured[(idx + 1) % featured.length] : null;
  const { github, demo, doc, poster } = project.links;

  return (
    <article className="section project-page">
      <div className="container narrow">
        <a className="back" href="#">
          ← All projects
        </a>
        <div className="tag-row">
          {project.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <h1>{project.title}</h1>
        <p className="muted mono">{project.period}</p>
        <p className="lede">{project.summary}</p>

        {(github || demo || doc || poster) && (
          <div className="btn-row">
            {demo && (
              <a className="btn primary" href={demo} target="_blank" rel="noreferrer">
                Live demo
              </a>
            )}
            {github && (
              <a className="btn" href={github} target="_blank" rel="noreferrer">
                Code
              </a>
            )}
            {doc && (
              <a className="btn" href={doc} target="_blank" rel="noreferrer">
                Report
              </a>
            )}
            {poster && (
              <a className="btn" href={poster} target="_blank" rel="noreferrer">
                Poster (PDF)
              </a>
            )}
          </div>
        )}

        <ProjectImage src={project.image} title={project.title} className="hero-img" />

        <div className="case-steps">
          {steps.map(([key, label]) =>
            project[key] ? (
              <section key={key} className="case-step">
                <h2>{label}</h2>
                <p>{project[key]}</p>
              </section>
            ) : null
          )}
        </div>

        <h2 className="sub-title">Tools</h2>
        <div className="tech-row">
          {project.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        {next && next.slug !== project.slug && (
          <a className="next-card" href={`#/project/${next.slug}`}>
            <span className="muted">Next project</span>
            <strong>{next.title} →</strong>
          </a>
        )}
      </div>
    </article>
  );
}
