import { ArrowUpRight } from 'lucide-react';
import { featuredProject, projects } from '../data/projects';
import { profile } from '../data/profile';

export default function ProjectSection() {
  return (
    <section id="work" className="editorial-section" aria-labelledby="work-heading">
      <div className="container editorial-grid">
        <div className="section-aside">
          <span className="section-index">02</span>
          <h2 id="work-heading" className="section-title">
            Selected Work
          </h2>
        </div>

        <div>
          {/* Featured Project */}
          <article className="featured-project" aria-labelledby="featured-project-title">
            <div className="featured-header">
              <h3 id="featured-project-title" className="featured-title">
                {featuredProject.name}
              </h3>
              <span className="status-tag">{featuredProject.status}</span>
            </div>

            <p className="featured-summary">{featuredProject.summary}</p>
            <p className="featured-outcome">{featuredProject.outcome}</p>

            <div className="detail-block" style={{ marginTop: '1.25rem', maxWidth: '65ch' }}>
              <h4>Contribution</h4>
              <p>{featuredProject.contribution}</p>
            </div>

            <p className="tech-line">{featuredProject.tech.join(' · ')}</p>

            <div className="project-links">
              {featuredProject.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </article>

          {/* Remaining 4 Projects — open & scannable */}
          <div className="project-index">
            {projects.map((project) => (
              <article className="project-static-row" key={project.id}>
                <span className="project-row-num">{project.number}</span>
                <div className="project-static-body">
                  <div className="project-row-title-line">
                    <h3 className="project-row-title">{project.name}</h3>
                    <span className="project-row-status">{project.status}</span>
                  </div>
                  <p className="project-row-brief">{project.summary}</p>
                  <p className="project-contribution">
                    <strong>Contribution:</strong> {project.contribution}
                  </p>
                  <div className="project-footer-line">
                    <span className="mono-meta">{project.tech.join(' · ')}</span>
                    <div className="project-links-inline">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="tech-line" style={{ marginTop: '1.5rem' }}>
            Environment:{' '}
            <a
              href={profile.dotfiles}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
              style={{ fontSize: 'inherit' }}
            >
              <span>dotfiles</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>{' '}
            — Niri &amp; Linux desktop configuration.
          </p>
        </div>
      </div>
    </section>
  );
}
