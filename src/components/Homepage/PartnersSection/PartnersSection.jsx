"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import "./PartnersSection.css";

const TOP_PARTNERS = [
  {
    id: "device-authority",
    name: "Device Authority",
    tagline: "Device Identity & Trust",
    logo: "/images/Partner/deviceauthority.jpg",
    detailLogo: "/images/Partner/deviceauthority.jpg",
  },
  {
    id: "aws",
    name: "Amazon Web Services",
    tagline: "Cloud Infrastructure",
    logo: "/images/Home/aws.png",
    detailLogo: "/images/Home/aws-text.png",
  },
  {
    id: "azure",
    name: "Microsoft Azure",
    tagline: "Cloud Infrastructure",
    logo: "/images/Home/azure.png",
    detailLogo: "/images/Home/azure-text.png",
  },
  {
    id: "gcp",
    name: "Google Cloud",
    tagline: "Cloud Infrastructure",
    logo: "/images/Home/googlecloud.png",
    detailLogo: "/images/Home/googlecloud-text.png",
  },
];

const POWERED_BY = [
  { id: 1, name: "Kubernetes", src: "/images/Home/kubernetes.png" },
  { id: 2, name: "Databricks", src: "/images/Home/databricks.png" },
  { id: 3, name: "Snowflake", src: "/images/Home/snowflake.png" },
];

const FEATURES = [
  "AI-powered fleet monitoring",
  "Automated device identity",
  "Compliance-ready audit evidence",
  "Certificate lifecycle management",
];

const PartnersSection = () => {
  const [selectedPartner, setSelectedPartner] = useState(TOP_PARTNERS[0]);

  return (
    <section className="partners-section">
      <div className="partners-container">
        {/* Top Tag */}
        <div className="partners-tag">
          <span className="tag-dot" />
          <span className="tag-text">PARTNERSHIPS</span>
        </div>

        {/* Header Heading & Subtext */}
        <h2 className="partners-heading">
          Stronger Together with <span className="highlight-blue">Industry Leaders</span>
        </h2>
        <p className="partners-subtext">
          We partner with trusted technology leaders to deliver secure, intelligent, and scalable IoT operations from device health monitoring to identity and compliance.
        </p>

        {/* 4 Partner Cards Grid */}
        <div className="top-partners-grid">
          {TOP_PARTNERS.map((partner) => (
            <div
              key={partner.id}
              className="partner-card"
              onClick={() => setSelectedPartner(partner)}
            >
              <div className="logo-wrapper">
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  style={{ objectFit: "contain" }}
                  className="top-card-logo"
                />
              </div>
              <h3 className="partner-title">{partner.name}</h3>
              <p className="partner-subtitle">{partner.tagline}</p>
            </div>
          ))}
        </div>

        {/* Dynamic Detail Integration Card */}
        <div className="detail-card">
          {/* Brand Integration Header Logos */}
          <div className="brand-integration-header">
            <div className="brand-logo-card">
              <Image
                src="/images/Home/logo2.webp"
                alt="DevicePulse.AI"
                width={320}
                height={80}
                className="detail-brand-logo"
              />
            </div>

            <span className="plus-sign">+</span>

            <div className="brand-logo-card">
              <Image
                src={selectedPartner.detailLogo || selectedPartner.logo}
                alt={selectedPartner.name}
                width={280}
                height={80}
                className="detail-brand-logo partner-logo-sized"
              />
            </div>
          </div>

          <h3 className="detail-title">Complete Device Intelligence & Trust</h3>

          <p className="detail-description">
            One platform to monitor device health while ensuring every connected device is authenticated, trusted, and compliance-ready.
          </p>

          {/* Inline Feature List */}
          <div className="features-grid">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="feature-item">
                <CheckCircle2 size={18} className="check-icon" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Action Button */}
          <div className="btn-wrapper">
            <a href="/Partner" className="learn-more-btn">
              <span>Learn More</span>
              <ArrowUpRight size={18} strokeWidth={2.5} />
            </a>
          </div>

          {/* Powered By Footer */}
          <div className="powered-by-section">
            <span className="powered-by-text">POWERED BY</span>
            <div className="powered-by-logos">
              {POWERED_BY.map((item) => (
                <div key={item.id} className="powered-logo-wrapper">
                  <Image
                    src={item.src}
                    alt={item.name}
                    width={180}
                    height={50}
                    className="powered-logo"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;