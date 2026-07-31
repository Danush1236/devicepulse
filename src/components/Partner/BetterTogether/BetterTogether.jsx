import React from 'react';
import { ShieldCheck, Check } from 'lucide-react';
import './BetterTogether.css';

const BetterTogether = () => {
  const devicePulseFeatures = [
    'AI-powered root-cause identification',
    'Predictive fleet health analytics',
    '24/7 managed fleet operations',
    'OTA update and remediation management',
    'Compliance-ready operational evidence',
  ];

  const deviceAuthorityFeatures = [
    'Automated device identity',
    'Certificate lifecycle management',
    'Device trust',
    'SBOM-driven assurance',
    'Identity life-cycle evidence',
  ];

  return (
    <section className="bt-section">
      <div className="bt-container">
        
        {/* Top Header */}
        <div className="bt-header">
          <div className="bt-pill-tag">
            <span className="bt-pill-dot"></span>
            <span>BETTER TOGETHER</span>
          </div>
          <h2 className="bt-title">
            Smarter Monitoring. <span className="bt-title-accent">Stronger Security.</span>
          </h2>
          <p className="bt-subtitle">
            <strong>DevicePulse.AI</strong> detects issues before they become disruptions, while Device Authority ensures every connected device is trusted and secure.
          </p>
        </div>

        {/* Dynamic Cards Container */}
        <div className="bt-grid">
          
          {/* Card 1: DevicePulse.AI */}
          <div className="bt-card bt-card-pulse">
            <div className="bt-card-badge">Monitoring & Ops</div>
            <div className="bt-card-header">
              <div className="bt-icon-wrapper pulse-icon">
                <ShieldCheck size={22} />
              </div>
              <h3 className="bt-card-title">DevicePulse.AI</h3>
            </div>
            
            <ul className="bt-feature-list">
              {devicePulseFeatures.map((feature, idx) => (
                <li key={idx} className="bt-feature-item">
                  <div className="bt-check-box pulse-check">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Device Authority */}
          <div className="bt-card bt-card-authority">
            <div className="bt-card-badge authority-tag">Trust & Security</div>
            <div className="bt-card-header">
              <div className="bt-icon-wrapper authority-icon">
                <ShieldCheck size={22} />
              </div>
              <h3 className="bt-card-title">Device Authority</h3>
            </div>

            <ul className="bt-feature-list">
              {deviceAuthorityFeatures.map((feature, idx) => (
                <li key={idx} className="bt-feature-item">
                  <div className="bt-check-box authority-check">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Synergy Callout with Apple iOS Spinner */}
        <div className="bt-footer-callout">
          <p>
            Together, these capabilities create a seamless platform combining operational intelligence with trusted device identity.
          </p>
        </div>

      </div>
    </section>
  );
};

export default BetterTogether;