import { ArrowUpRight, Download } from 'lucide-react';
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

        <div className="contact-inline-row">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="hero-link">
              <span>{profile.email}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-link"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={profile.dotfiles}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-link"
          >
            <span>Dotfiles</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-link"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={profile.resumeUrl}
            download="Sreyas_P_Resume.pdf"
            className="hero-link"
          >
            <Download size={14} aria-hidden="true" />
            <span>Résumé</span>
          </a>
        </div>
      </div>
    </section>
  );
}
