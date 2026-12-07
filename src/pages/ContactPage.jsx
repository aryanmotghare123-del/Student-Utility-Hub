import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import AdSlot from '../components/AdSlot';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'feature',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Contact & Feedback | Student Utility Hub';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="tool-page-wrapper">
      <div className="container-narrow">
        <div className="tool-header-card" style={{ textAlign: 'center', justifyContent: 'center' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <span className="tool-badge badge-popular" style={{ marginBottom: '0.75rem', display: 'inline-block' }}>
              We'd Love to Hear From You
            </span>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '0.75rem' }}>
              Contact & Student Feedback
            </h1>
            <p style={{ color: 'var(--slate-600)', fontSize: '1.05rem' }}>
              Have a suggestion for a new student tool? Found a calculation bug? Reach out to our team below.
            </p>
          </div>
        </div>

        <AdSlot slotType="banner" slotId="contact-top-banner" />

        <div className="card" style={{ padding: '2.5rem' }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div style={{ width: '4rem', height: '4rem', background: 'var(--success-50)', color: 'var(--success-500)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <CheckCircle2 size={36} />
              </div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '0.5rem' }}>
                Thank You, {formData.name}!
              </h2>
              <p style={{ color: 'var(--slate-600)', maxWidth: '480px', margin: '0 auto 2rem' }}>
                Your feedback regarding <strong>{formData.topic}</strong> has been received. Our team regularly reviews student suggestions to improve our calculators.
              </p>
              <button 
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', topic: 'feature', message: '' });
                }} 
                className="btn btn-secondary"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {error && (
                <div style={{ padding: '0.75rem 1rem', background: 'var(--danger-50)', border: '1px solid #fecaca', color: 'var(--danger-600)', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
                  {error}
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Aryan Sharma"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Your Student / Personal Email *</label>
                  <input
                    type="email"
                    className="form-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="aryan@college.edu"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Subject Topic</label>
                <select
                  className="form-select"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                >
                  <option value="feature">Suggest a New Student Calculator / Tool</option>
                  <option value="bug">Report a Bug / Formula Discrepancy</option>
                  <option value="partnership">Academic Partnership / Advertising</option>
                  <option value="general">General Student Query</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Message Details *</label>
                <textarea
                  className="form-textarea"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us what tool you'd like to see or how we can assist..."
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                <Send size={16} />
                <span>Submit Student Feedback</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
