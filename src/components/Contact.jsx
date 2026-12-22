import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

export default function Contact() {
  return (
    <section id="contact" className="editorial-section" aria-labelledby="contact-heading">
      <div className="container editorial-grid">
        <div className="section-aside">
          <span className="section-index">06</span>
          <h2 id="contact-heading" className="section-title">
            Contact
          </h2>
        </div>

        <div>
          <p className="contact-heading">Have something interesting in mind? Let’s talk.</p>
          <p className="contact-copy">
            Always happy to chat about web projects, open-source contributions, embedded experiments, or student
            collaborations.
          </p>

          <div className="contact-list">
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="contact-item">
                <span className="contact-label">Email</span>
                <span className="contact-value">
                  {profile.email}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </a>
            )}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="contact-label">GitHub</span>
              <span className="contact-value">
                github.com/psreyas09
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">
                linkedin.com/in/psreyas09
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
