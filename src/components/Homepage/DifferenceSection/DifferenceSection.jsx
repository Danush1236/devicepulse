"use client";

import React from "react";
import { ShieldAlert, ShieldCheck, AlertTriangle, Check, X } from "lucide-react";
import "./DifferenceSection.css";

const COMPARISON_DATA = [
  {
    traditional: "Manual device monitoring",
    devicePulse: "Real-time visibility across every connected device",
    competitors: "Monitor device status but lack deeper insights",
  },
  {
    traditional: "Problems discovered after failures occur",
    devicePulse: "AI-powered root-cause analysis and failure prediction",
    competitors: "Monitor device status but lack deeper insights",
  },
  {
    traditional: "Multiple disconnected systems",
    devicePulse: "Unified fleet health dashboard",
    competitors: "Limited fleet health intelligence",
  },
  {
    traditional: "Time-consuming troubleshooting",
    devicePulse: "Managed 24/7 fleet operations",
    competitors: "Customers manage operations themselves",
  },
  {
    traditional: "Reactive issue management",
    devicePulse: "Proactive decisions with intelligent insights",
    competitors: "Focus on tools, not fleet outcomes",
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
        <h2 className="difference-title">
          See the Difference <strong>DevicePulse.AI</strong> Makes
        </h2>

        <p className="difference-subtitle">
          From manual monitoring to smart control. Let’s see how{" "}
          <strong>DevicePulse.AI</strong> helps.
        </p>

        {/* Comparison Grid */}
        <div className="comparison-grid">
          {/* 1. Traditional Approach Card */}
          <div className="comparison-card traditional">
            <div className="card-header card-red">
              <ShieldAlert size={20} className="header-icon" />
              <h3>Traditional Approach</h3>
            </div>

            <ul className="card-list list-red">
              {COMPARISON_DATA.map((item, index) => (
                <li key={index}>
                  <X size={18} className="list-icon" />
                  <span>{item.traditional}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. DevicePulse.AI Card (Featured) */}
          <div className="comparison-card devicepulse">
            <div className="card-header card-blue">
              <ShieldCheck size={20} className="header-icon" />
              <h3>DevicePulse.AI</h3>
            </div>

            <ul className="card-list list-blue">
              {COMPARISON_DATA.map((item, index) => (
                <li key={index}>
                  <Check size={18} className="list-icon" />
                  <span>{item.devicePulse}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Competitors Card */}
          <div className="comparison-card competitors">
            <div className="card-header card-orange">
              <AlertTriangle size={20} className="header-icon" />
              <h3>Competitors</h3>
            </div>

            <ul className="card-list list-orange">
              {COMPARISON_DATA.map((item, index) => (
                <li key={index}>
                  <AlertTriangle size={18} className="list-icon" />
                  <span>{item.competitors}</span>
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