import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container hero-grid">
        <div>
          <p className="hero-kicker">
            <MapPin size={13} aria-hidden="true" />
            <span>{profile.location}</span>
          </p>
          <h1 className="hero-title">
            Hi, I’m <em>Sreyas</em>.
          </h1>
          <p className="hero-lead">{profile.hero.lead}</p>
          <p className="hero-sub">{profile.hero.sub}</p>

          <div className="hero-links">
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

        <aside className="hero-meta-panel" aria-label="Profile summary">
          <div className="meta-row">
            <span className="mono-label">Studying</span>
            <span className="meta-value">B.Tech CSE · {profile.batch}</span>
          </div>
          <div className="meta-row">
            <span className="mono-label">Institution</span>
            <span className="meta-value">{profile.college}</span>
          </div>
          <div className="meta-row">
            <span className="mono-label">Focus areas</span>
            <span className="meta-value">Web applications, AI/ML experiments, and embedded systems</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
