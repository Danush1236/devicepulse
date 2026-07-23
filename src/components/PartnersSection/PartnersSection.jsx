"use client";

import React from "react";
import "./PartnersSection.css";

const PartnersSection = () => {
  const partners = [
    { id: 1, name: "AWS", src: "/images/Home/aws.png" },
    { id: 2, name: "Azure", src: "/images/Home/azure.png" },
    { id: 3, name: "Google Cloud", src: "/images/Home/googlecloud.png" },
    { id: 4, name: "Kubernetes", src: "/images/Home/kubernetes.png" },
    { id: 5, name: "Databricks", src: "/images/Home/databricks.png" },
    { id: 6, name: "Snowflake", src: "/images/Home/snowflake.png" },
  ];

  return (
    <section className="partners-container">
      {/* Top Tag */}
      <div className="partners-tag">
        <span className="tag-dot"></span>
        <span className="tag-text">PARTNERS</span>
      </div>

      {/* Heading */}
      <h2 className="partners-heading">
        Trusted Technology{" "}
        <span className="highlight-blue">Partners</span> &{" "}
        <span className="highlight-blue">Platforms</span>
      </h2>

      <p className="partners-subtext">
        <strong style={{ fontWeight: 600 }}>DevicePulse.AI</strong> works seamlessly with leading platforms and technologies.
        </p>

      {/* Logo Grid */}
      <div className="partners-grid">
        {partners.map((partner) => (
          <div key={partner.id} className="logo-card">
            <img
              src={partner.src}
              alt={partner.name}
              className="partner-logo"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PartnersSection;