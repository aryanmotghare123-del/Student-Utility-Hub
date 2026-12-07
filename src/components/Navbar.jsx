import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { 
  GraduationCap, 
  Search, 
  Menu, 
  X, 
  FileText, 
  ChevronDown
} from 'lucide-react';
import SearchModal from './SearchModal';
import { TOOLS_DATA } from '../data/toolsData';

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isToolsDropdownOpen, setIsToolsDropdownOpen] = useState(false);
  const location = useLocation();

  // Close menus on route changes
  const currentPath = location.pathname;
  useEffect(() => {
    // Only reset dropdown when location changes
  }, [currentPath]);

  // Global hotkey Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setIsToolsDropdownOpen(false);
  };

  return (
    <>
      <header className="navbar no-print">
        <div className="container">
          <div className="navbar-inner">
            {/* Brand Logo */}
            <Link to="/" className="brand-logo" title="Student Utility Hub Home" onClick={closeAllMenus}>
              <div className="logo-icon">
                <GraduationCap size={24} />
              </div>
              <span>Student Utility Hub</span>
              <span className="brand-badge">Free</span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="nav-links">
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end onClick={closeAllMenus}>
                Home
              </NavLink>

              {/* Tools Dropdown */}
              <div 
                style={{ position: 'relative' }}
                onMouseEnter={() => setIsToolsDropdownOpen(true)}
                onMouseLeave={() => setIsToolsDropdownOpen(false)}
              >
                <button
                  className={`nav-link ${location.pathname.startsWith('/tools') ? 'active' : ''}`}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                  onClick={() => setIsToolsDropdownOpen(!isToolsDropdownOpen)}
                >
                  <span>Tools</span>
                  <ChevronDown size={14} />
                </button>

                {isToolsDropdownOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: '-50px',
                      width: '320px',
                      background: 'white',
                      borderRadius: 'var(--radius-lg)',
                      boxShadow: 'var(--shadow-xl)',
                      border: '1px solid var(--border-color)',
                      padding: '0.75rem',
                      display: 'grid',
                      gridTemplateColumns: '1fr',
                      gap: '0.25rem',
                      zIndex: 100,
                      animation: 'scaleUp 0.15s ease'
                    }}
                  >
                    <div style={{ padding: '0.35rem 0.6rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-400)', textTransform: 'uppercase' }}>
                      All Student Utilities
                    </div>
                    {TOOLS_DATA.map((tool) => (
                      <Link
                        key={tool.id}
                        to={tool.path}
                        onClick={closeAllMenus}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          padding: '0.5rem 0.75rem',
                          borderRadius: 'var(--radius-md)',
                          color: 'var(--navy-900)',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          transition: 'background 0.15s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--primary-50)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <span style={{ fontSize: '1rem' }}>✦</span>
                        <span>{tool.title}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeAllMenus}>
                About
              </NavLink>

              <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeAllMenus}>
                Contact
              </NavLink>
            </nav>

            {/* Nav Actions */}
            <div className="nav-actions">
              <button 
                className="search-trigger-btn"
                onClick={() => setIsSearchOpen(true)}
                title="Search Tools (Ctrl+K)"
              >
                <Search size={15} />
                <span>Search tools...</span>
                <kbd className="kbd-shortcut">Ctrl K</kbd>
              </button>

              <Link to="/tools/resume-builder" className="btn btn-primary btn-sm" onClick={closeAllMenus}>
                <FileText size={15} />
                <span>Resume</span>
              </Link>

              {/* Mobile Hamburger Button */}
              <button 
                className="mobile-menu-btn"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <button 
              className="search-trigger-btn" 
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}
              style={{ width: '100%', justifyContent: 'space-between', marginBottom: '0.5rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Search size={16} />
                <span>Search all tools...</span>
              </div>
              <kbd className="kbd-shortcut">Search</kbd>
            </button>

            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end onClick={closeAllMenus}>
              Home
            </NavLink>
            <div style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-400)', textTransform: 'uppercase' }}>
              Student Tools
            </div>
            {TOOLS_DATA.map(tool => (
              <NavLink 
                key={tool.id} 
                to={tool.path}
                onClick={closeAllMenus}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                style={{ paddingLeft: '1.5rem', fontSize: '0.9rem' }}
              >
                {tool.title}
              </NavLink>
            ))}
            <div style={{ borderTop: '1px solid var(--border-color)', margin: '0.5rem 0' }}></div>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeAllMenus}>
              About
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeAllMenus}>
              Contact
            </NavLink>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
