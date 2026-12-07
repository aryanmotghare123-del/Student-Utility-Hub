import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  ChevronRight, 
  Share2, 
  RotateCcw, 
  Sparkles, 
  HelpCircle, 
  BookOpen, 
  Check, 
  ArrowRight,
  ChevronDown
} from 'lucide-react';
import AdSlot from './AdSlot';
import { TOOLS_DATA } from '../data/toolsData';

export default function ToolLayout({
  toolId,
  title,
  subtitle,
  icon: Icon,
  colorClass = 'tool-icon-blue',
  badge = 'Tool',
  onReset,
  children,
  methodology,
  faqs = [],
  seoTitle,
  seoDescription
}) {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  // Dynamic SEO Title and Meta Description
  useEffect(() => {
    document.title = seoTitle || `${title} | Student Utility Hub`;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = seoDescription || `${title} - Free, accurate and instant student calculator online on Student Utility Hub.`;
  }, [title, seoTitle, seoDescription]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const relatedTools = TOOLS_DATA.filter(t => t.id !== toolId).slice(0, 3);

  return (
    <div className="tool-page-wrapper">
      <div className="container">
        {/* Breadcrumb Navigation */}
        <nav className="breadcrumbs no-print" aria-label="Breadcrumb">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Home size={14} />
            <span>Home</span>
          </Link>
          <ChevronRight size={14} />
          <span>Tools</span>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--navy-900)', fontWeight: 600 }}>{title}</span>
        </nav>

        {/* Top AdSense Slot */}
        <AdSlot slotType="banner" slotId={`top-banner-${toolId}`} label="Student Sponsored Resource" />

        {/* Tool Header Card */}
        <div className="tool-header-card no-print">
          <div className="tool-header-left">
            <div className={`tool-header-icon ${colorClass}`}>
              {Icon ? <Icon size={32} /> : <Sparkles size={32} />}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <span className="tool-badge badge-popular">{badge}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--slate-400)', fontWeight: 600 }}>100% Free & Private</span>
              </div>
              <h1 className="tool-header-title">{title}</h1>
              <p className="tool-header-subtitle">{subtitle}</p>
            </div>
          </div>

          <div className="tool-header-actions">
            {onReset && (
              <button 
                onClick={onReset} 
                className="btn btn-secondary btn-sm"
                title="Reset all inputs"
              >
                <RotateCcw size={15} />
                <span>Reset</span>
              </button>
            )}
            <button 
              onClick={handleShare} 
              className="btn btn-outline-primary btn-sm"
              title="Copy page link"
            >
              {copied ? <Check size={15} color="var(--success-500)" /> : <Share2 size={15} />}
              <span>{copied ? 'Link Copied!' : 'Share Tool'}</span>
            </button>
          </div>
        </div>

        {/* Tool Primary Interactive Area */}
        <main id="tool-main-content">
          {children}
        </main>

        {/* Mid Page AdSlot */}
        <AdSlot slotType="leaderboard" slotId={`mid-banner-${toolId}`} label="Campus Deals & Learning Partner" />

        {/* Educational Content & Methodology */}
        {methodology && (
          <section className="tool-info-section no-print" aria-labelledby="how-it-works-title">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-600)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <BookOpen size={18} />
              <span>Guide & Methodology</span>
            </div>
            <h2 id="how-it-works-title" style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0.4rem 0 1rem' }}>
              How to Use the {title} & Calculation Guide
            </h2>
            {methodology}
          </section>
        )}

        {/* FAQs Section */}
        {faqs && faqs.length > 0 && (
          <section className="faq-section no-print" style={{ padding: '2.5rem 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-600)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              <HelpCircle size={18} />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Frequently Asked Questions About {title}
            </h2>
            <div className="faq-list">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={index} className="faq-item">
                    <button
                      className="faq-question"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown 
                        size={18} 
                        style={{ 
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', 
                          transition: 'transform 0.2s',
                          color: 'var(--slate-400)'
                        }} 
                      />
                    </button>
                    {isOpen && (
                      <div className="faq-answer">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Related Tools Navigation */}
        <section className="no-print" style={{ marginTop: '3rem', paddingTop: '2.5rem', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--navy-900)' }}>
                More Free Student Calculators
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)' }}>Explore other useful utilities for your college semester</p>
            </div>
            <Link to="/" className="btn btn-secondary btn-sm">
              <span>View All Tools</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="tools-grid" style={{ marginBottom: '1rem' }}>
            {relatedTools.map(tool => (
              <Link key={tool.id} to={tool.path} className="tool-card">
                <div className="tool-card-header">
                  <div className={`tool-icon-wrapper ${tool.colorClass}`}>
                    <Sparkles size={22} />
                  </div>
                  <span className="tool-badge badge-academic">{tool.badge}</span>
                </div>
                <h4 className="tool-title">{tool.title}</h4>
                <p className="tool-description">{tool.shortDesc}</p>
                <div className="tool-action-row">
                  <span>Open Tool</span>
                  <span className="tool-action-arrow">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
