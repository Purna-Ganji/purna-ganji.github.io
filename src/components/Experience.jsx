import { experience } from '../data/experience.js';

export default function Experience() {
  return (
    <section id="experience" className="section alt">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.role + job.org} className="panel">
              <div className="tl-head">
                <div>
                  <h3>
                    {job.role}
                    {job.current && <span className="now">Now</span>}
                  </h3>
                  <span className="org">
                    {job.org} · {job.place}
                  </span>
                </div>
                <span className="muted mono">{job.period}</span>
              </div>
              <ul>
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
