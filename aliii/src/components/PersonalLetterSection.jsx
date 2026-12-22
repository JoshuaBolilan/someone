import React from 'react';
import { PERSONAL_LETTER } from '../data/content';
import { useTheme } from '../context/ThemeContext';

function PersonalLetterSection() {
  const { isDark } = useTheme();

  return (
    <section id="letter" className="section section--letter">
      <div className="container container--narrow">
        <div className="section-header">
          <span className="section-eyebrow">
            <span aria-hidden="true">{isDark ? '✦' : '✿'}</span> A Note From the Heart
          </span>
          <h2 className="section-title">My Letter For You</h2>
          <p className="section-subtitle">
            Take a quiet breath, slow down for a minute, and let these words meet you right where you are.
          </p>
        </div>

        <article className="letter-paper">
          <div className="letter-paper__seal" aria-hidden="true">
            {isDark ? '🌙' : '☀️'}
          </div>
          <p className="letter-paper__salutation">{PERSONAL_LETTER.salutation}</p>

          <div className="letter-paper__body">
            {PERSONAL_LETTER.paragraphs.map((para, index) => (
              <p key={index}>
                {index === PERSONAL_LETTER.paragraphs.length - 1 ? <strong>{para}</strong> : para}
              </p>
            ))}
          </div>

          <div className="letter-paper__footer">
            <p className="letter-paper__closing">{PERSONAL_LETTER.closing}</p>
            <p className="letter-paper__signature">{PERSONAL_LETTER.signature}</p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default PersonalLetterSection;
