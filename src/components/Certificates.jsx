import { recognition, secondaryRecognition } from '../data/achievements';

export default function Certificates() {
  return (
    <section id="recognition" className="editorial-section" aria-labelledby="recognition-heading">
      <div className="container editorial-grid">
        <div className="section-aside">
          <span className="section-index">05</span>
          <h2 id="recognition-heading" className="section-title">
            Recognition
          </h2>
        </div>

        <div>
          <div className="recognition-table" role="list">
            {recognition.map((item) => (
              <div className="recognition-row" role="listitem" key={`${item.title}-${item.year}`}>
                <div className="cert-title">
                  {item.title}
                  <span className="cert-sub">{item.detail}</span>
                </div>
                <div className="cert-issuer">{item.issuer}</div>
                <div className="cert-year">{item.year}</div>
              </div>
            ))}
          </div>

          <p className="recognition-secondary">
            Also:{' '}
            {secondaryRecognition
              .map((item) => `${item.title} (${item.issuer}, ${item.year})`)
              .join(' · ')}
          </p>
        </div>
      </div>
    </section>
  );
}
