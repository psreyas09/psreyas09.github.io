import { internships, roles } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="editorial-section" aria-labelledby="experience-heading">
      <div className="container editorial-grid">
        <div className="section-aside">
          <span className="section-index">03</span>
          <h2 id="experience-heading" className="section-title">
            Experience
          </h2>
        </div>

        <div>
          <h3 className="project-index-heading" style={{ marginBottom: '1rem' }}>
            Internships
          </h3>
          <div className="timeline-list">
            {internships.map((item) => (
              <article className="timeline-item" key={`${item.role}-${item.organization}`}>
                <div className="timeline-date">{item.period}</div>
                <div>
                  <h4 className="timeline-role">{item.role}</h4>
                  <p className="timeline-org">{item.organization}</p>
                  {item.description && <p className="timeline-desc">{item.description}</p>}
                  {item.highlights.length > 0 && (
                    <ul className="timeline-bullets">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>

          <h3 className="project-index-heading" style={{ marginTop: '2.5rem', marginBottom: '1rem' }}>
            IEEE Roles
          </h3>
          <div className="timeline-list">
            {roles.map((item) => (
              <article className="timeline-item" key={`${item.role}-${item.organization}`}>
                <div className="timeline-date">{item.period}</div>
                <div>
                  <h4 className="timeline-role">{item.role}</h4>
                  <p className="timeline-org">{item.organization}</p>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
