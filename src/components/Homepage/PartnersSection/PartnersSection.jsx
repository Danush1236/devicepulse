"use client";

import React from "react";
import Image from "next/image";
import "./PartnersSection.css";

// Static array declared outside component scope to prevent re-creation on renders
const PARTNERS = [
  { id: 1, name: "AWS", src: "/images/Home/aws.png" },
  { id: 2, name: "Azure", src: "/images/Home/azure.png" },
  { id: 3, name: "Google Cloud", src: "/images/Home/googlecloud.png" },
  { id: 4, name: "Kubernetes", src: "/images/Home/kubernetes.png" },
  { id: 5, name: "Databricks", src: "/images/Home/databricks.png" },
  { id: 6, name: "Snowflake", src: "/images/Home/snowflake.png" },
];

const PartnersSection = () => {
  return (
    <section className="partners-container">
      {/* Top Tag */}
      <div className="partners-tag">
        <span className="tag-dot" />
        <span className="tag-text">PARTNERS</span>
      </div>

      {/* Heading */}
      <h2 className="partners-heading">
        Trusted Technology <span className="highlight-blue">Partners</span> &{" "}
        <span className="highlight-blue">Platforms</span>
      </h2>

      <p className="partners-subtext">
        <strong>DevicePulse.AI</strong> works seamlessly with leading platforms
        and technologies.
      </p>

      {/* Logo Grid */}
      <div className="partners-grid">
        {PARTNERS.map((partner) => (
          <div key={partner.id} className="logo-card">
            <Image
              src={partner.src}
              alt={`${partner.name} logo`}
              width={160}
              height={60}
              quality={85}
              style={{ objectFit: "contain" }}
              className="partner-logo"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PartnersSection;