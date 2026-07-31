import React from 'react';
import './KeyBenefits.css';

const benefitsData = [
  {
    number: '01',
    title: 'AI-Powered Fleet Intelligence',
    description: 'Gain real-time visibility into fleet health with AI-driven diagnostics and predictive analytics.'
  },
  {
    number: '02',
    title: 'Trusted Device Identity',
    description: 'Automate device identity and certificate lifecycle management across connected devices.'
  },
  {
    number: '03',
    title: 'Compliance Ready',
    description: 'Support compliance with the EU Cyber Resilience Act (CRA), NIS2, DORA, NIST, and ISO 27001/27400 through operational and identity evidence.'
  },
  {
    number: '04',
    title: 'One Unified Evidence Trail',
    description: 'Health records and identity records are combined into a single audit-ready evidence trail.'
  }
];

export default function KeyBenefits() {
  return (
    <section className="kb-section">
      <div className="kb-container">
        
        {/* Top Header Area */}
        <div className="kb-header">
          <div className="kb-badge">
            <span className="kb-dot"></span>
            KEY BENEFITS
          </div>
          <h2 className="kb-title">What No One Else In The Market Offers.</h2>
          <p className="kb-subtitle">
            Scored against 14 capabilities across 6 mid-market alternatives. These are the six that matter most to a fleet operator facing a compliance deadline.
          </p>
        </div>

        {/* Grid of Cards */}
        <div className="kb-grid">
          {benefitsData.map((benefit) => (
            <div key={benefit.number} className="kb-card">
              <span className="kb-card-number">{benefit.number}</span>
              <h3 className="kb-card-title">{benefit.title}</h3>
              <p className="kb-card-description">{benefit.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}