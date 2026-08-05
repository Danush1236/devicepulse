"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Headset } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Passive scroll listener for smooth performance
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      {/* Brand Logo */}
      <div className="logo-section">
        <Link href="/" className="logo-box" onClick={() => setMenuOpen(false)}>
          <img
            src={scrolled ? "/images/Home/logo2.webp" : "/images/Home/logo.webp"}
            alt="DevicePulse"
            width={150}
            height={40}
          />
        </Link>
      </div>

      {/* Desktop Navigation Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link
          href="/Partner"
          className={pathname === "/Partner" ? "active-link" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Partners
        </Link>

        <Link
          href="/Blogs"
          className={pathname === "/Blogs" ? "active-link" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Blogs
        </Link>

        <Link
          href="/Book-demo"
          className="demo-btn-link desktop-only"
          onClick={() => setMenuOpen(false)}
        >
          <button type="button">Request A Demo</button>
        </Link>
      </div>

      {/* Mobile Actions & Toggle */}
      <div className="nav-actions">
        <Link href="/Book-demo" className="mobile-contact-icon">
          <Headset size={20} strokeWidth={2} />
        </Link>

        <button
          type="button"
          className={`mobile-menu ${scrolled ? "menu-dark" : ""}`}
          aria-label="Toggle Navigation Menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}