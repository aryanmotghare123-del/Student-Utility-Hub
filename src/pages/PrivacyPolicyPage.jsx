import React, { useEffect } from 'react';
import AdSlot from '../components/AdSlot';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy | Student Utility Hub';
  }, []);

  return (
    <div className="tool-page-wrapper">
      <div className="container-narrow">
        <div className="tool-header-card" style={{ textAlign: 'center', justifyContent: 'center' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <span className="tool-badge badge-academic" style={{ marginBottom: '0.75rem', display: 'inline-block' }}>
              Student Data Protection
            </span>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '0.75rem' }}>
              Privacy Policy
            </h1>
            <p style={{ color: 'var(--slate-600)', fontSize: '0.95rem' }}>
              Last updated: October 2026. Learn how we prioritize student privacy and local device processing.
            </p>
          </div>
        </div>

        <AdSlot slotType="banner" slotId="privacy-top-banner" />

        <div className="card tool-info-section" style={{ marginTop: 0 }}>
          <h3>1. Our Commitment to Student Privacy</h3>
          <p>
            At <strong>Student Utility Hub</strong>, student privacy is a founding principle. We believe that calculating your college grades, attendance rates, or drafting your resume should never require submitting personal data to third-party databases.
          </p>

          <h3>2. Client-Side Data Processing</h3>
          <p>
            All computations in our CGPA Calculator, SGPA Calculator, Percentage Calculator, Attendance Calculator, Age Calculator, QR Code Generator, Unit Converter, and Resume Builder are executed <strong>locally inside your web browser</strong> using JavaScript.
          </p>
          <ul>
            <li>We do not store your grades, attendance numbers, or dates of birth on remote servers.</li>
            <li>Resume builder draft data is saved exclusively to your browser's <code>localStorage</code> on your local device.</li>
            <li>You can clear saved drafts at any time by clearing your browser cache or clicking "Clear" in the tool.</li>
          </ul>

          <h3>3. Cookies and Google AdSense Advertising</h3>
          <p>
            To keep all calculators 100% free for students, Student Utility Hub displays non-intrusive advertisements provided by third-party advertising partners such as Google AdSense.
          </p>
          <ul>
            <li>Third-party vendors, including Google, use cookies to serve ads based on prior visits to our website or other websites.</li>
            <li>Google's use of advertising cookies enables it and its partners to serve ads based on your visit to this and other sites on the Internet.</li>
            <li>You may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</li>
          </ul>

          <h3>4. Analytics and Log Data</h3>
          <p>
            We may analyze aggregated, non-personally identifiable traffic metrics (such as page views and browser types) to monitor hub stability and optimize tool load performance.
          </p>

          <h3>5. Contact Us Regarding Privacy</h3>
          <p>
            If you have questions regarding this Privacy Policy, please visit our <a href="/contact">Contact Page</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
