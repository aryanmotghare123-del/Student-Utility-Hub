import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, ArrowRight } from 'lucide-react';
import AdSlot from '../components/AdSlot';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Us | Student Utility Hub';
  }, []);

  return (
    <div className="tool-page-wrapper">
      <div className="container-narrow">
        <div className="tool-header-card" style={{ textAlign: 'center', justifyContent: 'center' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <span className="tool-badge badge-academic" style={{ marginBottom: '0.75rem', display: 'inline-block' }}>
              Our Mission
            </span>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '0.75rem' }}>
              About Student Utility Hub
            </h1>
            <p style={{ color: 'var(--slate-600)', fontSize: '1.05rem' }}>
              Building the cleanest, fastest, and most dependable free toolkit for high school and university students across the globe.
            </p>
          </div>
        </div>

        <AdSlot slotType="banner" slotId="about-top-banner" />

        <div className="card" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--navy-900)' }}>
            Why We Built Student Utility Hub
          </h2>
          <p style={{ color: 'var(--slate-600)', lineHeight: 1.8, marginBottom: '1.25rem' }}>
            Every semester, millions of students juggle complex grade calculations, attendance percentages, resume deadlines, and academic unit conversions. 
            Too often, existing online tools are cluttered with spammy pop-ups, mandatory login paywalls, or broken calculation scripts.
          </p>
          <p style={{ color: 'var(--slate-600)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
            <strong>Student Utility Hub</strong> was created to deliver an ad-friendly, reliable, and beautifully designed suite of student tools that work seamlessly on any device.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', margin: '2rem 0' }}>
            <div style={{ padding: '1.25rem', background: 'var(--slate-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--navy-900)', marginBottom: '0.5rem' }}>
                <Shield size={18} color="var(--success-500)" />
                <span>100% Privacy Focused</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)' }}>
                Your scores and resume information remain in your browser storage. We never collect or sell student academic records.
              </p>
            </div>

            <div style={{ padding: '1.25rem', background: 'var(--slate-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--navy-900)', marginBottom: '0.5rem' }}>
                <Zap size={18} color="var(--warning-500)" />
                <span>Modern React Architecture</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)' }}>
                Built on high-performance React and Vite for instant, zero-latency calculations without server roundtrips.
              </p>
            </div>
          </div>

          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: '2rem', marginBottom: '0.75rem' }}>
            Our Core Values
          </h3>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--slate-600)', lineHeight: 1.8 }}>
            <li><strong>Accuracy First:</strong> Formulas rigorously verified against UGC, AICTE, and CBSE guidelines.</li>
            <li><strong>Zero Barrier to Entry:</strong> No mandatory logins, no credit cards, and no paywalls.</li>
            <li><strong>Clean Student Experience:</strong> Respectful, unobtrusive layouts designed to assist studying.</li>
          </ul>

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <Link to="/" className="btn btn-primary">
              <span>Start Using Free Tools</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
