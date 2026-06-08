"use client";

import React from "react";
import { Globe, Users, Heart } from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";

export default function PublicFooter() {
  return (
    <footer className="footer animate-fade-in" style={{ padding: "6rem 0 3rem" }}>
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <a href="/" className="logo-link">
              <BrandLogo lockup="footer" />
            </a>
            <p className="footer-brand-desc">
              A premium, friendly and innovative educational platform connecting students, teachers, families and school leaders in one inclusive ecosystem.
            </p>
          </div>

          {/* Column 1 */}
          <div>
            <h5 className="footer-col-title">Platform</h5>
            <ul className="footer-links">
              <li><a href="/features" className="footer-link">Inclusive Support</a></li>
              <li><a href="/features#student-management" className="footer-link">Student Management</a></li>
              <li><a href="/features#teacher-tools" className="footer-link">Teacher Workspace</a></li>
              <li><a href="/features#parent-portal" className="footer-link">Family Connect</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h5 className="footer-col-title">Resources</h5>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Accommodations Templates</a></li>
              <li><a href="#" className="footer-link">Operational Audits</a></li>
              <li><a href="#" className="footer-link">Integration Help</a></li>
              <li><a href="#" className="footer-link">Platform FAQ</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h5 className="footer-col-title">Security</h5>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Student Data Privacy</a></li>
              <li><a href="#" className="footer-link">Secure Data Protocols</a></li>
              <li><a href="#" className="footer-link">GDPR Protocols</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h5 className="footer-col-title">Institution</h5>
            <ul className="footer-links">
              <li><a href="/contact" className="footer-link">Contact Us</a></li>
              <li><a href="/contact" className="footer-link">Request Demo</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} SCHOOLAK. All educational rights reserved.</p>
          
          <div className="footer-socials">
            <a href="#" className="social-icon" aria-label="Twitter">
              <Globe size={18} />
            </a>
            <a href="#" className="social-icon" aria-label="LinkedIn">
              <Users size={18} />
            </a>
            <a href="#" className="social-icon" aria-label="Instagram">
              <Heart size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
