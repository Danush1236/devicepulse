import React from "react";
import Image from "next/image";
import "./ProblemSection.css";

// Static array declared outside component scope
const CARD_DATA = [
  {
    id: 1,
    img: "/images/Home/problem01.svg",
    title: "You don't know what's happening right now",
    desc: "You cannot see every connected device, its status, and its location without checking multiple systems or waiting for manual updates.",
  },
  {
    id: 2,
    img: "/images/Home/problem02.svg",
    title: "Problems stay hidden until it's too late",
    desc: "A device can stop working for hours before anyone notices, causing unexpected downtime and lost productivity.",
  },
  {
    id: 3,
    img: "/images/Home/problem03.svg",
    title: "Devices become security risks without proper monitoring",
    desc: "Outdated firmware, missing updates, and unmanaged devices create vulnerabilities that put your operations at risk.",
  },
  {
    id: 4,
    img: "/images/Home/problem04.svg",
    title: "Keeping every device updated becomes overwhelming",
    desc: "Tracking firmware versions, security patches, and compliance manually wastes time and increases the chance of missing critical updates.",
  },
];

export default function ProblemSection() {
  return (
    <section className="problem-container">
      {/* Top Header Badge & Text */}
      <div className="problem-header">
        <div className="problem-badge">
          <span className="badge-dot" />
          THE PROBLEM
        </div>
        <h2 className="problem-main-title">
          When You Don't Have Visibility, Every Small Issue Becomes A Bigger
          Problem.
        </h2>
        <p className="problem-subtitle">
          Every business has hidden device challenges. Let's discover yours.
        </p>
      </div>

      {/* 2x2 Responsive Grid */}
      <div className="problem-grid">
        {CARD_DATA.map((card) => (
          <div key={card.id} className="problem-card">
            <div className="card-image-wrapper">
              <Image
                 src={card.img}
                alt={card.title}
                width={80}
                height={80}
                className="card-image"
                priority
              />
            </div>
            <div className="card-content">
              <h3 className="card-title">{card.title}</h3>
              <p className="card-desc">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}