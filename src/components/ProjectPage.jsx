import { projects } from '../data/projects.js';
import { reports } from '../data/reports.js';
import ProjectImage from './ProjectImage.jsx';
import Report from './Report.jsx';

const steps = [
  ['problem', 'The problem'],
  ['data', 'Data'],
  ['method', 'Method'],
  ['result', 'Result'],
];

export default function ProjectPage({ project }) {
  const featured = projects.filter((p) => reports[p.slug] || p.problem || p.method || p.result);
  const report = reports[project.slug];
  const idx = featured.findIndex((p) => p.slug === project.slug);
  const next = idx >= 0 ? featured[(idx + 1) % featured.length] : null;
  const { github, demo, doc, poster, files, paper, docLabel } = project.links;

  return (
    <article className="section project-page">
      <div className="container narrow">
        <a className="back" href="#">
          ← Back to all work
        </a>
        <div className="tag-row">
          {project.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <h1>{project.title}</h1>
        <p className="meta">
          {project.period}
          {project.context && ` · ${project.context}`}
        </p>
        <p className="lede">{report?.lede || project.summary}</p>

        {(github || demo || doc || poster || files || paper) && (
          <div className="btn-row">
            {demo && (
              <a className="btn btn-primary" href={demo} target="_blank" rel="noreferrer">
                {demo.includes('arcgis.com') ? 'Open dashboard' : 'Live demo'}
              </a>
            )}
            {paper && (
              <a className="btn btn-primary" href={paper} target="_blank" rel="noreferrer">
                Read report
              </a>
            )}
            {github && (
              <a className="btn btn-ghost" href={github} target="_blank" rel="noreferrer">
                Code
              </a>
            )}
            {doc && (
              <a className="btn btn-ghost" href={doc} target="_blank" rel="noreferrer">
                {docLabel || (report ? 'Full document' : 'Report')}
              </a>
            )}
            {files && (
              <a className="btn btn-ghost" href={files} target="_blank" rel="noreferrer">
                Project files
              </a>
            )}
            {poster && (
              <a className="btn btn-ghost" href={poster} target="_blank" rel="noreferrer">
                Poster (PDF)
              </a>
            )}
          </div>
        )}

        {!report?.sections.some((x) => x.image) && (
          <ProjectImage src={project.image} title={project.title} className="hero-img glass" />
        )}

        {report ? (
          <Report report={report} />
        ) : (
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
        )}

        {!report?.sections.some((x) => x.pills) && (
          <>
            <h2 className="sub-title">Tools</h2>
            <p className="stack">{project.tech.join(' · ')}</p>
          </>
        )}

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
