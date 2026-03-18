import './Hero.css';

const trustBadges = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    label: 'Fully Licensed',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
    label: 'Fully Insured',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    label: 'Free Estimates',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    label: '20+ Years Experience',
  },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85&auto=format&fit=crop"
          alt="Luxury modern home"
          className="hero__bg-img"
          loading="eager"
        />
        <div className="hero__overlay" />
      </div>

      <div className="hero__content container">
        <div className="hero__text">
          <span className="hero__eyebrow">Premium Construction &amp; Remodeling</span>
          <h1 className="hero__headline">
            We Build More Than<br />
            <em className="hero__headline-em">Structures.</em>
            <br />We Build <span className="gold-text">Legacies.</span>
          </h1>
          <p className="hero__sub">
            Transforming homes and commercial spaces with unmatched craftsmanship, premium materials, and a relentless commitment to excellence — on time, every time.
          </p>
          <div className="hero__actions">
            <a href="#estimate" className="btn-primary hero__btn-primary">
              Get Free Estimate
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a href="#gallery" className="btn-secondary">View Our Work</a>
          </div>
        </div>

        <div className="hero__badges">
          {trustBadges.map((badge) => (
            <div className="hero__badge" key={badge.label}>
              <span className="hero__badge-icon">{badge.icon}</span>
              <span className="hero__badge-label">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>

      <a href="#services" className="hero__scroll-cue" aria-label="Scroll down">
        <span className="hero__scroll-line" />
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </a>
    </section>
  );
}
