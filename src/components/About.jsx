import { profile } from '../data/profile.js';

export default function About() {
  return (
    <section id="about" className="section section-tight">
      <div className="container">
        <h2 className="section-title">What I do</h2>
        <div className="focus-grid">
          {profile.about.map((a) => (
            <article key={a.title} className="glass focus-card">
              <span className="hex-dot" aria-hidden="true" />
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
