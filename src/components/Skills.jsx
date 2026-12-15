import { skills, languages } from '../data/skills.js';

// White logos sit on a small badge in the brand colour; wide wordmarks are too small to read, so they're left out.
const WHITE = ['python.svg', 'javascript.svg', 'html5.svg', 'css3.svg', 'github.svg'];
const WORDMARK = ['metashape.png', 'zoom.svg', 'envi.avif', 'windows-server-2019.svg', 'cisco.svg', 'dji-terra.webp', 'jupyter.svg', 'active-directory.svg', 'teamdynamix.svg'];
const file = (icon) => icon.split('/').pop();

// Raj-style glass cards (one per group), with scannable chips instead of a comma list.
// A chip shows the tool's logo when the skill has one.
export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Technical skills</h2>
        <div className="skills-cols">
          {skills.map((s) => (
            <article key={s.group} className="glass skill-card">
              <h3>{s.group}</h3>
              <ul className="chip-list">
                {s.items.map((it) => {
                  const icon = it.icon && !WORDMARK.includes(file(it.icon)) ? it.icon : null;
                  const white = icon && WHITE.includes(file(icon));
                  return (
                    <li key={it.name} className={icon ? 'skill-chip has-icon' : 'skill-chip'}>
                      {icon &&
                        (white ? (
                          <span className="chip-badge" style={{ background: it.color }}>
                            <img src={icon} alt="" loading="lazy" />
                          </span>
                        ) : (
                          <img src={icon} alt="" loading="lazy" />
                        ))}
                      {it.name}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
          <article className="glass skill-card">
            <h3>Languages spoken</h3>
            <ul className="chip-list">
              {languages.map((l) => (
                <li key={l} className="skill-chip">
                  {l}
                </li>
              ))}
            </ul>
            <p className="note">Fluent in English and Telugu; conversational Hindi and Spanish.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
