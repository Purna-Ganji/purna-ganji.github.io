// Renders a project write-up: a list of sections, each with an optional
// heading, paragraphs and bullet items (from src/data/gis.js and cartography.js).

export default function Writeup({ sections, level = 4 }) {
  const H = `h${level}`;
  return (
    <div className="writeup">
      {sections.map((s, i) => (
        <section key={s.heading || i}>
          {s.heading && <H>{s.heading}</H>}
          {s.paragraphs?.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.items && (
            <ul>
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
