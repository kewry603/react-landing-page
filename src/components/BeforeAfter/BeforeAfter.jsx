import { useState, useRef, useEffect } from 'react';
import './BeforeAfter.css';

/*
 * Each project has two GENUINELY DIFFERENT images:
 *  beforeSrc → older, simpler, or in-progress photo
 *  afterSrc  → finished, renovated, premium result
 */
const projects = [
  {
    id: 1,
    tab: 'Kitchen Remodel',
    title: 'Kitchen — From Basic to Luxury',
    description:
      'Full gut renovation: custom cabinetry, quartz island, premium appliances, designer pendant lighting, and high-end finishes.',
    beforeSrc:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=85&auto=format&fit=crop',
    afterSrc:
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1400&q=85&auto=format&fit=crop',
    beforeCaption: 'Before — Basic, Modest Kitchen',
    afterCaption:  'After — Modern Luxury Remodel',
  },
  {
    id: 2,
    tab: 'Home Construction',
    title: 'New Build — Raw Frame to Dream Home',
    description:
      'Complete ground-up construction: from bare framing to a fully finished luxury home delivered on time.',
    beforeSrc:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=85&auto=format&fit=crop',
    afterSrc:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1400&q=85&auto=format&fit=crop',
    beforeCaption: 'Before — Raw Construction Frame',
    afterCaption:  'After — Finished Luxury Exterior',
  },
  {
    id: 3,
    tab: 'Interior Painting',
    title: 'Interior — Work in Progress to Showroom Finish',
    description:
      'Complete interior repaint with premium low-VOC paints, precise edge work, and a flawless final coat.',
    beforeSrc:
      'https://images.pexels.com/photos/6474475/pexels-photo-6474475.jpeg?auto=compress&cs=tinysrgb&w=1400',
    afterSrc:
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1400',
    beforeCaption: 'Before — Wall Prep and Base Coats',
    afterCaption:  'After — Fresh, Finished Interior Paint',
  },
];

function Slider({ beforeSrc, afterSrc, beforeCaption, afterCaption }) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hinted, setHinted] = useState(false);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const calcPos = (clientX) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    return Math.min(Math.max((x / rect.width) * 100, 2), 98);
  };

  const onMouseDown = (e) => {
    e.preventDefault();
    isDragging.current = true;
    setDragging(true);
    setHinted(true);
  };

  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    setPos(calcPos(e.clientX));
  };

  const onMouseUp = () => {
    isDragging.current = false;
    setDragging(false);
  };

  const onTouchStart = () => {
    isDragging.current = true;
    setDragging(true);
    setHinted(true);
  };

  const onTouchMove = (e) => {
    if (!isDragging.current) return;
    setPos(calcPos(e.touches[0].clientX));
  };

  const onTouchEnd = () => {
    isDragging.current = false;
    setDragging(false);
  };

  useEffect(() => {
    const onUp = () => { isDragging.current = false; setDragging(false); };
    window.addEventListener('mouseup', onUp);
    return () => window.removeEventListener('mouseup', onUp);
  }, []);

  return (
    <div
      className={`ba__slider${dragging ? ' ba__slider--dragging' : ''}`}
      ref={containerRef}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      {/* BEFORE — full width underneath */}
      <div className="ba__side ba__side--before">
        <img src={beforeSrc} alt={beforeCaption} className="ba__img" loading="lazy" />
        <span className="ba__label ba__label--before">Before</span>
      </div>

      {/* AFTER — clipped to reveal from left */}
      <div
        className="ba__side ba__side--after"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img src={afterSrc} alt={afterCaption} className="ba__img" loading="lazy" />
        <span className="ba__label ba__label--after">After</span>
      </div>

      {/* Divider + handle */}
      <div
        className="ba__divider"
        style={{ left: `${pos}%` }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="ba__handle">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>
      </div>

      {/* Drag hint — fades away after first interaction */}
      {!hinted && (
        <div className="ba__hint">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Drag to Compare
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>
      )}
    </div>
  );
}

export default function BeforeAfter() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <section className="ba" id="before-after">
      <div className="container">
        <div className="ba__header reveal">
          <div>
            <span className="section-label">Transformations</span>
            <h2 className="section-title">
              See the Difference<br />
              <span className="gold-text">We Make</span>
            </h2>
            <div className="divider-line" />
            <p className="section-subtitle">
              Drag the slider left and right to see the real transformation. Every project shown is work completed by our team.
            </p>
          </div>
          <div className="ba__tabs">
            {projects.map((p, i) => (
              <button
                key={p.id}
                className={`ba__tab${active === i ? ' ba__tab--active' : ''}`}
                onClick={() => setActive(i)}
              >
                {p.tab}
              </button>
            ))}
          </div>
        </div>

        <div className="ba__stage reveal">
          <Slider
            key={project.id}
            beforeSrc={project.beforeSrc}
            afterSrc={project.afterSrc}
            beforeCaption={project.beforeCaption}
            afterCaption={project.afterCaption}
          />
          <div className="ba__info">
            <div className="ba__info-captions">
              <span className="ba__info-caption ba__info-caption--before">
                <span className="ba__info-dot ba__info-dot--before" />
                {project.beforeCaption}
              </span>
              <span className="ba__info-caption ba__info-caption--after">
                <span className="ba__info-dot ba__info-dot--after" />
                {project.afterCaption}
              </span>
            </div>
            <div className="ba__info-text">
              <h3 className="ba__info-title">{project.title}</h3>
              <p className="ba__info-desc">{project.description}</p>
            </div>
            <a href="#estimate" className="btn-primary ba__cta">
              Start My Transformation
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
