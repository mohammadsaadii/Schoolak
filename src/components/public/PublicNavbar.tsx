"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";

export default function PublicNavbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState("light");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("scoolakk-theme") || localStorage.getItem("theme") || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("scoolakk-theme", next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "About", href: "/about" },
    { label: "AI Features", href: "/ai-features" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className={`header animate-fade-in ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        {/* Logo Branding */}
        <a href="/" className="logo-link">
          <BrandLogo lockup="navbar" />
        </a>

        {/* Desktop Navigation */}
        <nav className="nav-links">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
            return (
              <a 
                key={link.label} 
                href={link.href} 
                className={`nav-link ${isActive ? "active" : ""}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="nav-actions">
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme} 
            className="theme-toggle" 
            aria-label="Toggle dark/light theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Login Link */}
          <a href="/#trial" className="login-link">Login</a>

          {/* Get Started CTA */}
          <a href="/#trial" className="btn btn-primary nav-cta-btn">
            Get Started
          </a>

          {/* Hamburger Menu Box */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="theme-toggle mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            <div className={`hamburger-box ${mobileMenuOpen ? "open" : ""}`}>
              <div className="hamburger-line line-1" />
              <div className="hamburger-line line-2" />
              <div className="hamburger-line line-3" />
            </div>
          </button>
        </div>
      </div>

      {/* Fullscreen Mobile Drawer */}
      <div className={`mobile-fullscreen-menu ${mobileMenuOpen ? "open" : ""}`}>
        <a href="/" className="mobile-menu-brand" onClick={() => setMobileMenuOpen(false)}>
          <BrandLogo lockup="mobile" />
        </a>
        <div className="mobile-fullscreen-links">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="mobile-fullscreen-link" 
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "100%", maxWidth: "300px" }}>
          <a 
            href="/#trial" 
            className="btn btn-primary" 
            style={{ justifyContent: "center", width: "100%", padding: "1rem 2rem", fontSize: "1rem", borderRadius: "99px" }}
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Started
          </a>
          <button 
            onClick={() => { toggleTheme(); setMobileMenuOpen(false); }} 
            className="btn btn-secondary" 
            style={{ justifyContent: "center", width: "100%", padding: "1rem 2rem", fontSize: "1rem", borderRadius: "99px", gap: "0.5rem" }}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>
      </div>
    </header>
  );
}
