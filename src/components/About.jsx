import { profile } from '../data/profile.js';
import { education, presentations } from '../data/experience.js';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div>
          <h2 className="section-title">About</h2>
          {profile.about.map((p, i) => (
            <p key={i} className="prose">
              {p}
            </p>
          ))}
          <ul className="focus-list">
            {profile.focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        <aside className="side-card">
          <h3>Education</h3>
          {education.map((e) => (
            <div key={e.degree} className="side-item">
              <strong>{e.degree}</strong>
              <span>{e.org}</span>
              <span className="muted">{e.period}</span>
              {e.detail && <span className="muted">{e.detail}</span>}
            </div>
          ))}

          <h3>Presentations</h3>
          {presentations.map((p) => (
            <div key={p.title} className="side-item">
              {p.file ? (
                <a href={p.file} target="_blank" rel="noreferrer">
                  <strong>{p.title}</strong>
                </a>
              ) : (
                <strong>{p.title}</strong>
              )}
              <span className="muted">
                {p.venue} · {p.date}
              </span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
