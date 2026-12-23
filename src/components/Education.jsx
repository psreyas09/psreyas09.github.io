import { profile } from '../data/profile';

export default function Education() {
  const { education } = profile;

  return (
    <section id="education" className="editorial-section" aria-labelledby="education-heading">
      <div className="container editorial-grid">
        <div className="section-aside">
          <span className="section-index">04</span>
          <h2 id="education-heading" className="section-title">
            Education
          </h2>
        </div>

        <article className="edu-item" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <div className="timeline-date">{education.period}</div>
          <div>
            <h3 className="edu-degree">{education.degree}</h3>
            <p className="edu-school">{education.institution}</p>
            <p className="edu-detail">{education.cgpa}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
