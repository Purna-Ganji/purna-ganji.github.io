// Renders an online project report from src/data/reports.js.

function Item({ item }) {
  if (Array.isArray(item)) {
    const [label, text] = item;
    return (
      <li>
        <strong>{label}:</strong> {text}
      </li>
    );
  }
  return <li>{item}</li>;
}

function Flow({ flow }) {
  return (
    <figure className="flow" aria-label={flow.steps.map((s) => s[0]).join(', then ')}>
      <ol className="flow-steps">
        {flow.steps.map(([name, text], i) => (
          <li key={name} className={i === flow.highlight ? 'flow-step key' : 'flow-step'}>
            <strong>{name}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      {flow.loop && (
        <figcaption className="flow-loop">
          <span aria-hidden="true">↺</span> {flow.loop}
        </figcaption>
      )}
    </figure>
  );
}

export default function Report({ report }) {
  return (
    <div className="report">
      {report.facts && (
        <dl className="report-facts glass">
          {report.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}

      {report.sections.map((s) => {
        const List = s.list?.ordered ? 'ol' : 'ul';
        return (
          <section key={s.heading} className="report-section">
            <h2>{s.heading}</h2>
            {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {s.flow && <Flow flow={s.flow} />}
            {s.list && (
              <List className="report-list">
                {s.list.items.map((it) => (
                  <Item key={Array.isArray(it) ? it[0] : it} item={it} />
                ))}
              </List>
            )}
            {s.table && (
              <div className="table-wrap">
                <table className="report-table">
                  <thead>
                    <tr>
                      {s.table.head.map((h) => (
                        <th key={h} scope="col">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r) => (
                      <tr key={r[0]}>
                        {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.after && <p>{s.after}</p>}
          </section>
        );
      })}
    </div>
  );
}
