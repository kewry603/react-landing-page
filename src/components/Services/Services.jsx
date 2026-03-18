import './Services.css';

const services = [
  {
    id: 1,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20M4 20V10l8-7 8 7v10" />
        <rect x="9" y="14" width="6" height="6" />
      </svg>
    ),
    title: 'Interior Painting',
    description:
      'Flawless, clean interior paint jobs using premium low-VOC paints. Meticulous prep, sharp edges, and zero mess.',
  },
  {
    id: 2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="9" width="18" height="12" rx="1" />
        <path d="M3 9l9-7 9 7" />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
    title: 'Exterior Painting',
    description:
      'Weather-resistant exterior coatings that protect and beautify your home for years with a stunning, lasting finish.',
  },
  {
    id: 3,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: 'Full Remodeling',
    description:
      'Kitchen, bath, and full-home remodels managed from concept to completion — zero corners cut, zero compromises.',
  },
  {
    id: 4,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="16" width="20" height="5" rx="1" />
        <rect x="2" y="10" width="20" height="6" rx="1" />
        <rect x="2" y="5" width="20" height="5" rx="1" />
      </svg>
    ),
    title: 'Flooring',
    description:
      'Hardwood, luxury vinyl, tile, and laminate — precision-cut, perfectly leveled, and beautifully finished.',
  },
  {
    id: 5,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="1" />
        <line x1="8" y1="7" x2="16" y2="7" />
        <line x1="8" y1="11" x2="16" y2="11" />
        <line x1="8" y1="15" x2="13" y2="15" />
      </svg>
    ),
    title: 'Drywall',
    description:
      'Expert drywall installation, repair, and finishing. Smooth, seamless walls ready for paint every time.',
  },
  {
    id: 6,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="2" y1="8.5" x2="22" y2="8.5" />
        <line x1="2" y1="15.5" x2="22" y2="15.5" />
      </svg>
    ),
    title: 'General Construction',
    description:
      'Structural builds, additions, and custom projects — code-compliant craftsmanship that stands the test of time.',
  },
  {
    id: 7,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    title: 'Tile & Stonework',
    description:
      'Custom tile installation for bathrooms, kitchens, showers, and exteriors with precision grouting and sealing.',
  },
  {
    id: 8,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l3-3 4 4 4-4 4 3" />
        <rect x="2" y="5" width="20" height="8" rx="1" />
        <line x1="2" y1="20" x2="22" y2="20" />
      </svg>
    ),
    title: 'Custom Carpentry',
    description:
      'Built-in cabinetry, crown molding, wainscoting, and fine millwork that adds lasting character to any space.',
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services__header reveal">
          <span className="section-label">What We Do</span>
          <h2 className="section-title">
            Expert Services,<br />
            <span className="gold-text">Exceptional Results</span>
          </h2>
          <div className="divider-line" />
          <p className="section-subtitle">
            From a fresh coat of paint to complete structural builds, our team delivers premium-grade workmanship across every trade.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, i) => (
            <div className={`services__card reveal reveal-delay-${(i % 4) + 1}`} key={service.id}>
              <div className="services__card-icon">{service.icon}</div>
              <h3 className="services__card-title">{service.title}</h3>
              <p className="services__card-desc">{service.description}</p>
              <a href="#estimate" className="services__card-link">
                Learn More
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
