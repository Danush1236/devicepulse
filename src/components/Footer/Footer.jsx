"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import "./Footer.css";

// Helper hook for smooth count-up animation when scrolled into view
function useCountUp(targetValue, suffix = "", duration = 2000, decimals = 0) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Ease-out quad formula for smooth deceleration
            const easeOutProgress = 1 - (1 - progress) * (1 - progress);
            const currentVal = easeOutProgress * targetValue;

            setValue(currentVal);

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setValue(targetValue);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [targetValue, duration, hasAnimated]);

  const formattedValue = decimals > 0 
    ? value.toFixed(decimals) 
    : Math.floor(value).toLocaleString();

  return { ref, displayValue: `${formattedValue}${suffix}` };
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Counter hooks for remaining stats
  const devicesStat = useCountUp(500, "+", 2000, 0);
  const countriesStat = useCountUp(10, "+", 1800, 0);

  function handleSubscribe(e) {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  }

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
        
        {/* Live Status Counter Strip */}
        <div className="status-strip">
          <div className="status-badge">
            <span className="pulse-dot" aria-hidden="true"></span>
            <span className="badge-text">Live System Monitor</span>
          </div>

          <div className="stats-container">
            <div className="stat-item" ref={devicesStat.ref}>
              <span className="stat-number">{devicesStat.displayValue}</span>
              <span className="stat-label">Devices Deployed</span>
            </div>
            
            <div className="stat-divider" aria-hidden="true"></div>

            <div className="stat-item" ref={countriesStat.ref}>
              <span className="stat-number">{countriesStat.displayValue}</span>
              <span className="stat-label">Countries Reached</span>
            </div>
          </div>
        </div>

        {/* Footer Navigation Grid */}
        <div className="footer-grid">
          
          {/* Brand Identity */}
          <div className="brand-col">
            <Link href="/" className="logo">
              <Image 
                src="/images/Home/logo.png"
                alt="DevicePulse.AI logo" 
                className="logo-img" 
                width={150}
                height={40}
                priority={false}
              />
            </Link>
            <p>
              The AI-powered monitoring platform that alerts you the moment 
              a device fails—long before your customers ever notice.
            </p>
            <div className="socials">
              <a href="https://www.linkedin.com/showcase/devicepulse-ai/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="X / Twitter">
                <svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div className="links-col">
            <nav aria-label="Product Navigation">
              <div className="col-title">Product</div>
              <ul className="col-links">
                <li><a href="#Problem" onClick={(e) => handleNavClick(e, "Problem")}>The Problem</a></li>
                <li><a href="#DevicePulseFeature" onClick={(e) => handleNavClick(e, "DevicePulseFeature")}>Solutions</a></li>
                <li><a href="#HowItWork" onClick={(e) => handleNavClick(e, "HowItWork")}>How It Works</a></li>
                <li><a href="#DifferenceSection" onClick={(e) => handleNavClick(e, "DifferenceSection")}>Comparison</a></li>
              </ul>
            </nav>
          </div>

          {/* Company Links */}
          <div className="links-col">
            <nav aria-label="Company Navigation">
              <div className="col-title">Company</div>
              <ul className="col-links">
                <li><Link href="/Book-demo">Request a Demo</Link></li>
                <li><Link href="/Contact-Us">Contact Us</Link></li>
              </ul>
            </nav>
          </div>

          {/* Newsletter Form */}
          <div className="newsletter-col">
            <div className="col-title">Stay in Touch</div>
            <p>Product updates and IoT reliability tips, once a month.</p>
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
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" width="16" height="16">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
            {subscribed ? (
              <div className="nl-success" role="status">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                You're subscribed!
              </div>
            ) : (
              <div className="nl-note">No spam. Unsubscribe anytime.</div>
            )}
          </div>

        </div>

        {/* Bottom Legal Section */}
        <div className="bottom-bar">
          <div className="copy">© {new Date().getFullYear()} DevicePulse.AI. All rights reserved.</div>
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
