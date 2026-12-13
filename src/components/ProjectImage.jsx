import { useState } from 'react';

// Shows the image if it exists; otherwise a neutral placeholder with the title,
// so the layout still looks right before you add screenshots.
export default function ProjectImage({ src, title, className = '' }) {
  const [ok, setOk] = useState(Boolean(src));

  if (!ok) {
    return (
      <div className={`img-fallback ${className}`} aria-label={title}>
        <span>{title}</span>
      </div>
    );
  }
  return <img className={className} src={src} alt={title} loading="lazy" onError={() => setOk(false)} />;
}
