import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Calculator, 
  Percent, 
  CalendarCheck, 
  Clock, 
  QrCode, 
  ArrowLeftRight, 
  FileText, 
  Search, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Sparkles, 
  CheckCircle,
  ChevronDown
} from 'lucide-react';
import { TOOLS_DATA, CATEGORIES } from '../data/toolsData';
import AdSlot from '../components/AdSlot';

const ICON_MAP = {
  GraduationCap,
  Calculator,
  Percent,
  CalendarCheck,
  Clock,
  QrCode,
  ArrowLeftRight,
  FileText
};

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const filteredTools = TOOLS_DATA.filter((tool) => {
    const matchesCat = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesSearch = 
      tool.title.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      tool.shortDesc.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      tool.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase().trim()));
    return matchesCat && matchesSearch;
  });

  const faqs = [
    {
      q: 'Is Student Utility Hub completely free to use?',
      a: 'Yes, 100%! All calculators, converters, QR generators, and resume builders on Student Utility Hub are completely free forever without any hidden subscriptions or sign-ups.'
    },
    {
      q: 'Is my personal information and grade data stored on a server?',
      a: 'No. All calculations, grades, attendance numbers, and resume content are processed exclusively in your browser (client-side) and saved to your device’s local storage when applicable. We do not harvest or store your private academic data.'
    },
    {
      q: 'Can I use these calculators on my mobile phone or tablet?',
      a: 'Absolutely! The entire website is designed with a responsive layout optimized for smartphones, tablets, laptops, and college computer lab monitors.'
    },
    {
      q: 'Are the CGPA and SGPA formulas aligned with standard university grading scales?',
      a: 'Yes. We support standard 10-point scales (AICTE, UGC, CBSE) with the 9.5 multiplier, as well as 4.0 US GPA scales and custom credit weightings.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-bg-shapes"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-pill-badge">
              <span className="pulse-dot"></span>
              <span>100% Free College Utilities • No Sign-Up Required</span>
            </div>

            <h1 id="hero-title" className="hero-heading">
              All Your Student Tools in <span className="gradient-text">One Place</span>
            </h1>

            <p className="hero-subtitle">
              Free, simple and fast tools designed to make student life easier.
            </p>

            <div className="hero-buttons">
              <a href="#explore-tools" className="btn btn-primary btn-lg">
                <span>Explore Tools</span>
                <ArrowRight size={18} />
              </a>
              <Link to="/tools/resume-builder" className="btn btn-secondary btn-lg">
                <FileText size={18} />
                <span>Build Resume (PDF)</span>
              </Link>
            </div>

            <div className="hero-stats-row">
              <div className="stat-item">
                <div className="stat-number">8+ Tools</div>
                <div className="stat-label">Academic & Daily Utilities</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100% Free</div>
                <div className="stat-label">Client-Side & Private</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">Instant Results</div>
                <div className="stat-label">Real-time Calculation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Homepage Advertisement Slot */}
      <div className="container">
        <AdSlot slotType="leaderboard" slotId="home-top-leaderboard" label="Sponsored Student Offer" />
      </div>

      {/* Tools Catalog Section */}
      <section id="explore-tools" className="container" style={{ padding: '2rem 1.5rem 4rem' }}>
        <div className="section-header" style={{ marginBottom: '1.5rem' }}>
          <span className="section-tag">Instant Utilities</span>
          <h2 className="section-title">Explore Academic & Productivity Tools</h2>
          <p className="section-desc">
            Choose a calculator or utility below to streamline your semester coursework and campus tasks.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="tools-filter-bar">
          <div className="filter-pills" role="tablist" aria-label="Tool Categories">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`filter-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="search-input-box">
            <Search size={16} className="search-input-icon" />
            <input
              type="text"
              placeholder="Search tools (e.g. CGPA, Attendance, QR)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Filter tools"
            />
          </div>
        </div>

        {/* Tools Cards Grid */}
        {filteredTools.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem', margin: '2rem 0' }}>
            <p style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--navy-900)' }}>No matching tools found</p>
            <p style={{ color: 'var(--slate-500)', marginTop: '0.5rem' }}>Try clearing your search query or choosing another category.</p>
            <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }} className="btn btn-secondary btn-sm" style={{ marginTop: '1rem' }}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="tools-grid">
            {filteredTools.map((tool) => {
              const Icon = ICON_MAP[tool.iconName] || Sparkles;
              return (
                <Link
                  key={tool.id}
                  to={tool.path}
                  className="tool-card"
                  aria-label={`Open ${tool.title}`}
                >
                  <div className="tool-card-header">
                    <div className={`tool-icon-wrapper ${tool.colorClass}`}>
                      <Icon size={26} />
                    </div>
                    <span className={`tool-badge badge-${tool.category === 'academic' ? 'academic' : tool.category === 'career' ? 'career' : 'popular'}`}>
                      {tool.badge}
                    </span>
                  </div>

                  <h3 className="tool-title">{tool.title}</h3>
                  <p className="tool-description">{tool.shortDesc}</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '1.25rem' }}>
                    {tool.features.map((feat, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--slate-600)' }}>
                        <CheckCircle size={13} color="var(--primary-600)" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="tool-action-row">
                    <span>Use Tool</span>
                    <span className="tool-action-arrow">→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Why Students Love Us (Feature Highlights) */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Designed for Campus Life</span>
            <h2 className="section-title">Why Students Worldwide Use Our Hub</h2>
            <p className="section-desc">
              Built with precision, student privacy, and lightning-fast responsiveness at its core.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-box-icon">
                <Zap size={22} />
              </div>
              <h3 className="feature-box-title">Instant & Real-Time</h3>
              <p className="feature-box-desc">
                Calculations update as you type. No waiting, no page reloads, and zero unnecessary redirects.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-box-icon">
                <ShieldCheck size={22} />
              </div>
              <h3 className="feature-box-title">Client-Side Privacy</h3>
              <p className="feature-box-desc">
                Your grades, attendance numbers, and personal resume details never leave your browser device.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-box-icon">
                <FileText size={22} />
              </div>
              <h3 className="feature-box-title">Clean PDF & Print Export</h3>
              <p className="feature-box-desc">
                Generate high-resolution ATS-compliant resumes and download QR codes without watermarks.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-box-icon">
                <GraduationCap size={22} />
              </div>
              <h3 className="feature-box-title">Academic Alignment</h3>
              <p className="feature-box-desc">
                Conforming to standard Indian and international university grading systems (UGC, AICTE, CBSE, 4.0 GPA).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mid-page Ad Slot */}
      <div className="container">
        <AdSlot slotType="banner" slotId="home-mid-banner" label="Student Learning Resources & Discounts" />
      </div>

      {/* Homepage FAQ Section */}
      <section className="faq-section container">
        <div className="section-header">
          <span className="section-tag">Common Questions</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-desc">
            Everything you need to know about our calculators and student privacy.
          </p>
        </div>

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
    </div>
  );
}
