import React from 'react';
import DynamicBackground from './DynamicBackground';
import { KEY_VERSE } from '../data/content';
import { useTheme } from '../context/ThemeContext';

function HeroSection() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <section id="home" className="hero-section">
      <DynamicBackground variant="hero" overlayClass="dynamic-bg__overlay--hero" position="center center" />

      <div className="hero-section__content container">
        <div className="mood-pill">
          <span aria-hidden="true">{isDark ? '🌙' : '☀️'}</span>
          <span>{isDark ? 'Quiet Night Under God’s Stars' : 'Peaceful Sunrise Filled With Hope'}</span>
        </div>

        <h1 className="hero-section__title">
          God Is With You,
          <span className="hero-section__title-accent"> And His Plans Are Beautiful</span>
        </h1>

        <blockquote className="hero-verse-card">
          <p className="hero-verse-card__text">{KEY_VERSE.text}</p>
          <footer className="hero-verse-card__ref">, {KEY_VERSE.reference}</footer>
        </blockquote>

        <p className="hero-section__subtitle">
          Whether you are stepping into a bright golden morning or resting beneath a gentle starry sky,
          His love surrounds every chapter of your life.
        </p>

        <div className="hero-section__actions">
          <a href="#letter" className="btn btn-primary">
            Read Your Letter <span aria-hidden="true">♡</span>
          </a>
          <a href="#verses" className="btn btn-secondary">
            Explore Promises
          </a>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? '☀️ Try Sunrise Mode' : '🌙 Try Starlight Mode'}
          </button>
        </div>
      </div>

      <a href="#letter" className="scroll-cue" aria-label="Scroll down to personal letter">
        <span className="scroll-cue__text">Scroll gently</span>
        <span className="scroll-cue__arrow" aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

export default HeroSection;
