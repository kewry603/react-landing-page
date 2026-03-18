import { useState, useEffect, useRef, useCallback } from 'react';
import './Gallery.css';

/*
 * Category strings must match the filter values exactly.
 * Filters: 'All' | 'Remodel' | 'Painting' | 'Construction'
 */
const galleryItems = [
  /* ── Remodel ─────────────────────────── */
  {
    id: 1,
    src:     'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=90&auto=format&fit=crop',
    alt:     'Luxury kitchen renovation with waterfall quartz island',
    label:   'Luxury Kitchen Remodel',
    category: 'Remodel',
    description: 'Full gut renovation — custom cabinetry, waterfall quartz island & premium appliances.',
    size: 'large',
  },
  {
    id: 4,
    src:     'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=700&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1600&q=90&auto=format&fit=crop',
    alt:     'Modern spa bathroom remodel with heated floors',
    label:   'Spa Bathroom Remodel',
    category: 'Remodel',
    description: 'Master bath transformation with walk-in shower, heated floors & custom tile work.',
    size: 'small',
  },
  {
    id: 5,
    src:     'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1600&q=90&auto=format&fit=crop',
    alt:     'Modern open-concept living room renovation',
    label:   'Open-Concept Living Room',
    category: 'Remodel',
    description: 'Load-bearing wall removal with open-concept conversion and custom built-in millwork.',
    size: 'small',
  },
  {
    id: 9,
    src:     'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=90&auto=format&fit=crop',
    alt:     'Modern white kitchen remodel with island and gold fixtures',
    label:   'Modern Kitchen Design',
    category: 'Remodel',
    description: 'Bright, airy kitchen remodel with shaker cabinets, gold fixtures & porcelain tile.',
    size: 'large',
  },

  /* ── Painting ─────────────────────────── */
  {
    id: 2,
    src:     'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=90&auto=format&fit=crop',
    alt:     'Professional painter doing interior work',
    label:   'Full Interior Repaint',
    category: 'Painting',
    description: 'Whole-home repaint using premium low-VOC paints — flawless edge work, zero mess.',
    size: 'small',
  },
  {
    id: 6,
    src:     'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=900&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=1600&q=90&auto=format&fit=crop',
    alt:     'Exterior house painting — fresh coat of paint',
    label:   'Exterior Repaint',
    category: 'Painting',
    description: 'Full exterior repaint with weather-resistant premium coating and trim restoration.',
    size: 'large',
  },
  {
    id: 10,
    src:     'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=700&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1600&q=90&auto=format&fit=crop',
    alt:     'Freshly painted modern bedroom with designer color palette',
    label:   'Bedroom Color Transformation',
    category: 'Painting',
    description: 'Custom color consultation + full repaint — turned a dull bedroom into a showpiece.',
    size: 'small',
  },
  {
    id: 11,
    src:     'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=900&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=1600&q=90&auto=format&fit=crop',
    alt:     'Clean bright living room after interior painting',
    label:   'Living Room Color Refresh',
    category: 'Painting',
    description: 'Full interior color consultation and repaint — lighter tones that open and brighten the space.',
    size: 'small',
  },

  /* ── Construction ─────────────────────────── */
  {
    id: 3,
    src:     'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=700&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=90&auto=format&fit=crop',
    alt:     'Luxury home exterior — new construction',
    label:   'Luxury Home Build',
    category: 'Construction',
    description: 'Ground-up residential build, 4,200 sq ft, completed on time and under budget.',
    size: 'small',
  },
  {
    id: 8,
    src:     'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=90&auto=format&fit=crop',
    alt:     'New home construction framing and structural work',
    label:   'New Home Construction',
    category: 'Construction',
    description: 'Complete structural framing on a 5-bedroom custom home — delivered on schedule.',
    size: 'large',
  },
  {
    id: 12,
    src:     'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=700&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=1600&q=90&auto=format&fit=crop',
    alt:     'Construction crew working on a residential job site',
    label:   'Residential Job Site',
    category: 'Construction',
    description: 'Full-service general contracting — our crew handles every phase from foundation to finish.',
    size: 'small',
  },
  {
    id: 13,
    src:     'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=85&auto=format&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=90&auto=format&fit=crop',
    alt:     'Modern architecture new build home exterior',
    label:   'Modern Architecture Build',
    category: 'Construction',
    description: 'Contemporary design-build with floor-to-ceiling windows, clean lines & steel accents.',
    size: 'small',
  },
];

const FILTERS = ['All', 'Remodel', 'Painting', 'Construction'];

/* Count items per non-All filter for the badges */
const categoryCounts = FILTERS.reduce((acc, f) => {
  acc[f] = f === 'All'
    ? galleryItems.length
    : galleryItems.filter((item) => item.category === f).length;
  return acc;
}, {});

/* ─── Lightbox ─────────────────────────────────── */
function Lightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  const item  = items[activeIndex];
  const total = items.length;

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape')     onClose();
      if (e.key === 'ArrowLeft')  onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label="Image preview">
      <button className="lightbox__close" onClick={onClose} aria-label="Close preview">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); onPrev(); }} aria-label="Previous image">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox__img-wrap">
          <img src={item.fullSrc} alt={item.alt} className="lightbox__img" />
        </div>
        <div className="lightbox__caption">
          <div className="lightbox__caption-left">
            <span className="lightbox__category">{item.category}</span>
            <h3 className="lightbox__title">{item.label}</h3>
            <p className="lightbox__desc">{item.description}</p>
          </div>
          <div className="lightbox__counter">
            <span className="lightbox__counter-current">{String(activeIndex + 1).padStart(2, '0')}</span>
            <span className="lightbox__counter-sep"> / </span>
            <span className="lightbox__counter-total">{String(total).padStart(2, '0')}</span>
          </div>
        </div>
      </div>

      <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); onNext(); }} aria-label="Next image">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      <div className="lightbox__dots">
        {items.map((_, i) => (
          <button
            key={i}
            className={`lightbox__dot${i === activeIndex ? ' lightbox__dot--active' : ''}`}
            onClick={(e) => { e.stopPropagation(); }}
            aria-label={`Image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── Gallery ─────────────────────────────────── */
export default function Gallery() {
  const [activeFilter, setActiveFilter]   = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const gridRef = useRef(null);

  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  /*
   * Fix: when the filter changes, items unmount and remount — they lose
   * the `revealed` class that the global IntersectionObserver added.
   * Re-apply it with a short stagger so the cards animate in on every filter change.
   */
  useEffect(() => {
    if (!gridRef.current) return;
    const items = gridRef.current.querySelectorAll('.gallery__item');
    items.forEach((el) => el.classList.remove('gallery__item--visible'));
    const timers = Array.from(items).map((el, i) =>
      setTimeout(() => el.classList.add('gallery__item--visible'), i * 55)
    );
    return () => timers.forEach(clearTimeout);
  }, [activeFilter]);

  const handleFilter = (f) => {
    setLightboxIndex(null);
    setActiveFilter(f);
  };

  const handleOpen = (index) => setLightboxIndex(index);
  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((i) => (i - 1 + filteredItems.length) % filteredItems.length);
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((i) => (i + 1) % filteredItems.length);
  }, [filteredItems.length]);

  return (
    <section className="gallery" id="gallery">
      <div className="container">

        {/* Header + filters */}
        <div className="gallery__header reveal">
          <div className="gallery__header-left">
            <span className="section-label">Our Portfolio</span>
            <h2 className="section-title">
              Projects That Speak<br />
              <span className="gold-text">For Themselves</span>
            </h2>
            <div className="divider-line" />
            <p className="section-subtitle">
              Every photo is a real project. Every finish is ours. Browse by category and see the level of quality we bring to every single job.
            </p>
          </div>

          <div className="gallery__filters" role="group" aria-label="Filter projects by category">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`gallery__filter-btn${activeFilter === f ? ' gallery__filter-btn--active' : ''}`}
                onClick={() => handleFilter(f)}
                aria-pressed={activeFilter === f}
              >
                {f}
                <span className="gallery__filter-count">{categoryCounts[f]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="gallery__grid" ref={gridRef}>
          {filteredItems.map((item, i) => (
            <div
              key={item.id}
              className={`gallery__item gallery__item--${item.size}`}
              onClick={() => handleOpen(i)}
              tabIndex={0}
              role="button"
              aria-label={`View ${item.label}`}
              onKeyDown={(e) => e.key === 'Enter' && handleOpen(i)}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="gallery__img"
                loading="lazy"
              />
              <div className="gallery__overlay">
                <div className="gallery__overlay-top">
                  <span className="gallery__category-badge">{item.category}</span>
                </div>
                <div className="gallery__overlay-bottom">
                  <h3 className="gallery__item-label">{item.label}</h3>
                  <p className="gallery__item-desc">{item.description}</p>
                  <span className="gallery__view-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    View Project
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="gallery__empty">
            <p>No projects in this category yet — check back soon.</p>
          </div>
        )}

        <div className="gallery__footer">
          <a href="#estimate" className="btn-primary">
            Start Your Project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a href="#estimate" className="btn-secondary">Request a Custom Quote</a>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={filteredItems}
          activeIndex={lightboxIndex}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}
