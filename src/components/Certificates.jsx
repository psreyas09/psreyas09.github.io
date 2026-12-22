import { useMemo, useState } from 'react';
import { achievements, achievementCategories } from '../data/achievements';

const INITIAL_VISIBLE = 12;

export default function Certificates() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return achievements;
    return achievements.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const visibleItems = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hasMore = filtered.length > INITIAL_VISIBLE;

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setShowAll(false);
  };

  return (
    <section id="certificates" className="editorial-section" aria-labelledby="certificates-heading">
      <div className="container editorial-grid">
        <div className="section-aside">
          <span className="section-index">05</span>
          <h2 id="certificates-heading" className="section-title">
            Certificates
          </h2>
          <p className="section-note">
            {achievements.length} deduplicated entries extracted from the provided certificates folder.
          </p>
        </div>

        <div>
          <p className="cert-note">
            Details are cross-checked against the certificates provided for review. Personal IDs, member numbers,
            signatures, and raw document scans are kept private and are not linked publicly without approval.
          </p>

          <div className="filter-bar" role="group" aria-label="Filter certificates by category">
            {achievementCategories.map((category) => (
              <button
                key={category}
                type="button"
                className="filter-btn"
                aria-pressed={selectedCategory === category}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="cert-table" role="list">
            {visibleItems.map((item) => (
              <div className="cert-row" role="listitem" key={`${item.title}-${item.year}`}>
                <div className="cert-title">
                  {item.title}
                  {item.subtitle && <span className="cert-sub">{item.subtitle}</span>}
                </div>
                <div className="cert-issuer">{item.issuer}</div>
                <div className="cert-category">{item.category}</div>
                <div className="cert-year">{item.year}</div>
              </div>
            ))}
          </div>

          {hasMore && (
            <div className="cert-toggle-wrap">
              <button
                type="button"
                className="text-btn"
                onClick={() => setShowAll((prev) => !prev)}
                aria-expanded={showAll}
              >
                {showAll ? 'Show fewer' : `Show all ${filtered.length} entries`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
