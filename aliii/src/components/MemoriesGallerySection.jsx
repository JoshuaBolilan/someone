import React, { useEffect, useState } from 'react';
import { MEMORY_PHOTOS } from '../data/content';

function MemoriesGallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % MEMORY_PHOTOS.length);
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? MEMORY_PHOTOS[selectedIndex] : null;

  return (
    <section id="memories" className="section section--memories">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <span aria-hidden="true">♡</span> Treasured Moments
          </span>
          <h2 className="section-title">A Gallery of Bright Days</h2>
          <p className="section-subtitle">
            Little snapshots of warmth, joy, and grace. Click any photo to view it closer.
          </p>
        </div>

        <div className="memories-grid">
          {MEMORY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className="memory-card"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View photo: ${photo.title}`}
            >
              <div className="memory-card__frame">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="memory-card__img"
                  loading="lazy"
                />
                <div className="memory-card__scrim" aria-hidden="true" />
              </div>
              <div className="memory-card__caption">
                <span className="memory-card__title">{photo.title}</span>
                <span className="memory-card__text">{photo.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox__card modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo preview"
            >
              ✕
            </button>

            <div className="lightbox__media">
              <img src={activePhoto.src} alt={activePhoto.title} className="lightbox__img" />
            </div>

            <div className="lightbox__details">
              <h3 className="lightbox__title">{activePhoto.title}</h3>
              <p className="lightbox__caption">{activePhoto.caption}</p>
              <div className="lightbox__controls">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length)
                  }
                >
                  ← Previous
                </button>
                <span className="lightbox__counter">
                  {selectedIndex + 1} / {MEMORY_PHOTOS.length}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % MEMORY_PHOTOS.length)}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default MemoriesGallerySection;
