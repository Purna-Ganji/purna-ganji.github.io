import { experience } from '../data/experience.js';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Work experience</h2>
        <div className="timeline">
          {experience.map((job) => (
            <article key={job.role + job.org} className="timeline-card glass with-logo">
              {job.logo && (
                <div className="logo-hex" aria-hidden="true">
                  <img src={job.logo} alt="" loading="lazy" />
                </div>
              )}
              <div>
                <p className="meta">
                  {job.period} · {job.place}
                  {job.current && <span className="now">Current</span>}
                </p>
                <h3>
                  {job.role} <span>· {job.org}</span>
                </h3>
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {job.links && (
                  <p className="project-links">
                    {job.links.map((l) => (
                      <a key={l.href} href={l.href} {...(l.href.startsWith('#') ? {} : { target: '_blank', rel: 'noreferrer' })}>
                        {l.label}
                      </a>
                    ))}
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
