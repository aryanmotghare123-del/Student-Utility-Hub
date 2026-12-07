import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { TOOLS_DATA } from '../data/toolsData';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const filteredTools = TOOLS_DATA.filter((tool) => {
    const q = query.toLowerCase().trim();
    return (
      tool.title.toLowerCase().includes(q) ||
      tool.shortDesc.toLowerCase().includes(q) ||
      tool.category.toLowerCase().includes(q) ||
      tool.features.some(f => f.toLowerCase().includes(q))
    );
  });

  const handleSelect = useCallback((tool) => {
    navigate(tool.path);
    onClose();
  }, [navigate, onClose]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredTools.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredTools.length) % (filteredTools.length || 1));
      } else if (e.key === 'Enter' && filteredTools[selectedIndex]) {
        e.preventDefault();
        handleSelect(filteredTools[selectedIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredTools, handleSelect, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '580px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', gap: '0.75rem' }}>
          <Search size={20} color="var(--primary-600)" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search tools, formulas, features (e.g. CGPA, Bunks, QR, Resume)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: '1.05rem',
              color: 'var(--navy-900)'
            }}
          />
          <button 
            onClick={onClose}
            className="btn-icon-only"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--slate-400)' }}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ maxHeight: '380px', overflowY: 'auto', padding: '0.75rem' }}>
          {filteredTools.length === 0 ? (
            <div style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--slate-500)' }}>
              <p style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>No tools found</p>
              <p style={{ fontSize: '0.85rem' }}>Try searching for "attendance", "grade", "percentage", or "pdf".</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-400)', textTransform: 'uppercase', padding: '0.5rem 0.75rem' }}>
                Tools & Calculators ({filteredTools.length})
              </div>
              {filteredTools.map((tool, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <div
                    key={tool.id}
                    onClick={() => handleSelect(tool)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: isSelected ? 'var(--primary-50)' : 'transparent',
                      border: isSelected ? '1px solid var(--primary-200)' : '1px solid transparent',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <div className={`tool-icon-wrapper ${tool.colorClass}`} style={{ width: '2.25rem', height: '2.25rem', borderRadius: '8px' }}>
                        <Sparkles size={16} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: isSelected ? 'var(--primary-700)' : 'var(--navy-900)' }}>
                          {tool.title}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--slate-500)', lineHeight: 1.3 }}>
                          {tool.shortDesc}
                        </div>
                      </div>
                    </div>
                    <ArrowRight size={16} color={isSelected ? 'var(--primary-600)' : 'var(--slate-300)'} />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1.25rem', background: 'var(--slate-50)', borderTop: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--slate-500)' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span><kbd className="kbd-shortcut">↑</kbd> <kbd className="kbd-shortcut">↓</kbd> to navigate</span>
            <span><kbd className="kbd-shortcut">Enter</kbd> to select</span>
            <span><kbd className="kbd-shortcut">Esc</kbd> to close</span>
          </div>
          <span>8 Free Tools</span>
        </div>
      </div>
    </div>
  );
}
