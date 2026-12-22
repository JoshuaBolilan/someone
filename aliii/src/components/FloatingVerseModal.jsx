import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

const FLOATING_SPARKLES = [
  { className: 'fv-sparkle fv-sparkle--1', char: '✦' },
  { className: 'fv-sparkle fv-sparkle--2', char: '✧' },
  { className: 'fv-sparkle fv-sparkle--3', char: '•' },
  { className: 'fv-sparkle fv-sparkle--4', char: '✦' },
  { className: 'fv-sparkle fv-sparkle--5', char: '✧' },
  { className: 'fv-sparkle fv-sparkle--6', char: '•' },
  { className: 'fv-sparkle fv-sparkle--7', char: '✦' },
  { className: 'fv-sparkle fv-sparkle--8', char: '•' },
];

function FloatingVerseModal({ verse, verseKey, onClose, onShowAnother }) {
  useEffect(() => {
    if (!verse) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [verse, onClose]);

  if (!verse) return null;

  return createPortal(
    <div
      className="fv-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fv-modal-ref"
      onClick={onClose}
    >
      <div className="fv-stage" onClick={(e) => e.stopPropagation()}>
        <div className="fv-sparkles" aria-hidden="true">
          {FLOATING_SPARKLES.map((item, idx) => (
            <span key={idx} className={item.className}>
              {item.char}
            </span>
          ))}
        </div>

        <article className="fv-card">
          <button
            type="button"
            className="fv-close"
            onClick={onClose}
            aria-label="Close verse popup"
          >
            <span aria-hidden="true">×</span>
          </button>

          <div key={verseKey} className="fv-content">
            <span className="fv-badge">
              <span aria-hidden="true">✦</span> {verse.category}
            </span>

            <blockquote className="fv-quote">{verse.verse}</blockquote>

            <p id="fv-modal-ref" className="fv-ref">
              , {verse.reference}
            </p>

            <div className="fv-divider" aria-hidden="true">
              <span>♡</span>
            </div>

            <p className="fv-message">{verse.message}</p>
          </div>

          <div className="fv-actions">
            <button
              type="button"
              className="btn-gold-glow btn-gold-glow--sm"
              onClick={onShowAnother}
            >
              Show Another Verse <span aria-hidden="true">✦</span>
            </button>
          </div>
        </article>
      </div>
    </div>,
    document.body
  );
}

export default FloatingVerseModal;
