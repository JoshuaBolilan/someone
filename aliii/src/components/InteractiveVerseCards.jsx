import React, { useState } from 'react';
import { INTERACTIVE_CARDS } from '../data/content';

function InteractiveVerseCards() {
  const [flippedIds, setFlippedIds] = useState({});
  const [highlightedId, setHighlightedId] = useState(null);

  const toggleFlip = (id) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleDrawPromise = () => {
    const randomIndex = Math.floor(Math.random() * INTERACTIVE_CARDS.length);
    const chosen = INTERACTIVE_CARDS[randomIndex];
    setHighlightedId(chosen.id);
    setFlippedIds((prev) => ({
      ...prev,
      [chosen.id]: true,
    }));
  };

  const handleResetAll = () => {
    setFlippedIds({});
    setHighlightedId(null);
  };

  return (
    <section id="promise-cards" className="section section--cards">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <span aria-hidden="true">✨</span> Interactive Bible Verse Cards
          </span>
          <h2 className="section-title">Open a Promise for Today</h2>
          <p className="section-subtitle">
            Tap any card to gently flip it open and reveal a Scripture reminder, your chosen theme stays with you.
          </p>

          <div className="cards-toolbar">
            <button type="button" className="btn btn-primary btn-sm" onClick={handleDrawPromise}>
              Pick a Random Promise <span aria-hidden="true">✦</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleResetAll}>
              Close All Cards
            </button>
          </div>
        </div>

        <div className="flip-grid">
          {INTERACTIVE_CARDS.map((card) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            const isHighlighted = highlightedId === card.id;

            return (
              <button
                key={card.id}
                type="button"
                className={`flip-card ${isFlipped ? 'is-flipped' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
                onClick={() => toggleFlip(card.id)}
                aria-pressed={isFlipped}
                aria-label={`${card.prompt}. ${isFlipped ? `Showing ${card.reference}. Tap to close.` : 'Tap to reveal Bible verse.'}`}
              >
                <span className="flip-card__inner">
                  <span className="flip-card__face flip-card__face--front">
                    <span className="flip-card__icon" aria-hidden="true">{card.icon}</span>
                    <span className="flip-card__prompt">{card.prompt}</span>
                    <span className="flip-card__hint">Tap to open ♡</span>
                  </span>

                  <span className="flip-card__face flip-card__face--back">
                    <span className="flip-card__ref">{card.reference}</span>
                    <span className="flip-card__verse">{card.verse}</span>
                    <span className="flip-card__note">{card.note}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default InteractiveVerseCards;
