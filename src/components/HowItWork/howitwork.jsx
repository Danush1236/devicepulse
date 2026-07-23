"use client";

import React, { useEffect, useRef, useState } from "react";
import "./howitwork.css";

// icons for each step
const PowerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v8" />
    <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
  </svg>
);

const AlertTriangleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const BotIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 8V4H8" />
    <rect x="4" y="8" width="16" height="12" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M9 13v2" />
    <path d="M15 13v2" />
  </svg>
);

const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

const ActivityIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

/* ---------------- Step data ---------------- */

const STEPS = [
  {
    step: "STEP 01",
    title: [
      { text: "Devices join " },
      { text: "DevicePulse.AI", highlight: true },
    ],
    description:
      "Your devices are registered and configured in DevicePulse.AI with required details such as device model, location, and monitoring parameters.",
    actionLabel: "System action:",
    actionText: "Adds device information and configuration.",
    icon: PowerIcon,
    color: "blue",
    side: "left",
    desktopY: 90,
    mobileY: -90,
  },
  {
    step: "STEP 02",
    title: [{ text: "Alerts and AI assistance arrive instantly" }],
    description:
      "Monitoring rules are configured, and DevicePulse collects real-time data to learn normal device behavior.",
    actionLabel: "System action:",
    actionText: "Tracks health, performance, connectivity, and activity.",
    icon: AlertTriangleIcon,
    color: "indigo",
    side: "right",
    desktopY: -90,
    mobileY: -80,
  },
  {
    step: "STEP 03",
    title: [{ text: "DevicePulse spots issues in real time" }],
    description:
      "DevicePulse.AI analyzes incoming device data in real time and detects deviations, anomalies, and potential failures before they impact operations.",
    actionLabel: "System action:",
    actionText: "Identifies failures, anomalies, and unusual behavior.",
    icon: SearchIcon,
    color: "purple",
    side: "left",
    desktopY: 90,
    mobileY: -80,
  },
  {
    step: "STEP 04",
    title: [{ text: "AI explains what went wrong" }],
    description:
      "DevicePulse.AI analyzes the detected issue using AI agents to identify the most likely root cause and provide relevant insights.",
    actionLabel: "System action:",
    actionText: "Provides the root cause and key insights.",
    icon: BotIcon,
    color: "pink",
    side: "right",
    desktopY: -90,
    mobileY: -80,
  },
  {
    step: "STEP 05",
    title: [{ text: "Your Team Gets Notified Instantly" }],
    description:
      "Users receive instant alerts and can get step-by-step troubleshooting support through the DevicePulse AI assistant via WhatsApp or chatbot.",
    actionLabel: "System action:",
    actionText:
      "Sends instant notifications, Shares root cause details, Provides recommended actions",
    icon: BellIcon,
    color: "orange",
    side: "left",
    desktopY: 90,
    mobileY: -80,
  },
  {
    step: "STEP 06",
    title: [
      { text: "DevicePulse.AI", highlight: true },
      { text: " restores operations" },
    ],
    description:
      "For supported failures, DevicePulse.AI automatically performs recovery actions through device APIs or remote commands once configured.",
    actionLabel: "System action:",
    actionText:
      "Executes automated fixes, Restores device operation, Updates device status automatically",
    icon: ActivityIcon,
    color: "blue",
    side: "right",
    desktopY: -80,
    mobileY: -80,
  },
];

// Component

const HowItWorksTimeline = () => {
  const [visibleSteps, setVisibleSteps] = useState(new Set());
  const rowRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setVisibleSteps(new Set(STEPS.map((_, i) => i)));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const index = Number(entry.target.dataset.index);

          setVisibleSteps((prev) => {
            if (prev.has(index)) return prev;

            const next = new Set(prev);
            next.add(index);
            return next;
          });

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    rowRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="hiw-section">
      <div className="hiw-header">
        <div className="hiw-badge">
          <span className="hiw-badge-dot"></span>
          <span className="hiw-badge-text">HOW IT WORKS</span>
        </div>

        <h2 className="hiw-title">
          From Device to Dashboard in Real Time
        </h2>

        <p className="hiw-subtitle">
          Ready to see{" "}
          <b style={{ fontWeight: 600 }}>DevicePulse.AI</b> in action? Let's explore how it
          works.
        </p>
      </div>

      <div className="hiw-track">
        <div className="hiw-track-line"></div>

        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const isVisible = visibleSteps.has(index);

          return (
            <React.Fragment key={step.step}>
              <div
                ref={(el) => (rowRefs.current[index] = el)}
                data-index={index}
                className={`hiw-row ${step.side} ${
                  isVisible ? "is-visible" : ""
                }`}
              >
                <div
                    className="hiw-icon-wrap"
                    style={{
                        "--desktop-y": `${step.desktopY || 0}px`,
                        "--mobile-y": `${step.mobileY || 0}px`,
                    }}
                    >
                    <div className={`hiw-icon ${step.color}`}>
                        <Icon />
                    </div>
                    </div>

                <div className="hiw-content">
                  <p className="hiw-step-label">{step.step}</p>

                  <h3 className="hiw-step-title">
                    {step.title.map((part, i) => (
                      <span
                        key={i}
                        className={part.highlight ? "highlight" : ""}
                      >
                        {part.text}
                      </span>
                    ))}
                  </h3>

                  <p className="hiw-step-desc">{step.description}</p>

                  <div className="hiw-action-box">
                    <span className="label">{step.actionLabel} </span>
                    <span className="text">{step.actionText}</span>
                  </div>
                </div>
              </div>

              {index < STEPS.length - 1 && (
                <div
                  className={`hiw-connector-row ${
                    isVisible ? "is-visible" : ""
                  }`}
                >
                  <span className="hiw-connector-dot"></span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
};

export default HowItWorksTimeline;