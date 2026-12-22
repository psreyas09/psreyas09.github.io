import { profile } from '../data/profile';

export default function Education() {
  return (
    <section id="education" className="editorial-section" aria-labelledby="education-heading">
      <div className="container editorial-grid">
        <div className="section-aside">
          <span className="section-index">04</span>
          <h2 id="education-heading" className="section-title">
            Education
          </h2>
        </div>

        <div className="edu-list">
          {profile.education.map((item) => (
            <article className="edu-item" key={item.institution}>
              <div className="timeline-date">{item.period}</div>
              <div>
                <h3 className="edu-degree">{item.degree}</h3>
                <p className="edu-school">{item.institution}</p>
                <p className="edu-detail">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
