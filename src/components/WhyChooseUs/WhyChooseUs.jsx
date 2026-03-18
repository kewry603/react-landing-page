import './WhyChooseUs.css';
import AnimatedCounter from '../AnimatedCounter/AnimatedCounter';

const benefits = [
  {
    title: 'Elite Craftsmanship',
    description:
      'Every project is executed by skilled tradespeople with 10+ years of hands-on experience. We hold ourselves to a standard others can\'t match.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
  {
    title: 'Premium Materials Only',
    description:
      'We source from trusted suppliers and use only high-grade, long-lasting materials — because your investment deserves nothing less.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: 'Spotless, Respectful Service',
    description:
      'We treat your home like our own. Our team arrives on time, keeps the worksite clean, and leaves with zero trace of debris.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: 'On-Time, Every Time',
    description:
      'We set clear timelines and stick to them. No excuses, no delays. Our track record speaks with hundreds of completed projects.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: 'Fully Licensed & Insured',
    description:
      'Complete peace of mind. We carry full contractor licensing, liability insurance, and workers\' comp — protecting you and our team.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
];

const stats = [
  { value: '500', suffix: '+', label: 'Projects Completed' },
  { value: '20',  suffix: '+', label: 'Years in Business' },
  { value: '98',  suffix: '%', label: 'Client Satisfaction' },
  { value: '5',   suffix: '★', label: 'Average Rating' },
];

export default function WhyChooseUs() {
  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <div className="why-us__inner">
          <div className="why-us__visual reveal">
            <div className="why-us__img-wrap">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=85&auto=format&fit=crop"
                alt="Professional contractors at work"
                className="why-us__img"
                loading="lazy"
              />
              <div className="why-us__img-overlay" />
            </div>
            <div className="why-us__stats">
              {stats.map((stat) => (
                <div className="why-us__stat" key={stat.label}>
                  <span className="why-us__stat-value">
                    <AnimatedCounter value={stat.value} />{stat.suffix}
                  </span>
                  <span className="why-us__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="why-us__content reveal reveal-delay-2">
            <span className="section-label">Why Apex</span>
            <h2 className="section-title">
              The Standard Others<br />
              <span className="gold-text">Strive to Reach</span>
            </h2>
            <div className="divider-line" />
            <p className="section-subtitle">
              When you hire Apex Contracting, you're not just getting a contractor — you're getting a dedicated partner who treats your project with the same pride as their own home.
            </p>

            <ul className="why-us__list">
              {benefits.map((item, i) => (
                <li className={`why-us__item reveal reveal-delay-${i + 1}`} key={item.title}>
                  <span className="why-us__icon">
                    {item.icon}
                  </span>
                  <div>
                    <strong className="why-us__item-title">{item.title}</strong>
                    <p className="why-us__item-desc">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <a href="#estimate" className="btn-primary why-us__cta">
              Start Your Project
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
