'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import './PartnerHero.css';

const AnimatedCounter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animationFrameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easedProgress * end));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return (
    <h2 className="stat-value">
      {count}{suffix}
    </h2>
  );
};

const PartnerHero = () => {
  // Skeleton loading states
  const [isLoading, setIsLoading] = useState(true);
  const [isLogoLoading, setIsLogoLoading] = useState(true);

  // Simulate initial load / data fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-container">
        
        {/* Partnership Header */}
        <div className="hero-header">
          <span className="accent-bar"></span>
          <span className="brand-name1">DevicePulse.AI</span>
          <span className="plus-sign">+</span>
          
          <a 
            href="https://www.deviceauthority.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="partner-logo-link"
          >
            {isLogoLoading && (
              <div className="hero-skeleton partner-logo-skeleton" />
            )}
            <Image
              src="/images/Partner/deviceauthority.jpg"
              alt="Device Authority Logo"
              className={`partner-logo-img ${isLogoLoading ? 'hidden' : 'visible'}`}
              width={200}
              height={80}
              
              onLoad={() => setIsLogoLoading(false)}
            />
          </a>
        </div>

        {/* Main Title */}
        <h1 className="hero-title">
          Build Smarter Device Solutions, Together
        </h1>

        {/* Description */}
        <p className="hero-description">
          <strong>DevicePulse.AI</strong> and <strong>Device Authority</strong> combine AI-powered fleet monitoring with trusted device identity – improving reliability, security, and compliance.
        </p>

        {/* Call to Action Button */}
        <div className="cta-wrapper">
          <button className="cta-button">Become A Partner</button>
        </div>

        {/* Enhanced Stats Cards / Skeletons */}
        <div className="stats-grid">
          <div className="stat-item">
            {isLoading ? (
              <>
                <div className="hero-skeleton stat-value-skeleton" />
                <div className="hero-skeleton stat-label-skeleton" />
              </>
            ) : (
              <>
                <AnimatedCounter end={500} suffix="+" />
                <p className="stat-label">Devices Deployed</p>
              </>
            )}
          </div>

          <div className="stat-divider"></div>

          <div className="stat-item">
            {isLoading ? (
              <>
                <div className="hero-skeleton stat-value-skeleton" />
                <div className="hero-skeleton stat-label-skeleton" />
              </>
            ) : (
              <>
                <AnimatedCounter end={10} suffix="+" />
                <p className="stat-label">Countries Reached</p>
              </>
            )}
          </div>

          <div className="stat-divider"></div>

          <div className="stat-item">
            {isLoading ? (
              <>
                <div className="hero-skeleton stat-value-skeleton" />
                <div className="hero-skeleton stat-label-skeleton" />
              </>
            ) : (
              <>
                <AnimatedCounter end={95} suffix="%" />
                <p className="stat-label">Root Cause Accuracy</p>
              </>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PartnerHero;