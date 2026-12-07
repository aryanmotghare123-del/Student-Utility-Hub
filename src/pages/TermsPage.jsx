import React, { useEffect } from 'react';
import AdSlot from '../components/AdSlot';

export default function TermsPage() {
  useEffect(() => {
    document.title = 'Terms of Service | Student Utility Hub';
  }, []);

  return (
    <div className="tool-page-wrapper">
      <div className="container-narrow">
        <div className="tool-header-card" style={{ textAlign: 'center', justifyContent: 'center' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <span className="tool-badge badge-popular" style={{ marginBottom: '0.75rem', display: 'inline-block' }}>
              Academic Terms
            </span>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '0.75rem' }}>
              Terms of Service
            </h1>
            <p style={{ color: 'var(--slate-600)', fontSize: '0.95rem' }}>
              Guidelines for using Student Utility Hub tools and academic calculators.
            </p>
          </div>
        </div>

        <AdSlot slotType="banner" slotId="terms-top-banner" />

        <div className="card tool-info-section" style={{ marginTop: 0 }}>
          <h3>1. Acceptance of Terms</h3>
          <p>
            By accessing and utilizing Student Utility Hub, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please discontinue using the service.
          </p>

          <h3>2. Educational Purpose & Academic Disclaimer</h3>
          <p>
            The tools, calculators, and algorithms provided on Student Utility Hub are designed for educational reference and estimation purposes only. 
            While we strive for precision aligning with AICTE, UGC, and international grading criteria, official university grade sheets and examination branch transcripts remain the definitive authority for student graduation and attendance eligibility.
          </p>

          <h3>3. Acceptable Use</h3>
          <p>
            You agree to use our calculators and tools solely for lawful, academic, and personal productivity purposes. You may not attempt to reverse engineer, disrupt, or exploit the platform's infrastructure.
          </p>

          <h3>4. Limitation of Liability</h3>
          <p>
            In no event shall Student Utility Hub or its contributors be held liable for any academic discrepancy, attendance detention, or admissions decisions resulting from the use of our calculators.
          </p>
        </div>
      </div>
    </div>
  );
}
