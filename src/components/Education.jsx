import { education, presentations, coursework } from '../data/experience.js';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Education and presentations</h2>
        <div className="edu-grid">
          {education.map((e) => (
            <article key={e.degree} className="timeline-card glass">
              <p className="meta">{e.period}</p>
              <h3>{e.degree}</h3>
              <p className="muted">{e.org}</p>
              {e.detail && <p>{e.detail}</p>}
            </article>
          ))}
          <article className="timeline-card glass">
            <p className="meta">Graduate coursework</p>
            <ul className="pill-list">
              {coursework.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </article>
          <article className="timeline-card glass">
            <p className="meta">Presentations</p>
            <ul>
              {presentations.map((p) => (
                <li key={p.title}>
                  {p.file ? (
                    <a href={p.file} target="_blank" rel="noreferrer">
                      {p.title}
                    </a>
                  ) : (
                    <strong>{p.title}</strong>
                  )}
                  <br />
                  <span className="muted">
                    {p.venue} · {p.date}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
