import { education, certificates, coursework } from '../data/experience.js';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="edu-grid">
          {education.map((e) => (
            <article key={e.degree} className="timeline-card glass with-logo">
              {e.logo && (
                <div className="logo-hex" aria-hidden="true">
                  <img src={e.logo} alt="" loading="lazy" />
                </div>
              )}
              <div>
                <p className="meta">{e.period}</p>
                <h3>{e.degree}</h3>
                <p className="muted">{e.org}</p>
                {e.detail && <p>{e.detail}</p>}
              </div>
            </article>
          ))}
          <article className="timeline-card glass">
            <p className="meta">Graduate certificates · Missouri State University</p>
            <ul className="cert-list">
              {certificates.map((c) => (
                <li key={c.name}>
                  <strong>{c.name}</strong>
                  <span className="muted"> · {c.detail}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="timeline-card glass">
            <p className="meta">Relevant coursework</p>
            <ul className="pill-list">
              {coursework.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
