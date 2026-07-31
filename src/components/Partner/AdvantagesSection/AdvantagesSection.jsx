import React from 'react';
import './AdvantagesSection.css';

const AdvantagesSection = () => {
  const cards = [
    {
      iconBg: '#EEF2FF',
      iconColor: '#3B82F6',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
        </svg>
      ),
      title: "Managed-service moat",
      subtitle: "Gets smarter with every fleet",
      subtitleColor: "#2563EB",
      description: "Every new fleet added to DevicePulse.AI sharpens the shared diagnostic AI models. Competitors entering the space start cold — with no historical fleet data to learn from. This advantage compounds over time and cannot be replicated by writing software."
    },
    {
      iconBg: '#F3E8FF',
      iconColor: '#9333EA',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
          <line x1="6" y1="6" x2="6.01" y2="6"></line>
          <line x1="6" y1="18" x2="6.01" y2="18"></line>
        </svg>
      ),
      title: "Managed-service moat",
      subtitle: "We run the fleet — you don't have to",
      subtitleColor: "#7C3AED",
      description: "Operating device fleets 24/7 creates switching costs no self-serve tool can replicate. This is not software you deploy and manage; it's a service with accountability. The six platforms in our comparison all require your team to staff the operations layer."
    },
    {
      iconBg: '#E6F4EA',
      iconColor: '#059669',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      ),
      title: "Compliance depth",
      subtitle: "Evidence built daily, not before an audit",
      subtitleColor: "#166534",
      description: "An accumulated audit-ready evidence trail — health records from DevicePulse.AI, certificate logs from KeyScaler — becomes a multi-year asset. It cannot be retrofitted after a CRA notification arrives. Compliance here is a by-product of good operations, not a scramble."
    }
  ];

  return (
    <section className="advantages-section">
      <div className="advantages-container">
        {/* Header */}
        <div className="advantages-header">
          <div className="advantages-badge">
            <span className="badge-dot"></span>
            <span className="badge-text">ADVANTAGE</span>
          </div>
          <h2 className="advantages-title">
            Three Advantages Competitors Can't Close.
          </h2>
          <p className="advantages-subtitle">
            This isn't a feature gap. These are structural advantages that compound over time - in data, in operations, and in compliance evidence.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="advantages-grid">
          {cards.map((card, index) => (
            <div key={index} className="advantage-card">
              <div 
                className="card-icon-wrapper" 
                style={{ backgroundColor: card.iconBg, color: card.iconColor }}
              >
                {card.icon}
              </div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-subtitle" style={{ color: card.subtitleColor }}>
                {card.subtitle}
              </p>
              <p className="card-description">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;