import { presentations } from '../data/experience.js';
import ProjectImage from './ProjectImage.jsx';

export default function Presentations() {
  return (
    <section id="presentations" className="section">
      <div className="container">
        <h2 className="section-title">Research presentations</h2>
        <div className="project-grid primary-grid">
          {presentations.map((p) => (
            <article key={p.title} className="project-card project-card--secondary glass">
              {p.image && <ProjectImage src={p.image} title={p.title} className="project-img" />}
              <div>
                <p className="meta">
                  {p.venue} · {p.date}
                </p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                {p.file && (
                  <p className="project-links">
                    <a href={p.file} target="_blank" rel="noreferrer">
                      View document
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
