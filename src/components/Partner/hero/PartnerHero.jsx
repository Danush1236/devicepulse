import React from 'react';
import './PartnerHero.css';
import Image from 'next/image';

const PartnerHero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* Partnership Header with Device Authority Image Link */}
        <div className="hero-header">
          <span className="accent-bar"></span>
          <span className="brand-name1">DevicePulse.AI</span>
          <span className="plus-sign">+</span>
          
          {/* Clickable Device Authority Logo Image */}
          <a 
            href="https://www.deviceauthority.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="partner-logo-link"
          >
            <Image
              src="/images/Partner/deviceauthority.jpg"
              alt="Device Authority Logo"
              className="partner-logo-img"
              width={200}
              height={80}
            />
          </a>
        </div>

        {/* Main Title */}
        <h1 className="hero-title">
          Build Smarter Device Solutions, Together
        </h1>

        {/* Description */}
        <p className="hero-description">
          <strong>DevicePulse.AI</strong> and <strong>Device Authority</strong> combine AI-powered fleet monitoring with trusted device identity – improving reliability, security, and compliance
        </p>

        {/* Call to Action Button */}
        <div className="cta-wrapper">
          <button className="cta-button">Become A Partner</button>
        </div>

        {/* Metrics Grid */}
        <div className="stats-grid">
          <div className="stat-item">
            <h2 className="stat-value">500+</h2>
            <p className="stat-label">Devices Deployed</p>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-item">
            <h2 className="stat-value">10+</h2>
            <p className="stat-label">Countries Reached</p>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-item">
            <h2 className="stat-value">95%</h2>
            <p className="stat-label">Root Cause Accuracy</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerHero;