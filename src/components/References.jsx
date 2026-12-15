import { references } from '../data/experience.js';

export default function References() {
  return (
    <section id="references" className="section">
      <div className="container">
        <h2 className="section-title">References</h2>
        <div className="ref-grid">
          {references.map((r) => (
            <article key={r.name} className="ref-card glass">
              <div className="logo-hex ref-photo" aria-hidden="true">
                <img src={r.photo} alt="" loading="lazy" />
              </div>
              <h3>{r.name}</h3>
              <p className="ref-role">{r.role}</p>
              <p className="muted">
                {r.dept} · {r.org}
              </p>
              <p className="meta">{r.relation}</p>
              <ul className="ref-contact">
                <li>
                  <a href={`mailto:${r.email}`}>{r.email}</a>
                </li>
                <li>
                  <a href={`tel:${r.phone.replace(/[^+\d]/g, '')}`}>{r.phone}</a>
                </li>
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
