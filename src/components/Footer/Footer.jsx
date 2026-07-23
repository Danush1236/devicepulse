"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import "./Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  function handleSubscribe(e) {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  }

  // Smooth scroll handler with multi-page fallback
  const handleNavClick = (e, targetId) => {
    e.preventDefault();

    if (pathname === "/") {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(`/#${targetId}`);
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-wrap">
        
        {/* Live Status Indicator strip */}
        <div className="status-strip">
          <div className="status-left">
            <span className="pulse-dot"></span>
            <span className="status-text">
              <strong>500+</strong>
              <span> devices deployed</span>

              <span>&nbsp;·&nbsp;</span>

              <strong>10+</strong>
              <span> countries reached</span>

              <span>&nbsp;·&nbsp;</span>

              <span>all systems monitored live</span>
            </span>
          </div>
        </div>

        <div className="footer-grid">
          
          {/* Brand Identity Column */}
          <div className="brand-col">
            <div className="logo">
              <img 
                src="/images/Home/logo.png"
                alt="DevicePulse.AI logo" 
                className="logo-img" 
                width="160"
                height="80"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p>
              The AI-powered monitoring platform that tells you the moment
              a device fails and why before your customers ever notice.
            </p>
            <div className="socials">
              {/* Image icons will go here */}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <nav aria-label="Product Navigation">
              <div className="col-title">Product</div>
              <ul className="col-links">
                <li>
                  <a href="#Problem" onClick={(e) => handleNavClick(e, "Problem")}>
                    The Problem
                  </a>
                </li>
                <li>
                  <a href="#DevicePulseFeature" onClick={(e) => handleNavClick(e, "DevicePulseFeature")}>
                    Solutions
                  </a>
                </li>
                <li>
                  <a href="#HowItWork" onClick={(e) => handleNavClick(e, "HowItWork")}>
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#DifferenceSection" onClick={(e) => handleNavClick(e, "DifferenceSection")}>
                    Comparison
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Company Links */}
          <div>
            <nav aria-label="Company Navigation">
              <div className="col-title">Company</div>
              <ul className="col-links">
                <li>
                  <Link href="/Book-demo">Request a Demo</Link>
                </li>
                <li>
                  <Link href="/Contact-Us">Contact Us</Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Newsletter Form */}
          <div className="newsletter">
            <div className="col-title">Stay in Touch</div>
            <p>Product updates and IoT reliability tips, once a month. No noise.</p>
            <form className="nl-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={subscribed}
                required
                autoComplete="email"
                aria-label="Email address for newsletter"
              />
              <button type="submit" aria-label="Subscribe" disabled={subscribed}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" width="20" height="20">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
            {subscribed ? (
              <div className="nl-success show" role="status">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                You're subscribed
              </div>
            ) : (
              <div className="nl-note">We'll never share your email.</div>
            )}
          </div>

        </div>

        {/* Legal and Copyright Bar */}
        <div className="bottom-bar">
          <div className="copy">© 2026 DevicePulse.AI. All rights reserved.</div>
          <ul className="legal-links">
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service">Terms of Service</Link></li>
            <li><Link href="/security">Security</Link></li>
          </ul>
        </div>

      </div>
    </footer>
  );
}
