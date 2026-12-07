import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Heart, Shield, Zap } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer no-print">
      <div className="container">
        <div className="footer-grid">
          {/* Brand & Mission */}
          <div className="footer-brand">
            <Link to="/" className="brand-logo" style={{ display: 'inline-flex' }}>
              <div className="logo-icon" style={{ width: '2rem', height: '2rem' }}>
                <GraduationCap size={18} />
              </div>
              <span style={{ fontSize: '1.2rem' }}>Student Utility Hub</span>
            </Link>
            <p>
              Your all-in-one free toolkit built specifically for college & university students. 
              Calculate CGPA/SGPA, track attendance percentages, convert units, build resumes, and generate QR codes instantly.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--slate-500)', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Shield size={16} color="var(--success-500)" />
                <span>Client-side Privacy</span>
              </div>
              <span>•</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Zap size={16} color="var(--warning-500)" />
                <span>Instant & Free</span>
              </div>
            </div>
          </div>

          {/* Academic Tools Column */}
          <div>
            <h4 className="footer-heading">Academic Tools</h4>
            <ul className="footer-links">
              <li><Link to="/tools/cgpa-calculator">CGPA Calculator</Link></li>
              <li><Link to="/tools/sgpa-calculator">SGPA Calculator</Link></li>
              <li><Link to="/tools/percentage-calculator">Percentage Calculator</Link></li>
              <li><Link to="/tools/attendance-calculator">Attendance Calculator</Link></li>
            </ul>
          </div>

          {/* Utilities & Career Column */}
          <div>
            <h4 className="footer-heading">Utilities & Career</h4>
            <ul className="footer-links">
              <li><Link to="/tools/resume-builder">Resume Builder</Link></li>
              <li><Link to="/tools/qr-generator">QR Code Generator</Link></li>
              <li><Link to="/tools/unit-converter">Unit Converter</Link></li>
              <li><Link to="/tools/age-calculator">Age Calculator</Link></li>
            </ul>
          </div>

          {/* Company & Legal Column */}
          <div>
            <h4 className="footer-heading">Support & Legal</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact & Feedback</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {CURRENT_YEAR} Student Utility Hub. All rights reserved. Built for students worldwide.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span>Crafted with</span>
            <Heart size={14} color="#ef4444" fill="#ef4444" />
            <span>for hassle-free campus life</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
