import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

// Tools
import CgpaCalculator from './tools/CgpaCalculator';
import SgpaCalculator from './tools/SgpaCalculator';
import PercentageCalculator from './tools/PercentageCalculator';
import AttendanceCalculator from './tools/AttendanceCalculator';
import AgeCalculator from './tools/AgeCalculator';
import QrCodeGenerator from './tools/QrCodeGenerator';
import UnitConverter from './tools/UnitConverter';
import ResumeBuilder from './tools/ResumeBuilder';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
}

// 404 Not Found Page
function NotFoundPage() {
  return (
    <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--primary-600)', marginBottom: '0.5rem' }}>404</h1>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--navy-900)' }}>Page Not Found</h2>
        <p style={{ color: 'var(--slate-600)', marginBottom: '2rem' }}>
          The tool or page you are looking for might have been moved or does not exist.
        </p>
        <Link to="/" className="btn btn-primary">
          Return to Home
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          
          {/* 8 Primary Student Tools */}
          <Route path="/tools/cgpa-calculator" element={<CgpaCalculator />} />
          <Route path="/tools/sgpa-calculator" element={<SgpaCalculator />} />
          <Route path="/tools/percentage-calculator" element={<PercentageCalculator />} />
          <Route path="/tools/attendance-calculator" element={<AttendanceCalculator />} />
          <Route path="/tools/age-calculator" element={<AgeCalculator />} />
          <Route path="/tools/qr-generator" element={<QrCodeGenerator />} />
          <Route path="/tools/unit-converter" element={<UnitConverter />} />
          <Route path="/tools/resume-builder" element={<ResumeBuilder />} />

          {/* Legal & Informational Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}
