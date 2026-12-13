import { profile } from '../data/profile.js';
import { education, presentations } from '../data/experience.js';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About</h2>
        <div className="about-grid">
          <div className="about-blocks">
            {profile.about.map((a) => (
              <div key={a.title} className="panel about-block">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>

          <aside className="panel side-card">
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

        <ul className="stats">
          {profile.highlights.map((h) => (
            <li key={h.label} className="panel">
              <strong className="glow">{h.value}</strong>
              <span>{h.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
