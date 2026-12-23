import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container">
        <div className="hero-content">
          <p className="hero-kicker">
            <span>{profile.name} · {profile.location}</span>
          </p>
          <h1 className="hero-title">
            {profile.hero.headline}
          </h1>
          <p className="hero-sub">{profile.hero.sub}</p>

          <div className="hero-links">
            <a
              href={profile.resumeUrl}
              download="Sreyas_P_Resume.pdf"
              className="resume-btn"
            >
              <Download size={14} aria-hidden="true" />
              <span>Résumé</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-link"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-link"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="hero-link">
                <Mail size={14} aria-hidden="true" />
                <span>Email</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
