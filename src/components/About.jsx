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
        </div>

        <div>
          <p className="about-summary">{profile.about}</p>

          <div className="skills-ledger" aria-label="Core skills">
            {skillGroups.map((group) => (
              <div className="skill-row" key={group.category}>
                <div className="skill-category">{group.category}</div>
                <div className="skill-line">{group.items.join(' · ')}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
