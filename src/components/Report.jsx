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
      <ol className="flow-steps" style={{ '--n': flow.steps.length }}>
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

// Horizontal bars: one row per item, length relative to the largest value.
function Bars({ bars }) {
  const max = Math.max(...bars.items.map(([, v]) => v));
  const unit = bars.unit || '';
  return (
    <ul className="bars" aria-label="Bar chart">
      {bars.items.map(([label, v]) => (
        <li key={label} className={label === bars.highlight ? 'hl' : undefined}>
          <span className="bar-label">{label}</span>
          <span className="bar-track">
            <span className="bar-fill" style={{ width: `${(v / max) * 100}%` }} />
          </span>
          <span className="bar-value">
            {v.toLocaleString('en-US')}
            {unit}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Vertical columns for an hour-of-day profile (index = hour).
function Columns({ columns }) {
  const { values, highlightFrom, highlightTo, legend } = columns;
  const max = Math.max(...values);
  const peak = values.indexOf(max);
  return (
    <figure className="columns-chart">
      <div className="cols" role="img" aria-label={`By hour of day, peaking at ${max} at hour ${peak}`}>
        {values.map((v, h) => (
          <div key={h} className="col">
            <div
              className={h >= highlightFrom && h <= highlightTo ? 'col-bar hl' : 'col-bar'}
              style={{ height: `${(v / max) * 100}%` }}
              title={`${h}:00 · ${v}`}
            >
              {h === peak && <span className="col-peak">{v}</span>}
            </div>
            <span className="col-x">{h}</span>
          </div>
        ))}
      </div>
      {legend && (
        <figcaption className="legend">
          <i className="hl" /> {legend[0]} <i /> {legend[1]}
        </figcaption>
      )}
    </figure>
  );
}

export default function Report({ report }) {
  return (
    <div className="report">
      {report.stats && (
        <div className="report-stats">
          {report.stats.map(([v, l]) => (
            <div key={v} className="stat glass">
              <strong>{v}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
      )}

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
        const H = s.level === 3 ? 'h3' : 'h2';
        return (
          <section key={s.heading} className={s.level === 3 ? 'report-section sub' : 'report-section'}>
            <H>{s.heading}</H>
            {s.image && (
              <figure className="report-figure">
                {s.image.zoom ? (
                  <a href={s.image.src} target="_blank" rel="noreferrer">
                    <img src={s.image.src} alt={s.image.caption} loading="lazy" />
                  </a>
                ) : (
                  <img src={s.image.src} alt={s.image.caption} loading="lazy" />
                )}
                <figcaption>{s.image.caption}</figcaption>
              </figure>
            )}
            {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {s.flow && <Flow flow={s.flow} />}
            {s.bars && <Bars bars={s.bars} />}
            {s.columns && <Columns columns={s.columns} />}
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
            {s.pills && (
              <ul className="pill-list">
                {s.pills.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {s.after && <p>{s.after}</p>}
          </section>
        );
      })}
    </div>
  );
}
