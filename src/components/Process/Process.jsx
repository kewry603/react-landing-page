import './Process.css';

const steps = [
  {
    number: '01',
    title: 'Free Consultation',
    description:
      'We visit your property, listen to your vision, and assess the full scope of your project — no pressure, no cost.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Detailed Quote',
    description:
      'You receive a transparent, itemized estimate within 48 hours — clear pricing, zero hidden fees, fully explained.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Expert Execution',
    description:
      'Our licensed crew begins on schedule. Daily updates, a clean jobsite, and craftsmanship you can see and feel.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Final Walkthrough',
    description:
      'We walk through every inch of the finished project with you. Not done until you\'re 100% satisfied — guaranteed.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="container">
        <div className="process__header reveal">
          <span className="section-label">How It Works</span>
          <h2 className="section-title">
            Our Process Is Simple.<br />
            <span className="gold-text">Our Results Are Not.</span>
          </h2>
          <div className="divider-line" />
          <p className="section-subtitle">
            From the first call to the final handshake, every step is designed to give you total confidence and zero stress.
          </p>
        </div>

        <div className="process__steps">
          {steps.map((step, i) => (
            <div className={`process__step reveal reveal-delay-${i + 1}`} key={step.number}>
              <div className="process__step-top">
                <div className="process__icon">{step.icon}</div>
                {i < steps.length - 1 && (
                  <div className="process__connector" aria-hidden="true">
                    <svg width="100%" height="2" viewBox="0 0 100 2" preserveAspectRatio="none">
                      <line x1="0" y1="1" x2="100" y2="1" stroke="url(#connGrad)" strokeWidth="1.5" strokeDasharray="6 4" />
                      <defs>
                        <linearGradient id="connGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.6" />
                          <stop offset="100%" stopColor="#c9a84c" stopOpacity="0.1" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <svg className="process__arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                )}
              </div>
              <span className="process__number">{step.number}</span>
              <h3 className="process__title">{step.title}</h3>
              <p className="process__desc">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="process__bottom reveal">
          <div className="process__guarantee">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            100% Satisfaction Guaranteed — or we come back and make it right, free of charge.
          </div>
          <a href="#estimate" className="btn-primary">
            Get My Free Estimate
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
