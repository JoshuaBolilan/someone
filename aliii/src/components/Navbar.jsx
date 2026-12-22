import React, { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#letter', label: 'Letter' },
  { href: '#verses', label: 'Verses' },
  { href: '#memories', label: 'Memories' },
  { href: '#little-reminders', label: 'Little Reminders' },
  { href: '#surprise', label: 'Surprise' },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-nav__inner">
        <a href="#home" className="site-nav__brand" aria-label="Go to top, Ali">
          <span className="site-nav__brand-mark" aria-hidden="true">♡</span>
          <span className="site-nav__brand-text">Ali</span>
        </a>

        <nav className="site-nav__links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-nav__actions">
          <ThemeToggle />
          <button
            type="button"
            className="site-nav__menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {/* Mobile collapsible navigation drawer */}
      <div className={`site-nav__mobile ${menuOpen ? 'is-open' : ''}`}>
        <nav className="site-nav__mobile-links" aria-label="Mobile navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="site-nav__mobile-link"
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
