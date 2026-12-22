import React, { useState } from 'react';
import DynamicBackground from './DynamicBackground';
import { PERSONAL_MESSAGES, VERSE_REMINDERS } from '../data/content';
import { useTheme } from '../context/ThemeContext';

function pickRandomIndex(currentIndex, length) {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (currentIndex !== null && next === currentIndex) {
    next = (next + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

function LittleRemindersSection() {
  const { isDark } = useTheme();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [revealKey, setRevealKey] = useState(0);

  const activeReminder = selectedIndex !== null ? VERSE_REMINDERS[selectedIndex] : null;

  const handleRevealReminder = () => {
    setSelectedIndex((prev) => pickRandomIndex(prev, VERSE_REMINDERS.length));
    setRevealKey((prev) => prev + 1);
  };

  return (
    <section id="little-reminders" className="section section--with-bg section--reminders">
      <DynamicBackground
        variant="sanctuary"
        overlayClass="dynamic-bg__overlay--sanctuary"
        position={isDark ? 'right bottom' : 'center bottom'}
      />

      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <span aria-hidden="true">{isDark ? '✦' : '🌼'}</span> Little Reminders
          </span>
          <h2 className="section-title">Little Reminders</h2>
          <p className="section-subtitle">
            {isDark
              ? 'Soft words to hold close beneath the night sky, whenever your heart needs a little warmth.'
              : 'Gentle notes of encouragement for bright mornings and quiet days alike.'}
          </p>
        </div>

        {/* Interactive Random Verse & Reflection Card */}
        <div className="reminders-interactive card">
          <div className="reminders-interactive__intro">
            <span className="reminders-interactive__icon" aria-hidden="true">
              {isDark ? '🌙' : '☀️'}
            </span>
            <h3 className="reminders-interactive__heading">Need a quiet word right now?</h3>
            <p className="reminders-interactive__sub">
              Tap below to reveal a Bible verse paired with a personal reminder chosen just to encourage you.
            </p>
          </div>

          <div className="reminders-interactive__cta">
            <button
              type="button"
              className="btn-gold-glow"
              onClick={handleRevealReminder}
            >
              A Little Reminder for You <span aria-hidden="true">♡</span>
            </button>
          </div>

          {activeReminder && (
            <article
              key={revealKey}
              className="reminder-reveal"
              aria-live="polite"
            >
              <span className="reminder-reveal__badge">{activeReminder.theme}</span>
              <h4 className="reminder-reveal__ref">{activeReminder.reference}</h4>
              <blockquote className="reminder-reveal__verse">
                {activeReminder.verse}
              </blockquote>
              <p className="reminder-reveal__reflection">
                {activeReminder.reflection}
              </p>
              <div className="reminder-reveal__actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleRevealReminder}
                >
                  Show Me Another <span aria-hidden="true">✦</span>
                </button>
              </div>
            </article>
          )}
        </div>

        {/* Personal Heartfelt Messages Grid */}
        <div className="reminders-messages">
          <div className="reminders-messages__header">
            <h3 className="reminders-messages__title">Notes to Keep Close</h3>
            <p className="reminders-messages__subtitle">
              Short, sincere reminders, because you deserve to hear them often.
            </p>
          </div>

          <div className="reminder-grid">
            {PERSONAL_MESSAGES.map((message, index) => (
              <article key={index} className="reminder-note-card card">
                <span className="reminder-note-card__mark" aria-hidden="true">♡</span>
                <p className="reminder-note-card__text">{message}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LittleRemindersSection;
