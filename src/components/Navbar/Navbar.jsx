import { useState, useEffect } from 'react';
import './Navbar.css';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Our Process', href: '#process' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#estimate' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <a href="#" className="navbar__logo" onClick={handleNavClick}>
          <svg className="navbar__logo-icon" width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
            <polygon points="17,3 31,15 31,31 3,31 3,15" fill="rgba(201,168,76,0.08)" stroke="#c9a84c" strokeWidth="1.5" strokeLinejoin="round"/>
            <polygon points="17,3 31,15 3,15" fill="#c9a84c" opacity="0.85"/>
            <rect x="11" y="20" width="5" height="11" fill="#c9a84c" opacity="0.6" rx="1"/>
            <rect x="18" y="20" width="5" height="11" fill="#c9a84c" opacity="0.6" rx="1"/>
            <rect x="13" y="24" width="8" height="7" fill="#c9a84c" opacity="0.9" rx="1"/>
          </svg>
          <div className="navbar__logo-text">
            <span className="navbar__logo-apex">APEX</span>
            <span className="navbar__logo-sub">CONTRACTING</span>
          </div>
        </a>

        <nav className={`navbar__nav${menuOpen ? ' navbar__nav--open' : ''}`}>
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="navbar__link" onClick={handleNavClick}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#estimate" className="btn-primary navbar__cta" onClick={handleNavClick}>
            Get Free Estimate
          </a>
        </nav>

        <button
          className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
