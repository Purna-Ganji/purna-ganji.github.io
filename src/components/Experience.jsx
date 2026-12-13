import { experience } from '../data/experience.js';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experience.map((job) => (
            <article key={job.role + job.org} className="timeline-card glass">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
