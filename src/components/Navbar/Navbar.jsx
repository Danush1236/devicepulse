"use client";
import Image from "next/image";
import "./Navbar.css";
import { useState, useEffect } from "react";
import { Headset } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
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

  // IntersectionObserver to detect active homepage section on scroll
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sections = ["Problem", "DevicePulseFeature", "HowItWork", "DifferenceSection"];
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  // Smooth scroll handler with multi-page fallback
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);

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
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="logo-section">
        <Link
          href="/"
          className="logo-box"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={scrolled ? "/images/Home/logo2.png" : "/images/Home/logo.png"}
            alt="DevicePulse"
              width={150}
              height={40}
          />
        </Link>
      </div>

      {/* Navigation links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a
          href="#Problem"
          className={pathname === "/" && activeSection === "Problem" ? "active-link" : ""}
          onClick={(e) => handleNavClick(e, "Problem")}
        >
          Problem
        </a>
        <a
          href="#DevicePulseFeature"
          className={pathname === "/" && activeSection === "DevicePulseFeature" ? "active-link" : ""}
          onClick={(e) => handleNavClick(e, "DevicePulseFeature")}
        >
          Solutions
        </a>
        <a
          href="#HowItWork"
          className={pathname === "/" && activeSection === "HowItWork" ? "active-link" : ""}
          onClick={(e) => handleNavClick(e, "HowItWork")}
        >
          How It Works
        </a>
        <a
          href="#DifferenceSection"
          className={pathname === "/" && activeSection === "DifferenceSection" ? "active-link" : ""}
          onClick={(e) => handleNavClick(e, "DifferenceSection")}
        >
          Comparison
        </a>

        {/* Dedicated Partner Page Link */}
          <Link
            href="/Partner"
            className={pathname === "/PartnerPageClient" ? "active-link" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Partners
          </Link>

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