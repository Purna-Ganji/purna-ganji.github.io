import { projects } from '../data/projects.js';
import ProjectImage from './ProjectImage.jsx';

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured projects</h2>
        <div className="featured-grid">
          {featured.map((p) => (
            <a key={p.slug} className="featured-card" href={`#/project/${p.slug}`}>
              <ProjectImage src={p.image} title={p.title} className="card-img" />
              <div className="card-body">
                <div className="tag-row">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <span className="read-more">Read case study →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
