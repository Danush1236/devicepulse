"use client";

import React, { useEffect, useRef } from "react";
import "./FeaturesSection.css";

const AIEngineerFeatureSection = ({ videoSrc }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    // IntersectionObserver to pause video when off-screen (saves CPU & Mobile Battery)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.play().catch(() => {
            // Browsers may block autoplay if not muted or user hasn't interacted
          });
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(videoEl);

    return () => observer.disconnect();
  }, []);

  const srcToUse = videoSrc || "/images/Home/devicepulse-demo1.mp4";

  return (
    <section className="ai-feature-section">
      <div className="afs-header">
        <div className="afs-badge">
          <span className="afs-badge-dot" />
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
            <h3 className="afs-card-title">
              AI-Powered Troubleshooting Assistance
            </h3>
            <ul className="afs-card-list">
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  Users can request troubleshooting guidance by replying to or
                  tagging a specific failure alert.
                </p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  The bot provides step-by-step recommendations to resolve the
                  identified issue.
                </p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  Users can also ask general questions related to device
                  operations, maintenance, and diagnostics.
                </p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  Reports and summaries can be requested directly through
                  WhatsApp.
                </p>
              </li>
            </ul>
          </div>

          <div className="afs-card">
            <h3 className="afs-card-title">Real-Time Failure Alerts</h3>
            <ul className="afs-card-list">
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  Receive instant notifications for device failures as soon as
                  they occur.
                </p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  Each alert includes the detected failure, identified root
                  cause for the failure, and relevant diagnostic information to
                  help users understand the issue quickly.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle video column - Realistic iPhone Mockup */}
        <div className="afs-video-column">
          <div className="afs-phone-container">
            {/* Physical hardware details */}
            <div className="afs-phone-button afs-button-volume-up" />
            <div className="afs-phone-button afs-button-volume-down" />
            <div className="afs-phone-button afs-button-power" />

            <div className="afs-phone-frame">
              {/* Dynamic Island / Screen elements */}
              <div className="afs-phone-island" />

              <div className="video-placeholder">
                <video
                  ref={videoRef}
                  src={srcToUse}
                  controls
                  muted
                  loop
                  playsInline
                  disablePictureInPicture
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
            <h3 className="afs-card-title">
              Automated Feedback Collection and Continuous Learning
            </h3>
            <ul className="afs-card-list">
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  Once a failed device returns to normal operation,
                  DevicePulse.AI automatically sends a feedback form via
                  WhatsApp.
                </p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  Users can provide feedback on the root cause analysis and
                  troubleshooting recommendations.
                </p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  This feedback is used to continuously improve the bot's
                  intelligence, accuracy, and future response quality,
                  ensuring more effective recommendations over time.
                </p>
              </li>
            </ul>
          </div>

          <div className="afs-card">
            <h3 className="afs-card-title">
              ITSM Integration and Automated Ticket Creation
            </h3>
            <ul className="afs-card-list">
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  DevicePulse.AI integrates with the customer's preferred ITSM
                  platform, such as ServiceNow, Jira, or ClickUp.
                </p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  Failure alerts can be automatically converted into support or
                  maintenance tickets.
                </p>
              </li>
              <li className="afs-card-item">
                <span className="afs-bullet" />
                <p>
                  The corresponding ticket link is included within each failure
                  alert, enabling users to easily track and manage issue
                  resolution through their existing ITSM workflow.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIEngineerFeatureSection;