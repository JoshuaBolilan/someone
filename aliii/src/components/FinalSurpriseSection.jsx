import React, { useState } from 'react';
import DynamicBackground from './DynamicBackground';
import { SURPRISE_MESSAGE } from '../data/content';
import { useTheme } from '../context/ThemeContext';

const BURST_PARTICLES = [
  { x: '-130px', y: '-90px', delay: '0s', char: '✦' },
  { x: '-85px', y: '-125px', delay: '0.06s', char: '♡' },
  { x: '-35px', y: '-140px', delay: '0.1s', char: '✨' },
  { x: '25px', y: '-135px', delay: '0.04s', char: '✦' },
  { x: '80px', y: '-120px', delay: '0.12s', char: '♡' },
  { x: '132px', y: '-82px', delay: '0.08s', char: '✨' },
  { x: '-115px', y: '-25px', delay: '0.14s', char: '♡' },
  { x: '118px', y: '-20px', delay: '0.05s', char: '✦' },
];

function FinalSurpriseSection() {
  const [opened, setOpened] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  return (
    <section id="surprise" className="section section--with-bg section--surprise">
      <DynamicBackground variant="hope" overlayClass="dynamic-bg__overlay--hope" position="center center" />

      <div className="container container--narrow">
        <div className="section-header">
          <span className="section-eyebrow">
            <span aria-hidden="true">{isDark ? '🌟' : '🌈'}</span> Final Surprise
          </span>
          <h2 className="section-title">One Last Promise Before You Go</h2>
          <p className="section-subtitle">
            Tap the keepsake envelope below to open a quiet reminder crafted just for you.
          </p>
        </div>

        <div className={`surprise-stage ${opened ? 'is-opened' : ''}`}>
          {opened && (
            <div className="surprise-burst" aria-hidden="true">
              {BURST_PARTICLES.map((p, idx) => (
                <span
                  key={idx}
                  className="surprise-burst__item"
                  style={{
                    '--tx': p.x,
                    '--ty': p.y,
                    animationDelay: p.delay,
                  }}
                >
                  {p.char}
                </span>
              ))}
            </div>
          )}

          {!opened ? (
            <button
              type="button"
              className="envelope-btn"
              onClick={() => setOpened(true)}
              aria-label="Open your final surprise keepsake message"
            >
              <span className="envelope-btn__flap" aria-hidden="true" />
              <span className="envelope-btn__seal" aria-hidden="true">♡</span>
              <span className="envelope-btn__title">Open Your Surprise</span>
              <span className="envelope-btn__sub">Sealed with hope & prayers</span>
            </button>
          ) : (
            <article className="surprise-card card">
              <div className="surprise-card__badge">{SURPRISE_MESSAGE.badge}</div>
              <h3 className="surprise-card__title">{SURPRISE_MESSAGE.title}</h3>
              <p className="surprise-card__body">{SURPRISE_MESSAGE.body}</p>

              <blockquote className="surprise-card__verse">
                <p>{SURPRISE_MESSAGE.verseText}</p>
                <footer>— {SURPRISE_MESSAGE.verseRef}</footer>
              </blockquote>

              <div className="surprise-card__actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={toggleTheme}
                  aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                >
                  {isDark ? '☀️ Experience Sunrise Mode' : '🌙 Experience Starlight Mode'}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setOpened(false)}
                >
                  Seal It Again
                </button>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

export default FinalSurpriseSection;
