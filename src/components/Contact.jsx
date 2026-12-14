import { profile } from '../data/profile.js';
import Honeycomb from './Honeycomb.jsx';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-card glass">
          <div>
            <h2 className="section-title">Contact</h2>
            <p className="contact-copy">
              I'm interested in data science and analytics, geospatial and remote sensing analytics, and AI/ML roles that value
              responsible data practices. References are available on request.
            </p>
            <ul className="contact-list">
              <li>
                <span>Email</span> <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              {profile.links.linkedin && (
                <li>
                  <span>LinkedIn</span>{' '}
                  <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                    linkedin.com/in/purna-ganji-949138365
                  </a>
                </li>
              )}
              {profile.links.github && (
                <li>
                  <span>GitHub</span>{' '}
                  <a href={profile.links.github} target="_blank" rel="noreferrer">
                    github.com/Purna-Ganji
                  </a>
                </li>
              )}
            </ul>
          </div>
          <Honeycomb items={profile.social} size="sm" />
        </div>
      </div>
    </section>
  );
}
