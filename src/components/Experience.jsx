import { internships, leadership, eventParticipation } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="editorial-section" aria-labelledby="experience-heading">
      <div className="container editorial-grid">
        <div className="section-aside">
          <span className="section-index">03</span>
          <h2 id="experience-heading" className="section-title">
            Experience
          </h2>
          <p className="section-note">Internships, IEEE roles, and student community work.</p>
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
                  <p className="timeline-desc">{item.description}</p>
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

          <h3 className="project-index-heading" style={{ marginTop: '2.75rem', marginBottom: '1rem' }}>
            IEEE &amp; Community Roles
          </h3>
          <div className="timeline-list">
            {leadership.map((item) => (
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

          <div className="events-strip">
            <h3 className="project-index-heading">Selected events &amp; volunteering</h3>
            <div className="events-grid">
              {eventParticipation.map((ev) => (
                <div className="event-entry" key={ev.name}>
                  <strong>
                    {ev.name} — {ev.role}
                  </strong>
                  <span>{ev.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
