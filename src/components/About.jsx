import { profile } from '../data/profile';
import { skillGroups } from '../data/skills';

export default function About() {
  return (
    <section id="about" className="editorial-section" aria-labelledby="about-heading">
      <div className="container editorial-grid">
        <div className="section-aside">
          <span className="section-index">01</span>
          <h2 id="about-heading" className="section-title">
            About
          </h2>
          <p className="section-note">Background and the tools I actually use or am currently learning.</p>
        </div>

        <div>
          <div className="about-prose">
            {profile.about.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="skills-ledger" aria-label="Technical background by category">
            {skillGroups.map((group) => (
              <div className="skill-row" key={group.category}>
                <div className="skill-category">{group.category}</div>
                <div className="skill-groups">
                  <div className="skill-line">
                    <span className="skill-tier">used</span>
                    {group.used.join(', ')}
                  </div>
                  {group.exploring.length > 0 && (
                    <div className="skill-line">
                      <span className="skill-tier">exploring</span>
                      {group.exploring.join(', ')}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="skill-legend">
            Separated into tools used in coursework/projects vs. areas currently being explored — no arbitrary percentages.
          </p>
        </div>
      </div>
    </section>
  );
}
