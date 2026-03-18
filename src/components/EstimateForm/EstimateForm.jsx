import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './EstimateForm.css';

/*
 * ── EmailJS Setup ──────────────────────────────────────────────────────────
 * 1. Create a FREE account at https://www.emailjs.com
 * 2. Add an Email Service (Gmail, Outlook, etc.)
 * 3. Create an Email Template with these variables:
 *    {{from_name}}, {{phone}}, {{email}}, {{service}}, {{message}}
 * 4. Create a .env file in the landing-page root with:
 *    VITE_EMAILJS_SERVICE_ID=your_service_id
 *    VITE_EMAILJS_TEMPLATE_ID=your_template_id
 *    VITE_EMAILJS_PUBLIC_KEY=your_public_key
 * ──────────────────────────────────────────────────────────────────────────
 */

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || '';

const SERVICES = [
  'Interior Painting',
  'Exterior Painting',
  'Kitchen Remodeling',
  'Bathroom Remodeling',
  'Flooring Installation',
  'Drywall',
  'Tile & Stonework',
  'Custom Carpentry',
  'General Construction',
  'Other / Multiple Services',
];

const INITIAL = { name: '', phone: '', email: '', service: '', message: '' };

export default function EstimateForm() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const formRef = useRef(null);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // If EmailJS is not configured, simulate success for the demo
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      await new Promise((r) => setTimeout(r, 1200));
      setStatus('success');
      return;
    }

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  const handleReset = () => {
    setForm(INITIAL);
    setStatus('idle');
  };

  return (
    <section className="estimate" id="estimate">
      <div className="estimate__bg">
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80&auto=format&fit=crop"
          alt="Construction project background"
          className="estimate__bg-img"
          loading="lazy"
        />
        <div className="estimate__bg-overlay" />
      </div>

      <div className="container estimate__inner">
        {/* Left — Content */}
        <div className="estimate__content reveal">
          <span className="section-label">Free Consultation</span>
          <h2 className="estimate__title">
            Request Your Free<br />
            <span className="gold-text">Estimate Today</span>
          </h2>
          <div className="divider-line" />
          <p className="estimate__sub">
            Tell us about your project and we'll get back to you within 24 hours with a detailed, no-obligation estimate. No pressure. No hidden fees.
          </p>

          <ul className="estimate__perks">
            {[
              'Fast 24-hour response',
              'Zero obligation, 100% free',
              'Detailed, transparent pricing',
              'Licensed & insured team',
            ].map((perk) => (
              <li className="estimate__perk" key={perk}>
                <span className="estimate__perk-check">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {perk}
              </li>
            ))}
          </ul>

          <div className="estimate__contact-direct">
            <span className="estimate__contact-label">Prefer to call?</span>
            <a href="tel:+15551234567" className="estimate__contact-phone">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.06 6.06l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              (555) 123-4567
            </a>
          </div>
        </div>

        {/* Right — Form */}
        <div className="estimate__form-wrap reveal reveal-delay-2">
          {status === 'success' ? (
            <div className="estimate__success">
              <div className="estimate__success-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3 className="estimate__success-title">Request Received!</h3>
              <p className="estimate__success-text">
                Thank you, <strong>{form.name || 'friend'}</strong>! We'll review your project and reach out within 24 hours with your free estimate.
              </p>
              <button className="btn-secondary estimate__reset" onClick={handleReset}>
                Submit Another Request
              </button>
            </div>
          ) : status === 'error' ? (
            <div className="estimate__error">
              <div className="estimate__error-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <h3 className="estimate__error-title">Something went wrong</h3>
              <p className="estimate__error-text">
                Please try again or call us directly at <a href="tel:+15551234567">(555) 123-4567</a>.
              </p>
              <button className="btn-secondary estimate__reset" onClick={() => setStatus('idle')}>
                Try Again
              </button>
            </div>
          ) : (
            <form className="estimate__form" ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="estimate__form-row">
                <div className="estimate__field">
                  <label className="estimate__label" htmlFor="name">Full Name *</label>
                  <input
                    className="estimate__input"
                    id="name"
                    name="from_name"
                    type="text"
                    placeholder="John Smith"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="estimate__field">
                  <label className="estimate__label" htmlFor="phone">Phone *</label>
                  <input
                    className="estimate__input"
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(555) 000-0000"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="estimate__field">
                <label className="estimate__label" htmlFor="email">Email Address *</label>
                <input
                  className="estimate__input"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="estimate__field">
                <label className="estimate__label" htmlFor="service">Service Needed *</label>
                <div className="estimate__select-wrap">
                  <select
                    className="estimate__input estimate__select"
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Select a service...</option>
                    {SERVICES.map((s) => (
                      <option value={s} key={s}>{s}</option>
                    ))}
                  </select>
                  <svg className="estimate__select-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>

              <div className="estimate__field">
                <label className="estimate__label" htmlFor="message">Project Details</label>
                <textarea
                  className="estimate__input estimate__textarea"
                  id="message"
                  name="message"
                  placeholder="Describe your project — square footage, timeline, any special requirements..."
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                />
              </div>

              <button
                type="submit"
                className={`btn-primary estimate__submit${status === 'sending' ? ' estimate__submit--sending' : ''}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <span className="estimate__spinner" />
                    Sending...
                  </>
                ) : (
                  <>
                    Get My Free Estimate
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </>
                )}
              </button>

              <p className="estimate__privacy">
                🔒 Your information is private and never shared or sold.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
