import { profile } from '../data/profile.js';
import Honeycomb from './Honeycomb.jsx';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <div className="panel contact-card">
          <h2 className="section-title">Contact</h2>
          <p className="prose">
            Open to GIS, remote sensing, GeoAI and IT roles, and to research collaborations. References are available on
            request.
          </p>
          <ul className="contact-list">
            <li>
              Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            {profile.links.linkedin && (
              <li>
                LinkedIn:{' '}
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn profile
                </a>
              </li>
            )}
            {profile.links.github && (
              <li>
                GitHub:{' '}
                <a href={profile.links.github} target="_blank" rel="noreferrer">
                  github.com/Purna-Ganji
                </a>
              </li>
            )}
          </ul>
        </div>
        <div className="panel contact-card">
          <h2 className="section-title">Social media</h2>
          <p className="prose">Find me or message me on any of these.</p>
          <Honeycomb items={profile.social} size="lg" />
        </div>
      </div>
    </section>
  );
}
