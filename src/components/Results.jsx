import { profile } from '../data/profile.js';

export default function Results() {
  return (
    <section className="section section-tight" aria-labelledby="results-title">
      <div className="container">
        <h2 id="results-title" className="section-title">Results</h2>
        <div className="stats-grid">
          {profile.highlights.map((h) => (
            <article key={h.label} className="stat glass">
              <h3>{h.value}</h3>
              <p>{h.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
