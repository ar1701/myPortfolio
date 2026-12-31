import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Award, Pause, Play } from 'lucide-react';
import { glimpsesData } from '../../data';

const AUTO_SCROLL_MS = 3700; // 0.9s smooth transition + ~2.8s viewing pause

const GlimpsesSection = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const isAutoPaused = paused || hovered || lightboxOpen;

  // Auto-advance every 3 seconds, infinite loop
  useEffect(() => {
    if (isAutoPaused) return;
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % glimpsesData.length);
    }, AUTO_SCROLL_MS);
    return () => clearInterval(timer);
  }, [isAutoPaused, currentIdx]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setCurrentIdx((prev) => (prev + 1) % glimpsesData.length);
      if (e.key === 'ArrowLeft') setCurrentIdx((prev) => (prev - 1 + glimpsesData.length) % glimpsesData.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const goPrev = () => setCurrentIdx((prev) => (prev - 1 + glimpsesData.length) % glimpsesData.length);
  const goNext = () => setCurrentIdx((prev) => (prev + 1) % glimpsesData.length);

  const current = glimpsesData[currentIdx];

  return (
    <section id="glimpses" className="section-wrapper reveal">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '20px',
          flexWrap: 'wrap',
          marginBottom: '32px'
        }}
      >
        <div className="section-header" style={{ marginBottom: 0 }}>
          <span className="section-eyebrow">Glimpses</span>
          <h2 className="section-title">
            Moments from <span className="text-gradient">the journey</span>.
          </h2>
          <p className="section-subtitle">
            Hackathon victories, global robotics in Poland, and recognition awards — auto-advancing every 3 seconds.
          </p>
        </div>

        <div className="glimpse-controls">
          <span className="glimpse-counter">
            {String(currentIdx + 1).padStart(2, '0')} / {String(glimpsesData.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
            title={paused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={goPrev}
            aria-label="Previous glimpse"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={goNext}
            aria-label="Next glimpse"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        className={`surface-card glimpse-single-card glimpse-single-card--${current.orientation || 'square'}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="glimpse-single-stage" onClick={() => setLightboxOpen(true)}>
          {/* Ambient color-matched blurred backdrop */}
          <img
            key={`bg-${current.src}`}
            src={current.src}
            alt=""
            aria-hidden="true"
            className="glimpse-single-backdrop"
          />

          {/* Crisp, completely uncropped foreground photo */}
          <img
            key={`fg-${current.src}`}
            src={current.src}
            alt={`${current.title} — ${current.subtitle}`}
            className="glimpse-single-foreground"
          />

          <span className="glimpse-pill">
            <Award size={12} />
            {current.tag}
          </span>

          <button
            type="button"
            className="glimpse-expand-btn"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(true);
            }}
            aria-label={`Expand ${current.title}`}
            style={{ opacity: 1, transform: 'scale(1)' }}
          >
            <Maximize2 size={14} />
          </button>

          <button
            type="button"
            className="lightbox-arrow lightbox-arrow--prev"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            className="lightbox-arrow lightbox-arrow--next"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={20} />
          </button>

          {/* Animated 3s progress bar */}
          <div className="glimpse-progress-track" aria-hidden="true">
            <div
              key={`${currentIdx}-${isAutoPaused ? 'paused' : 'run'}`}
              className={`glimpse-progress-fill ${isAutoPaused ? 'paused' : ''}`}
            />
          </div>
        </div>

        <div className="glimpse-single-footer">
          <div>
            <h3 className="glimpse-single-title">{current.title}</h3>
            <p className="glimpse-single-subtitle">{current.subtitle}</p>
          </div>

          <div className="lightbox-thumbs">
            {glimpsesData.map((thumb, i) => (
              <button
                key={thumb.src}
                type="button"
                onClick={() => setCurrentIdx(i)}
                className={`lightbox-thumb ${i === currentIdx ? 'active' : ''}`}
                aria-label={`Show ${thumb.title}`}
              >
                <img src={thumb.src} alt="" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-stage">
              <img src={current.src} alt="" aria-hidden="true" className="lightbox-backdrop" />
              <img src={current.src} alt={current.title} className="lightbox-image" />
              <button
                type="button"
                className="lightbox-arrow lightbox-arrow--prev"
                onClick={goPrev}
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="lightbox-arrow lightbox-arrow--next"
                onClick={goNext}
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>
            </div>

            <div className="lightbox-meta">
              <div>
                <div className="glimpse-tag" style={{ color: 'var(--accent-primary)', marginBottom: '2px' }}>
                  {current.tag} · {currentIdx + 1} / {glimpsesData.length}
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 700 }}>
                  {current.title}
                </div>
                <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {current.subtitle}
                </div>
              </div>

              <div className="lightbox-thumbs">
                {glimpsesData.map((thumb, i) => (
                  <button
                    key={thumb.src}
                    type="button"
                    onClick={() => setCurrentIdx(i)}
                    className={`lightbox-thumb ${i === currentIdx ? 'active' : ''}`}
                    aria-label={`View ${thumb.title}`}
                  >
                    <img src={thumb.src} alt="" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GlimpsesSection;
