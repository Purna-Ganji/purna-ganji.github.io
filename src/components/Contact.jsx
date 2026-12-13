import { profile } from '../data/profile.js';

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-inner">
        <h2 className="section-title">Let's talk</h2>
        <p className="prose">
          Open to GIS, remote sensing and UAV roles, and to research collaborations in GeoAI. References are
          available on request.
        </p>
        <div className="btn-row center">
          <a className="btn primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          {profile.links.linkedin && (
            <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          {profile.links.github && (
            <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
