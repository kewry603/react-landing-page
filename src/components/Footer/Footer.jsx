import './Footer.css';

const navLinks = [
  { label: 'About', href: '#why-us' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#estimate' },
];

const services = [
  'Interior Painting',
  'Exterior Painting',
  'Kitchen Remodeling',
  'Flooring',
  'Drywall',
  'General Construction',
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__grid">
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <svg className="footer__logo-icon" width="36" height="36" viewBox="0 0 34 34" fill="none" aria-hidden="true">
                <polygon points="17,3 31,15 31,31 3,31 3,15" fill="rgba(201,168,76,0.08)" stroke="#c9a84c" strokeWidth="1.5" strokeLinejoin="round"/>
                <polygon points="17,3 31,15 3,15" fill="#c9a84c" opacity="0.85"/>
                <rect x="11" y="20" width="5" height="11" fill="#c9a84c" opacity="0.6" rx="1"/>
                <rect x="18" y="20" width="5" height="11" fill="#c9a84c" opacity="0.6" rx="1"/>
                <rect x="13" y="24" width="8" height="7" fill="#c9a84c" opacity="0.9" rx="1"/>
              </svg>
              <div className="footer__logo-text">
                <span className="footer__logo-apex">APEX</span>
                <span className="footer__logo-sub">CONTRACTING</span>
              </div>
            </a>
            <p className="footer__tagline">
              Building legacies one project at a time. Premium construction and remodeling services for discerning homeowners since 2004.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="footer__social-link" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="footer__social-link" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
                </svg>
              </a>
              <a href="#" className="footer__social-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Navigation</h4>
            <ul className="footer__links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Our Services</h4>
            <ul className="footer__links">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="footer__link">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Contact Us</h4>
            <ul className="footer__contact-list">
              <li className="footer__contact-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.06 6.06l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+15551234567" className="footer__contact-link">(555) 123-4567</a>
              </li>
              <li className="footer__contact-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href="mailto:info@apexcontracting.com" className="footer__contact-link">info@apexcontracting.com</a>
              </li>
              <li className="footer__contact-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Nashua, New Hampshire &amp; Surrounding Areas</span>
              </li>
            </ul>

            <div className="footer__hours">
              <h5 className="footer__hours-title">Business Hours</h5>
              <ul className="footer__hours-list">
                <li><span>Mon – Fri</span><span>7:00 AM – 6:00 PM</span></li>
                <li><span>Saturday</span><span>8:00 AM – 4:00 PM</span></li>
                <li><span>Sunday</span><span>By Appointment</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── Google Maps ── */}
      <div className="footer__map-wrap">
        <div className="footer__map-header container">
          <span className="footer__map-label">Service Area</span>
          <h3 className="footer__map-title">Nashua, New Hampshire &amp; Surrounding Areas</h3>
        </div>
        <div className="footer__map">
          <iframe
            title="Apex Contracting — Nashua, NH service area map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47033.36789989449!2d-71.50268!3d42.76537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e3b186da6e7a5d%3A0x45a08fe836f6e2f!2sNashua%2C%20NH!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
            width="100%"
            height="340"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="footer__map-overlay" aria-hidden="true" />
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            &copy; {currentYear} Apex Contracting. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href="#" className="footer__legal-link">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="footer__legal-link">Terms of Service</a>
            <span>·</span>
            <a href="#" className="footer__legal-link">License #TX-48291</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
