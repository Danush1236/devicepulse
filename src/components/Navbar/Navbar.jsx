"use client";

import "./Navbar.css";
import { useState, useEffect } from "react";
import { Headset } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Handle scroll to transition navbar height/background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll handler with multi-page fallback
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);

    // If already on homepage, scroll directly
    if (pathname === "/") {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // If on another page, navigate home first with hash
      router.push(`/#${targetId}`);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="logo-section">
        <Link
          href="/"
          className="logo-box"
          onClick={() => setMenuOpen(false)}
        >
          {/* Dynamically swaps logo based on scrolled state */}
          <img
            src={scrolled ? "/images/Home/logo2.png" : "/images/Home/logo.png"}
            alt="DevicePulse"
          />
        </Link>
      </div>

      {/* Sidebar wrapper container */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#Problem" onClick={(e) => handleNavClick(e, "Problem")}>
          Problem
        </a>
        <a href="#DevicePulseFeature" onClick={(e) => handleNavClick(e, "DevicePulseFeature")}>
          Solutions
        </a>
        <a href="#HowItWork" onClick={(e) => handleNavClick(e, "HowItWork")}>
          How It Works
        </a>
        <a href="#DifferenceSection" onClick={(e) => handleNavClick(e, "DifferenceSection")}>
          Comparison
        </a>
        {/* <a href="/Contact-Us" onClick={() => setMenuOpen(false)}>
          Contact Us
        </a> */}

        <Link href="/Book-demo" className="demo-btn-link desktop-only" onClick={() => setMenuOpen(false)}>
          <button>Request A Demo</button>
        </Link>
      </div>

      <div className="nav-actions">
        <Link href="/Book-demo" className="mobile-contact-icon">
          <Headset size={20} strokeWidth={2} />
        </Link>

        <div
          className={`mobile-menu ${menuOpen ? "menu-dark" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </div>
      </div>
    </nav>
  );
}