import React, { useState, useEffect } from 'react';
import { Search, Menu, X, FileText } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { profileData } from '../data';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Recognition' },
  { id: 'glimpses', label: 'Glimpses' }
];

const Navbar = ({ activeSection, onOpenCommand }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className="navbar-root">
        <nav className="navbar-pill" aria-label="Primary navigation">
          <a href="#hero" className="navbar-brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>{profileData.name}</span>
          </a>

          <div className="navbar-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="navbar-actions">
            <button
              type="button"
              onClick={onOpenCommand}
              className="cmd-trigger"
              aria-label="Open quick search"
              title="Quick jump (Ctrl+K / ⌘K)"
            >
              <Search size={14} />
              <span className="cmd-trigger-label">Search</span>
              <span className="cmd-kbd">⌘K</span>
            </button>

            <a
              href={profileData.resume}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
              style={{ gap: '6px' }}
            >
              <FileText size={14} />
              <span>Resume</span>
            </a>

            <ThemeToggle />

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <a
            href="#hero"
            className={activeSection === 'hero' ? 'active' : ''}
            onClick={handleNavClick}
          >
            Overview
          </a>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              onClick={handleNavClick}
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={handleNavClick}>
            Contact
          </a>
        </div>
      )}
    </>
  );
};

export default Navbar;
