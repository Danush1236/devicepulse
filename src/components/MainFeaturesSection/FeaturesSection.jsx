"use client";
import React from 'react';
import './FeaturesSection.css';

const AIEngineerFeatureSection = ({ videoSrc }) => {
  return (
    <section className="ai-feature-section">
      <div className="afs-header">
        <div className="afs-badge">
          <span className="afs-badge-dot"></span>
          <span className="afs-badge-text">MAIN FEATURE</span>
        </div>
        <h2 className="afs-title">Your AI Engineer for Every Device.</h2>
        <p className="afs-subtitle">
          Your WhatsApp Bot is ready to help. Let's explore the features.
        </p>
      </div>
 
      <div className="afs-grid">
        {/* Left column */}
        <div className="afs-column afs-column-left">
          <div className="afs-card">
            <h3 className="afs-card-title">AI-Powered Troubleshooting Assistance</h3>
            <ul className="afs-card-list">
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>Users can request troubleshooting guidance by replying to or tagging a specific failure alert.</p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>The bot provides step-by-step recommendations to resolve the identified issue.</p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>Users can also ask general questions related to device operations, maintenance, and diagnostics.</p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>Reports and summaries can be requested directly through WhatsApp.</p>
              </li>
            </ul>
          </div>
 
          <div className="afs-card">
            <h3 className="afs-card-title">Real-Time Failure Alerts</h3>
            <ul className="afs-card-list">
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>Receive instant notifications for device failures as soon as they occur.</p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>Each alert includes the detected failure, identified root cause for the failure, and relevant diagnostic information to help users understand the issue quickly.</p>
              </li>
            </ul>
          </div>
        </div>
 
        {/* Middle video column - Realistic iPhone */}
        <div className="afs-video-column">
          <div className="afs-phone-container">
            {/* Physical hardware details */}
            <div className="afs-phone-button afs-button-volume-up"></div>
            <div className="afs-phone-button afs-button-volume-down"></div>
            <div className="afs-phone-button afs-button-power"></div>
            
            <div className="afs-phone-frame">
              {/* Dynamic Island / Screen elements */}
              <div className="afs-phone-island"></div>
              
              <div className="video-placeholder">
              <video
                src="/images/Home/devicepulse-demo1.mp4"
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="video-player"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            </div>
          </div>
        </div>
 
        {/* Right column */}
        <div className="afs-column afs-column-right">
          <div className="afs-card">
            <h3 className="afs-card-title">Automated Feedback Collection and Continuous Learning</h3>
            <ul className="afs-card-list">
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>Once a failed device returns to normal operation, DevicePulse.AI automatically sends a feedback form via WhatsApp.</p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>Users can provide feedback on the root cause analysis and troubleshooting recommendations.</p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>This feedback is used to continuously improve the bot's intelligence, accuracy, and future response quality, ensuring more effective recommendations over time.</p>
              </li>
            </ul>
          </div>
 
          <div className="afs-card">
            <h3 className="afs-card-title">ITSM Integration and Automated Ticket Creation</h3>
            <ul className="afs-card-list">
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>DevicePulse.AI integrates with the customer's preferred ITSM platform, such as ServiceNow, Jira, or ClickUp.</p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>Failure alerts can be automatically converted into support or maintenance tickets.</p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet"></span>
                <p>The corresponding ticket link is included within each failure alert, enabling users to easily track and manage issue resolution through their existing ITSM workflow.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
 
export default AIEngineerFeatureSection;