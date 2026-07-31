"use client";

import React from "react";
import { ShieldAlert, Check, X, Bot } from "lucide-react";
import "./DifferenceSection.css";

// Data array for scalable maintenance
const COMPARISON_DATA = [
  {
    traditional: "Searching for device status manually",
    devicePulse: "See every device in real time",
  },
  {
    traditional: "Problems discovered too late",
    devicePulse: "Instant alerts before issues grow",
  },
  {
    traditional: "Multiple disconnected tools",
    devicePulse: "One unified dashboard",
  },
  {
    traditional: "Manual reports",
    devicePulse: "Automatic reports and insights",
  },
  {
    traditional: "Hours spent investigating",
    devicePulse: "Faster decisions with complete visibility",
  },
];

const DifferenceSection = () => {
  return (
    <section className="difference-section">
      <div className="difference-container">
        {/* Header Badge */}
        <div className="difference-badge">
          <span className="badge-dot"></span>
          THE DIFFERENCE
        </div>

        {/* Title & Subtitle */}
        <h2>
          See the Difference <span>DevicePulse.AI</span> Makes
        </h2>

        <p className="difference-subtitle">
          From manual monitoring to smart control. Let's see how{" "}
          <strong className="font-semibold">DevicePulse.AI</strong> helps.
        </p>

        {/* Comparison Cards Wrapper */}
        <div className="comparison-wrapper">
          {/* Traditional Approach Card */}
          <div className="comparison-card traditional">
            <div className="card-title red">
              <ShieldAlert size={20} strokeWidth={2.2} />
              <span>Traditional Approach</span>
            </div>

            <ul className="traditional-list">
              {COMPARISON_DATA.map((item, index) => (
                <li key={index}>
                  <X size={18} className="list-icon negative" />
                  <span>{item.traditional}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* DevicePulse.AI Card */}
          <div className="comparison-card devicepulse">
            <div className="card-title blue">
              <Bot size={20} strokeWidth={2.2} />
              <span>DevicePulse.AI</span>
            </div>

            <ul className="positive">
              {COMPARISON_DATA.map((item, index) => (
                <li key={index}>
                  <Check size={18} className="list-icon" />
                  <span>{item.devicePulse}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DifferenceSection;