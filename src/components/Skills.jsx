import { skills, languages } from '../data/skills.js';
import Honeycomb from './Honeycomb.jsx';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Technical stack</h2>
        <div className="skills-grid">
          {skills.map((s) => (
            <div key={s.group} className="panel skill-card">
              <h3>{s.group}</h3>
              <Honeycomb items={s.items} />
            </div>
          ))}
          <div className="panel skill-card">
            <h3>Languages spoken</h3>
            <p className="muted center-note">Fluent in English and Telugu; conversational Hindi and Spanish.</p>
            <Honeycomb items={languages.map((name) => ({ name }))} />
          </div>
        </div>
      </div>
    </section>
  );
}
