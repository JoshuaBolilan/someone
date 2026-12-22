import React, { useCallback, useState } from 'react';
import DynamicBackground from './DynamicBackground';
import FloatingVerseModal from './FloatingVerseModal';
import { BIBLE_VERSES, FLOATING_VERSE_COLLECTION, KEY_VERSE } from '../data/content';
import { useTheme } from '../context/ThemeContext';

const CATEGORIES = ['All', 'Hope', 'Peace', 'Strength', 'Love'];

function pickDifferentRandomIndex(currentIndex, length) {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (currentIndex !== null && next === currentIndex) {
    next = (next + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

function VerseGallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [copiedRef, setCopiedRef] = useState('');
  const [floatingIndex, setFloatingIndex] = useState(null);
  const [floatingKey, setFloatingKey] = useState(0);
  const { isDark } = useTheme();

  const activeFloatingVerse =
    floatingIndex !== null ? FLOATING_VERSE_COLLECTION[floatingIndex] : null;

  const handleOpenFloatingVerse = useCallback(() => {
    setFloatingIndex((prev) =>
      pickDifferentRandomIndex(prev, FLOATING_VERSE_COLLECTION.length)
    );
    setFloatingKey((prev) => prev + 1);
  }, []);

  const handleCloseFloatingVerse = useCallback(() => {
    setFloatingIndex(null);
  }, []);

  const filteredVerses =
    activeCategory === 'All'
      ? BIBLE_VERSES.filter((v) => v.reference !== KEY_VERSE.reference)
      : BIBLE_VERSES.filter((v) => v.category === activeCategory);

  const handleCopy = async (verse) => {
    const content = `${verse.text}, ${verse.reference}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(content);
      }
      setCopiedRef(verse.reference);
      setTimeout(() => {
        setCopiedRef((curr) => (curr === verse.reference ? '' : curr));
      }, 2200);
    } catch (e) {
      setCopiedRef(verse.reference);
      setTimeout(() => setCopiedRef(''), 2200);
    }
  };

  return (
    <section id="verses" className="section section--with-bg">
      <DynamicBackground
        variant="sanctuary"
        overlayClass="dynamic-bg__overlay--sanctuary"
        position="center center"
      />

      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <span aria-hidden="true">{isDark ? '🕯️' : '🌼'}</span> Scripture Gallery
          </span>
          <h2 className="section-title">Words of Hope & Comfort</h2>
          <p className="section-subtitle">
            Steady promises to hold onto, kept crystal clear in both sunrise light and quiet starlight.
          </p>
          <div className="verse-cta-wrap">
            <button
              type="button"
              className="btn-gold-glow"
              onClick={handleOpenFloatingVerse}
            >
              A Verse for You <span aria-hidden="true">♡</span>
            </button>
          </div>
        </div>

        {/* Highlighted Centerpiece Card for Jeremiah 29:11 */}
        <article className="featured-verse card">
          <div className="featured-verse__badge">Anchor Promise • {KEY_VERSE.reference}</div>
          <blockquote className="featured-verse__quote">{KEY_VERSE.text}</blockquote>
          <p className="featured-verse__reflection">{KEY_VERSE.reflection}</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => handleCopy(KEY_VERSE)}
          >
            {copiedRef === KEY_VERSE.reference ? 'Copied to clipboard ♡' : 'Copy Verse'}
          </button>
        </article>

        {/* Filter Chips */}
        <div className="filter-bar" role="tablist" aria-label="Filter Bible verses by theme">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`chip-btn ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Verse Cards Grid */}
        <div className="verse-grid">
          {filteredVerses.map((verse) => (
            <article key={verse.reference} className="verse-card card">
              <div className="verse-card__top">
                <span className="verse-card__tag">{verse.category}</span>
                <button
                  type="button"
                  className="verse-card__copy"
                  onClick={() => handleCopy(verse)}
                  aria-label={`Copy ${verse.reference}`}
                >
                  {copiedRef === verse.reference ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
              <blockquote className="verse-card__text">{verse.text}</blockquote>
              <p className="verse-card__reflection">{verse.reflection}</p>
              <footer className="verse-card__ref">, {verse.reference}</footer>
            </article>
          ))}
        </div>
      </div>

      <FloatingVerseModal
        verse={activeFloatingVerse}
        verseKey={floatingKey}
        onClose={handleCloseFloatingVerse}
        onShowAnother={handleOpenFloatingVerse}
      />
    </section>
  );
}

export default VerseGallerySection;
