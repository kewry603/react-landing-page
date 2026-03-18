import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Michael D.',
    location: 'Homeowner — Austin, TX',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&q=80&auto=format&fit=crop&crop=face',
    rating: 5,
    title: 'Absolutely Transformed Our Home',
    review:
      'Apex Contracting completely remodeled our kitchen and master bath. The craftsmanship is unreal — every tile, every finish, every detail was done to perfection. They stayed on budget, finished on time, and the crew was respectful and clean. We\'ve gotten compliments from every single person who\'s visited since.',
    service: 'Full Kitchen & Bath Remodel',
  },
  {
    id: 2,
    name: 'Sarah L.',
    location: 'Property Owner — Dallas, TX',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332b5c0?w=100&h=100&q=80&auto=format&fit=crop&crop=face',
    rating: 5,
    title: 'Best Contractor We\'ve Ever Hired',
    review:
      'We\'ve worked with several contractors over the years and Apex is on a completely different level. They repainted our entire home exterior and interior — the result looks like a magazine shoot. Their attention to prep work, edge work, and cleanup is something you rarely see. Highly, highly recommend.',
    service: 'Interior & Exterior Painting',
  },
  {
    id: 3,
    name: 'James R.',
    location: 'Business Owner — Houston, TX',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&q=80&auto=format&fit=crop&crop=face',
    rating: 5,
    title: 'Professional, Fast & Flawless',
    review:
      'They installed new flooring throughout our 3,200 sq ft commercial space in under a week. The quality of the work was outstanding, the team was professional from day one, and they communicated every step clearly. Zero surprises, zero stress. This is what good contracting looks like.',
    service: 'Commercial Flooring Installation',
  },
];

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const QuoteIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" opacity="0.12">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
  </svg>
);

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials__header reveal">
          <span className="section-label">Client Reviews</span>
          <h2 className="section-title">
            Trusted by Hundreds of<br />
            <span className="gold-text">Happy Homeowners</span>
          </h2>
          <div className="divider-line" />
          <div className="testimonials__rating-summary">
            <div className="testimonials__stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <span className="testimonials__rating-text">
              <strong>4.9 out of 5</strong> — Based on 200+ verified reviews
            </span>
          </div>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <div className={`testimonials__card reveal reveal-delay-${i + 1}`} key={t.id}>
              <div className="testimonials__quote-icon">
                <QuoteIcon />
              </div>

              <div className="testimonials__stars">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>

              <h3 className="testimonials__title">"{t.title}"</h3>
              <p className="testimonials__review">{t.review}</p>

              <div className="testimonials__service-tag">{t.service}</div>

              <div className="testimonials__author">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="testimonials__avatar"
                  loading="lazy"
                />
                <div className="testimonials__author-info">
                  <strong className="testimonials__author-name">{t.name}</strong>
                  <span className="testimonials__author-location">{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
