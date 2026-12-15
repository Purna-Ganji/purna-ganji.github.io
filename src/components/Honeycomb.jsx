import { useLayoutEffect, useRef, useState } from 'react';

// A honeycomb of hexagons. Each item: { name, title?, icon?, color?, href? }.
// Measures its width and lays hexagons out in rows, offsetting every other row by half a hexagon.
export default function Honeycomb({ items, size = 'md' }) {
  const ref = useRef(null);
  const [perRow, setPerRow] = useState(items.length);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const measure = () => {
      const cs = getComputedStyle(el);
      const s = parseFloat(cs.getPropertyValue('--s')) || 100;
      const m = parseFloat(cs.getPropertyValue('--m')) || 4;
      const cell = s + 2 * m;
      // Leave room for the half-hexagon offset of odd rows.
      const n = Math.max(1, Math.floor((el.clientWidth - cell / 2) / cell));
      setPerRow(n);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const rows = [];
  for (let i = 0; i < items.length; i += perRow) rows.push(items.slice(i, i + perRow));

  return (
    <div ref={ref} className={`honeycomb ${size}`}>
      {rows.map((row, r) => (
        <div key={r} className={r % 2 ? 'hc-row offset' : 'hc-row'}>
          {row.map((it) => {
            const body = (
              <>
                {it.icon && <img src={it.icon} alt="" loading="lazy" />}
                <span>{it.name}</span>
              </>
            );
            const cls = (it.icon ? 'hex' : 'hex text') + (it.name.length > 22 ? ' long' : '');
            const style = it.color ? { '--hex-bg': it.color } : undefined;
            const label = it.title || it.name;
            return it.href ? (
              <a
                key={it.name}
                className={cls}
                style={style}
                href={it.href}
                target={it.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                title={label}
              >
                {body}
              </a>
            ) : (
              <div key={it.name} className={cls} style={style} title={label}>
                {body}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
