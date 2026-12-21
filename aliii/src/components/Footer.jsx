import React from 'react';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../context/ThemeContext';

function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__verse">
            “For I know the plans I have for you…” — Jeremiah 29:11
          </p>
          <p className="footer__mood">
            {isDark
              ? 'Viewing in Starlight Mode 🌙 — peaceful night under God’s stars'
              : 'Viewing in Sunrise Mode ☀️ — bright morning filled with hope'}
          </p>
        </div>

        <ThemeToggle compact />
      </div>
    </footer>
  );
}

export default Footer;
