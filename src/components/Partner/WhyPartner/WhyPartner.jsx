import React from 'react';
import { Fingerprint, KeyRound, Box, ClipboardList } from 'lucide-react';
import './WhyPartner.css';

const cardsData = [
  {
    icon: <Fingerprint className="card-icon" size={22} />,
    title: "Automated Device Identity",
    description: "Secure every device from the moment it connects."
  },
  {
    icon: <KeyRound className="card-icon" size={22} />,
    title: "Certificate Life cycle Automation",
    description: "Prevent service interruptions caused by expired certificates."
  },
  {
    icon: <Box className="card-icon" size={22} />,
    title: "Shadow Device Discovery",
    description: "Identify unknown and unmanaged devices across your environment."
  },
  {
    icon: <ClipboardList className="card-icon" size={22} />,
    title: "Compliance Evidence",
    description: "Generate audit-ready records for customers and regulators."
  }
];

export default function PartnershipSection() {
  return (
    <section className="partnership-container">
      {/* Top Badge */}
      <div className="badge-wrapper">
        <span className="badge">
          <span className="badge-dot"></span>
          WHY THIS PARTNERSHIP EXISTS
        </span>
      </div>

      {/* Main Title */}
      <h2 className="main-title">What The Partnership Delivers</h2>

      {/* Subtitle / Description */}
      <p className="main-description">
        Most tools answer one. Some answer two. <strong>DevicePulse.AI</strong> and{" "}
        <strong>Device Authority</strong> answer all <strong>three</strong> - and give you the records to prove it to anyone who asks.
      </p>

      {/* Grid of Cards */}
      <div className="cards-grid">
        {cardsData.map((card, index) => (
          <div key={index} className="feature-card">
            <div className="icon-wrapper">
              {card.icon}
            </div>
            <h3 className="card-title">{card.title}</h3>
            <p className="card-description">{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}