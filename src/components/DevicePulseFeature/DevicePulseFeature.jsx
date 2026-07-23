"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, RotateCcw, Share, Star, Puzzle, MoreVertical, Lock } from "lucide-react";
import "./DevicePulseFeature.css";

const features = [
  {
    id: 1,
    title: "Real-Time Device Monitoring",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-32124-large.mp4",
  },
  {
    id: 2,
    title: "AI Root Cause Analysis",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-network-connection-lines-and-dots-39712-large.mp4",
  },
  {
    id: 3,
    title: "AI Troubleshooting Assistant",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-security-system-monitoring-screens-34288-large.mp4",
  },
  {
    id: 4,
    title: "ITSM Workflow Integration",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-technological-futuristic-interface-hud-background-39977-large.mp4",
  },
];

export default function DevicePulse() {
  const [activeTab, setActiveTab] = useState(features[0]);
  const scrollContainerRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [activeTab]);

  const handleFeatureChange = (direction) => {
    const currentIndex = features.findIndex((feature) => feature.id === activeTab.id);
    let nextIndex;

    if (direction === "left") {
      nextIndex = currentIndex === 0 ? features.length - 1 : currentIndex - 1;
    } else {
      nextIndex = currentIndex === features.length - 1 ? 0 : currentIndex + 1;
    }

    setActiveTab(features[nextIndex]);

    if (scrollContainerRef.current) {
      const activeTabElement = scrollContainerRef.current.children[nextIndex];
      if (activeTabElement) {
        activeTabElement.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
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
            className="dp-arrow-btn left" 
            onClick={() => handleFeatureChange("left")}
            aria-label="Previous Feature"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          <div className="dp-tabs-container" ref={scrollContainerRef}>
            {features.map((feature) => (
              <button
                key={feature.id}
                className={`dp-tab-item ${activeTab.id === feature.id ? "active" : ""}`}
                onClick={() => setActiveTab(feature)}
              >
                {feature.title}
              </button>
            ))}
          </div>

          <button 
            className="dp-arrow-btn right" 
            onClick={() => handleFeatureChange("right")}
            aria-label="Next Feature"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>

        {/* Real Apple Safari Mockup Window */}
        <div className="dp-browser-mockup">
          {/* Unified Apple Safari Header Row */}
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

            {/* Center Zone: Perfect Centered URL Input */}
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

          {/* Viewport Area containing the video player */}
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
            <button className="dp-cta-button">
              Request A Demo
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}