import React, { useEffect, useState } from 'react';
import DynamicBackground from './DynamicBackground';
import { PRAYER_TEXT } from '../data/content';
import { useTheme } from '../context/ThemeContext';

const NOTE_STORAGE_KEY = 'aliii-prayer-note';

function PrayerSection() {
  const { isDark } = useTheme();
  const [saidAmen, setSaidAmen] = useState(false);
  const [note, setNote] = useState(() => {
    try {
      return window.localStorage.getItem(NOTE_STORAGE_KEY) || '';
    } catch (e) {
      return '';
    }
  });
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (!savedToast) return undefined;
    const t = setTimeout(() => setSavedToast(false), 2200);
    return () => clearTimeout(t);
  }, [savedToast]);

  const handleSaveNote = () => {
    try {
      window.localStorage.setItem(NOTE_STORAGE_KEY, note);
    } catch (e) {
      // Ignore storage errors
    }
    setSavedToast(true);
  };

  return (
    <section id="prayer" className="section section--with-bg section--prayer">
      <DynamicBackground
        variant="sanctuary"
        overlayClass="dynamic-bg__overlay--sanctuary"
        position={isDark ? 'right bottom' : 'center bottom'}
      />

      <div className="container container--narrow">
        <div className="section-header">
          <span className="section-eyebrow">
            <span aria-hidden="true">{isDark ? '🕯️' : '🕊️'}</span> Quiet Sanctuary
          </span>
          <h2 className="section-title">{PRAYER_TEXT.title}</h2>
          <p className="section-subtitle">
            {isDark
              ? 'Read slowly in the quiet candlelight—peace is right here beside you.'
              : 'Pause in the warm morning light and receive this blessing over your day.'}
          </p>
        </div>

        <div className="prayer-layout">
          <article className="prayer-card card">
            <div className={`prayer-card__emblem ${isDark ? 'is-candle' : ''}`} aria-hidden="true">
              {isDark ? '🕯️' : '🤍'}
            </div>

            <div className="prayer-card__text">
              {PRAYER_TEXT.lines.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>

            <div className="prayer-card__actions">
              <button
                type="button"
                className={`btn ${saidAmen ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setSaidAmen((prev) => !prev)}
                aria-pressed={saidAmen}
              >
                {saidAmen ? 'Amen, so be it ♡' : 'Say Amen'}
              </button>
            </div>
          </article>

          <div className="prayer-note card">
            <h3 className="prayer-note__title">Write a Little Prayer or Gratitude</h3>
            <p className="prayer-note__desc">
              Saved privately right here on your device whenever you want to revisit it.
            </p>
            <textarea
              className="prayer-note__input"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Today I am thankful for… / Lord, please hold…"
              aria-label="Personal prayer or gratitude note"
            />
            <div className="prayer-note__footer">
              <button type="button" className="btn btn-primary btn-sm" onClick={handleSaveNote}>
                Save Note
              </button>
              {savedToast && (
                <span className="prayer-note__saved" role="status">
                  Saved gently ♡
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PrayerSection;
