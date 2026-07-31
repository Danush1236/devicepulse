"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  Share, 
  Star, 
  Puzzle, 
  MoreVertical, 
  Lock 
} from "lucide-react";
import "./DevicePulseFeature.css";

// Static features array placed outside component
const FEATURES = [
  {
    id: 1,
    title: "Real-Time Device Monitoring",
    videoUrl: "/images/Home/1.mp4",
  },
  {
    id: 2,
    title: "AI Root Cause Analysis",
    videoUrl: "/images/Home/3.mp4",
  },
  {
    id: 3,
    title: "Report History",
    videoUrl: "/images/Home/2.mp4",
  },
  {
    id: 4,
    title: "ITSM Workflow Integration",
    videoUrl: "/images/Home/4.mp4",
  },
];

export default function DevicePulse() {
  const [activeTab, setActiveTab] = useState(FEATURES[0]);
  const scrollContainerRef = useRef(null);
  const videoRef = useRef(null);

  // Reload and safely play video when active tab changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback (safely handle muted playback requirement)
      });
    }
  }, [activeTab]);

  const handleFeatureChange = (direction) => {
    const currentIndex = FEATURES.findIndex((feature) => feature.id === activeTab.id);
    let nextIndex;

    if (direction === "left") {
      nextIndex = currentIndex === 0 ? FEATURES.length - 1 : currentIndex - 1;
    } else {
      nextIndex = currentIndex === FEATURES.length - 1 ? 0 : currentIndex + 1;
    }

    const nextFeature = FEATURES[nextIndex];
    setActiveTab(nextFeature);

    // Scroll active tab into view
    const activeTabElement = scrollContainerRef.current?.children[nextIndex];
    if (activeTabElement) {
      activeTabElement.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  return (
    <section className="device-pulse-section">
      <div className="dp-container">
        {/* Header Badge */}
        <div className="dp-badge-wrapper">
          <span className="dp-badge">
            <span className="dp-badge-dot"></span>
            OUR SOLUTION
          </span>
        </div>

        {/* Header Texts */}
        <h2 className="dp-title">
          Introducing <span className="dp-highlight">DevicePulse.AI</span>
        </h2>
        <p className="dp-subtitle">
          Manage all your connected devices from one intelligent platform. Let’s see what{" "}
          <strong style={{ fontWeight: 600 }}>DevicePulse.AI</strong> can do.
        </p>

        {/* Feature Navigation Carousel */}
        <div className="dp-carousel-wrapper">
          <button 
            type="button"
            className="dp-arrow-btn left" 
            onClick={() => handleFeatureChange("left")}
            aria-label="Previous Feature"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="dp-tabs-container" ref={scrollContainerRef} role="tablist">
            {FEATURES.map((feature) => {
              const isActive = activeTab.id === feature.id;
              return (
                <button
                  key={feature.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`dp-tab-item ${isActive ? "active" : ""}`}
                  onClick={() => setActiveTab(feature)}
                >
                  {feature.title}
                </button>
              );
            })}
          </div>

          <button 
            type="button"
            className="dp-arrow-btn right" 
            onClick={() => handleFeatureChange("right")}
            aria-label="Next Feature"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Safari Mockup Window */}
        <div className="dp-browser-mockup">
          <div className="dp-browser-header">
            {/* Left Zone: Window Control Dots + Navigation */}
            <div className="dp-header-left">
              <div className="dp-window-controls">
                <span className="dp-dot close"></span>
                <span className="dp-dot minimize"></span>
                <span className="dp-dot maximize"></span>
              </div>
              <div className="dp-nav-arrows">
                <span className="dp-nav-arrow"><ChevronLeft size={16} /></span>
                <span className="dp-nav-arrow"><ChevronRight size={16} /></span>
                <span className="dp-nav-arrow"><RotateCcw size={15} /></span>
              </div>
            </div>

            {/* Center Zone: URL Display */}
            <div className="dp-address-input">
              <span className="dp-lock-icon"><Lock size={12} /></span>
              <span className="dp-url-text">devicepulse.ai</span>
            </div>

            {/* Right Zone: System Action Icons */}
            <div className="dp-browser-actions">
              <span className="dp-action-icon"><Share size={15} /></span>
              <span className="dp-action-icon"><Star size={15} /></span>
              <span className="dp-action-icon"><Puzzle size={15} /></span>
              <span className="dp-action-icon"><MoreVertical size={15} /></span>
            </div>
          </div>

          {/* Viewport Area */}
          <div className="dp-browser-viewport">
            <video 
              ref={videoRef}
              className="dp-video-element"
              controls
              autoPlay
              muted
              loop
              playsInline
            >
              <source src={activeTab.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Bottom CTA Block */}
        <div className="dp-bottom-cta">
          <p className="dp-cta-text">
            Take control of your connected devices today. Why wait? Let’s discuss how{" "}
            <strong style={{ fontWeight: 600 }}>DevicePulse.AI</strong> can simplify your operations.
          </p>
          <Link href="/Book-demo">
            <button type="button" className="dp-cta-button">
              Request A Demo
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}