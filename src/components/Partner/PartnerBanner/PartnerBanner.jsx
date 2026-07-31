import React from 'react';
import './PartnerBanner.css';

const PartnerBanner = () => {
  return (
    <div className="partner-banner-wrapper">
      <div className="partner-banner-container">
        
        {/* Animated Tech Visuals */}
        <div className="tech-grid-background"></div>
        <div className="tech-glow-orb"></div>

        {/* Banner Content */}
        <div className="partner-content-inner">
          
          {/* Top Partner Badge with Pulse Effect */}
          <div className="partner-badge">
            <span className="badge-dot-wrapper">
              <span className="badge-dot"></span>
              <span className="badge-ping"></span>
            </span>
            <span className="badge-text">OUR NEW PARTNER</span>
          </div>

          {/* Main Heading & Logo Row */}
          <div className="partner-heading-row">
            <h2 className="partner-heading-text">Meet Our Strategic Partner</h2>
            <div className="partner-logo-box">
                <a 
            href="https://www.deviceauthority.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="partner-logo-link"
          >
            <img 
              src="/images/Partner/deviceauthority.jpg" 
              alt="Device Authority" 
              className="partner-logo-img" 
            />
          </a>
            </div>
          </div>

          {/* Narrative Description Text */}
          <p className="partner-description-text">
            <strong>Device Authority</strong> extends <strong>DevicePulse.AI</strong> beyond fleet health by adding automated device identity and certificate lifecycle management. Together, both platforms help organisations monitor device health, establish trusted identities, and simplify regulatory compliance through a unified operational approach.
          </p>

        </div>
      </div>
    </div>
  );
};

export default PartnerBanner;