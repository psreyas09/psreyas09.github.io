import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { featuredProject, projects, experiments } from '../data/projects';

export default function ProjectSection() {
  const [expandedId, setExpandedId] = useState('neethi');

  const toggleProject = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="work" className="editorial-section" aria-labelledby="work-heading">
      <div className="container editorial-grid">
        <div className="section-aside">
          <span className="section-index">02</span>
          <h2 id="work-heading" className="section-title">
            Selected Work
          </h2>
          <p className="section-note">Verified repositories and live projects — from full-stack tools to microcontroller firmware.</p>
        </div>

        <div>
          {/* Featured Editorial Spread */}
          <article className="featured-project" aria-labelledby="featured-project-title">
            <div className="featured-header">
              <h3 id="featured-project-title" className="featured-title">
                {featuredProject.name}
              </h3>
              <span className="status-tag">{featuredProject.status}</span>
            </div>

            <p className="featured-summary">{featuredProject.summary}</p>

            <div className="featured-columns">
              <div className="detail-block">
                <h4>Why I built it</h4>
                <p>{featuredProject.motivation}</p>
              </div>
              <div className="detail-block">
                <h4>My contribution</h4>
                <p>{featuredProject.contribution}</p>
              </div>
            </div>

            <div className="arch-strip" aria-label="Architecture pipeline">
              <span className="mono-label">Flow:</span>
              {featuredProject.architecture.map((node, i) => (
                <span key={node}>
                  <span className="arch-node">{node}</span>
                  {i < featuredProject.architecture.length - 1 ? ' → ' : ''}
                </span>
              ))}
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

          {/* Expandable Index */}
          <div className="project-index">
            <h3 className="project-index-heading">More projects</h3>
            {projects.map((project) => {
              const isOpen = expandedId === project.id;
              return (
                <div className="project-row" key={project.id}>
                  <button
                    type="button"
                    className="project-row-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`project-panel-${project.id}`}
                    onClick={() => toggleProject(project.id)}
                  >
                    <span className="project-row-num">{project.number}</span>
                    <span className="project-row-main">
                      <span className="project-row-title-line">
                        <span className="project-row-title">{project.name}</span>
                        <span className="project-row-status">{project.status}</span>
                      </span>
                      <span className="project-row-brief">{project.brief}</span>
                    </span>
                    <ChevronDown
                      size={18}
                      className="project-row-chevron"
                      data-open={isOpen}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div id={`project-panel-${project.id}`} className="project-row-panel">
                      {project.disclaimer && (
                        <p className="project-disclaimer">{project.disclaimer}</p>
                      )}
                      <div className="project-expanded-grid">
                        <div>
                          <h4>Motivation</h4>
                          <p>{project.motivation}</p>
                        </div>
                        <div>
                          <h4>Contribution</h4>
                          <p>{project.contribution}</p>
                        </div>
                      </div>
                      <p className="tech-line">{project.tech.join(' · ')}</p>
                      <div className="project-links">
                        {project.links.map((link) => (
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
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Smaller experiments */}
          <div className="experiments-block">
            <h3 className="project-index-heading">Experiments &amp; smaller tools</h3>
            <div className="experiments-list">
              {experiments.map((item) => (
                <article className="experiment-item" key={item.id}>
                  <div className="experiment-top">
                    <span className="experiment-name">{item.name}</span>
                    <span className="mono-meta">{item.type}</span>
                  </div>
                  <p className="experiment-desc">{item.desc}</p>
                  <div className="project-links" style={{ marginTop: '0.5rem', gap: '1rem' }}>
                    <span className="mono-meta">{item.tech}</span>
                    {item.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        style={{ fontSize: '0.8rem' }}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
