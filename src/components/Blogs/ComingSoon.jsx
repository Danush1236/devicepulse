"use client";

import React, { useState, useEffect } from "react";
import { Bell, Mail, ShieldCheck, CheckCircle2, AlertCircle, Send } from "lucide-react";
import "./ComingSoon.css";

const ComingSoon = () => {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [timeLeft, setTimeLeft] = useState({
    days: 11,
    hours: 8,
    minutes: 34,
    seconds: 57,
  });

  // Simulate initial data fetching delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Countdown logic
  useEffect(() => {
    if (loading) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [loading]);

  const validateEmail = (emailStr) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(emailStr);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim()) {
      setErrorMessage("Please enter an email address.");
      return;
    }

    if (!validateEmail(email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    // Success submission
    setIsSubmitted(true);
    setEmail("");
  };

  const handleInputChange = (e) => {
    setEmail(e.target.value);
    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const formatNumber = (num) => String(num).padStart(2, "0");

  const calculateProgress = (value, max) => {
    const strokeDasharray = 220;
    return strokeDasharray - (value / max) * strokeDasharray;
  };

  return (
    <div className="blog-cs-wrapper">
      {/* Ambient animated background glows */}
      <div className="blog-cs-glow blog-cs-glow-top"></div>
      <div className="blog-cs-glow blog-cs-glow-bottom"></div>

      {/* Main Content Area */}
      <main className="blog-cs-main">
        <div className="blog-cs-container">
          {loading ? (
            /* ================= SKELETON LOADING STATE ================= */
            <div className="blog-cs-skeleton-container">
              <div className="blog-cs-skeleton blog-cs-sk-badge"></div>
              <div className="blog-cs-skeleton blog-cs-sk-title"></div>
              <div className="blog-cs-skeleton blog-cs-sk-desc"></div>
              <div className="blog-cs-skeleton blog-cs-sk-desc-short"></div>
              <div className="blog-cs-skeleton blog-cs-sk-notif"></div>

              <div className="blog-cs-timer-grid">
                {[1, 2, 3, 4].map((item, index) => (
                  <React.Fragment key={item}>
                    <div className="blog-cs-skeleton blog-cs-sk-card"></div>
                    {index < 3 && <span className="blog-cs-divider opacity-20">:</span>}
                  </React.Fragment>
                ))}
              </div>

              <div className="blog-cs-skeleton blog-cs-sk-form"></div>
              <div className="blog-cs-skeleton blog-cs-sk-privacy"></div>
            </div>
          ) : (
            /* ================= ACTUAL CONTENT STATE ================= */
            <div className="blog-cs-content-animate">
              {/* Badge with Pulsing Dot */}
              <div className="blog-cs-badge">
                <span className="blog-cs-pulse-wrapper">
                  <span className="blog-cs-pulse-ping"></span>
                  <span className="blog-cs-pulse-dot"></span>
                </span>
                BLOG LAUNCHING SOON
              </div>

              <h1 className="blog-cs-title">
                Our Blog Is <span className="blog-cs-highlight">Coming Soon!</span>
              </h1>

              <p className="blog-cs-description">
                We're crafting valuable insights, expert tips, and the latest updates from the world of device intelligence.
              </p>

              <div className="blog-cs-notif-bar">
                <div className="blog-cs-bell-wrapper">
                  <Bell size={18} className="blog-cs-bell" />
                </div>
                <span>Be the first to know when we go live.</span>
              </div>

              {/* Countdown Timer Grid */}
              <div className="blog-cs-timer-grid">
                <div className="blog-cs-card">
                  <svg className="blog-cs-ring" viewBox="0 0 80 80">
                    <circle className="blog-cs-ring-bg" cx="40" cy="40" r="35" />
                    <circle
                      className="blog-cs-ring-fill"
                      cx="40"
                      cy="40"
                      r="35"
                      style={{ strokeDashoffset: calculateProgress(timeLeft.days, 30) }}
                    />
                  </svg>
                  <div className="blog-cs-card-inner">
                    <span className="blog-cs-time-num">{formatNumber(timeLeft.days)}</span>
                    <span className="blog-cs-time-lbl">DAYS</span>
                  </div>
                </div>

                <span className="blog-cs-divider">:</span>

                <div className="blog-cs-card">
                  <svg className="blog-cs-ring" viewBox="0 0 80 80">
                    <circle className="blog-cs-ring-bg" cx="40" cy="40" r="35" />
                    <circle
                      className="blog-cs-ring-fill"
                      cx="40"
                      cy="40"
                      r="35"
                      style={{ strokeDashoffset: calculateProgress(timeLeft.hours, 24) }}
                    />
                  </svg>
                  <div className="blog-cs-card-inner">
                    <span className="blog-cs-time-num">{formatNumber(timeLeft.hours)}</span>
                    <span className="blog-cs-time-lbl">HOURS</span>
                  </div>
                </div>

                <span className="blog-cs-divider">:</span>

                <div className="blog-cs-card">
                  <svg className="blog-cs-ring" viewBox="0 0 80 80">
                    <circle className="blog-cs-ring-bg" cx="40" cy="40" r="35" />
                    <circle
                      className="blog-cs-ring-fill"
                      cx="40"
                      cy="40"
                      r="35"
                      style={{ strokeDashoffset: calculateProgress(timeLeft.minutes, 60) }}
                    />
                  </svg>
                  <div className="blog-cs-card-inner">
                    <span className="blog-cs-time-num">{formatNumber(timeLeft.minutes)}</span>
                    <span className="blog-cs-time-lbl">MINUTES</span>
                  </div>
                </div>

                <span className="blog-cs-divider">:</span>

                <div className="blog-cs-card">
                  <svg className="blog-cs-ring" viewBox="0 0 80 80">
                    <circle className="blog-cs-ring-bg" cx="40" cy="40" r="35" />
                    <circle
                      className="blog-cs-ring-fill"
                      cx="40"
                      cy="40"
                      r="35"
                      style={{ strokeDashoffset: calculateProgress(timeLeft.seconds, 60) }}
                    />
                  </svg>
                  <div className="blog-cs-card-inner">
                    <span className="blog-cs-time-num">{formatNumber(timeLeft.seconds)}</span>
                    <span className="blog-cs-time-lbl">SECONDS</span>
                  </div>
                </div>
              </div>

              {/* Form & Messages */}
              {isSubmitted ? (
                <div className="blog-cs-success-box">
                  <div className="blog-cs-success-icon-wrap">
                    <CheckCircle2 size={20} className="blog-cs-success-icon" />
                  </div>
                  <span>You're on the list! We'll notify you as soon as we launch.</span>
                </div>
              ) : (
                <div className="blog-cs-form-box">
                  <form onSubmit={handleSubmit} className="blog-cs-form" noValidate>
                    <div className={`blog-cs-input-group ${errorMessage ? "is-error" : ""}`}>
                      <div className="blog-cs-input-left">
                        <Mail size={18} className="blog-cs-mail-icon" />
                        <input
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={handleInputChange}
                        />
                      </div>
                      <button type="submit" className="blog-cs-btn">
                        <span>Get Updates</span>
                        <Send size={15} className="blog-cs-send-icon" />
                      </button>
                    </div>
                  </form>

                  {errorMessage && (
                    <div className="blog-cs-error-msg">
                      <AlertCircle size={15} className="blog-cs-error-icon" />
                      <span>{errorMessage}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="blog-cs-privacy">
                <ShieldCheck size={16} className="blog-cs-shield" />
                <span>We respect your privacy. No spam, ever.</span>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ComingSoon;