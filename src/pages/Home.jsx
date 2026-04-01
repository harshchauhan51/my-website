import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const stats = [
  { value: '4.9/5', label: 'Member Rating', icon: '⭐' },
  { value: '150+', label: 'Transformations', icon: '🏆' },
  { value: '8+',   label: 'Certified Coaches', icon: '🎓' },
  { value: '5yrs', label: 'In Austin, TX', icon: '📍' },
]

const programs = [
  {
    image: '/crossfit_group_class.png',
    title: 'CrossFit Group Classes',
    desc: 'High-intensity, coach-led workouts scaled to any fitness level. Build real strength in a community that pushes you.',
    cta: 'View Schedule',
    link: '/programs',
    tag: 'Most Popular',
  },
  {
    image: '/personal_training.png',
    title: 'Personal Training',
    desc: '1-on-1 sessions designed around your specific goals. Faster results with personalized programming and coaching.',
    cta: 'Learn More',
    link: '/programs',
    tag: null,
  },
  {
    image: '/nutrition_coaching.png',
    title: 'Nutrition Coaching',
    desc: 'Fuel your performance with expert nutrition plans. Learn to eat for fat loss, muscle gain, and sustained energy.',
    cta: 'Learn More',
    link: '/programs',
    tag: null,
  },
]

const testimonials = [
  {
    name: 'Marcus T.',
    result: 'Lost 34 lbs in 3 months',
    quote: '"Iron Pulse completely changed my life. I went from barely doing push-ups to deadlifting 275 lbs. The coaches here are the real deal."',
    avatar: '💪',
    rating: 5,
  },
  {
    name: 'Ashley R.',
    result: 'Dropped 2 dress sizes',
    quote: '"I tried every gym in Austin. None of them came close to the community and coaching at Iron Pulse. I finally feel like an athlete."',
    avatar: '🔥',
    rating: 5,
  },
  {
    name: 'Derek M.',
    result: 'Gained 18 lbs of muscle',
    quote: '"The programming is elite. In 90 days I transformed my body more than 5 years at a regular gym. Worth every dollar."',
    avatar: '⚡',
    rating: 5,
  },
]

const plans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/month',
    desc: 'Perfect for beginners getting started with CrossFit',
    features: [
      '3 Group Classes/week',
      'Unlimited Open Gym',
      'Access to App & Programming',
      'Community Events',
    ],
    cta: 'Get Started',
    featured: false,
  },
  {
    name: 'Unlimited',
    price: '$79',
    period: '/month',
    desc: 'Our most popular plan for serious athletes',
    features: [
      'Unlimited Group Classes',
      'Unlimited Open Gym',
      'Nutrition Guidance',
      'Monthly Progress Check-in',
      'Priority Booking',
    ],
    cta: 'Start Free Trial',
    featured: true,
  },
  {
    name: 'Elite Coaching',
    price: '$129',
    period: '/month',
    desc: 'Maximum results with personal coaching',
    features: [
      'Everything in Unlimited',
      '2 Personal Training Sessions/mo',
      'Custom Nutrition Plan',
      'Weekly 1-on-1 Check-ins',
      'Body Composition Analysis',
      'VIP Coach Access',
    ],
    cta: 'Go Elite',
    featured: false,
  },
]

const tickerItems = [
  '🔥 FREE 7-DAY TRIAL',
  '💪 NO CONTRACT REQUIRED',
  '⚡ CERTIFIED COACHES',
  '🏆 150+ TRANSFORMATIONS',
  '📍 AUSTIN, TEXAS',
  '🎯 REAL RESULTS GUARANTEED',
]

function Ticker() {
  const doubled = [...tickerItems, ...tickerItems]
  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            {item}
            <span className="ticker-dot" />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Home({ onPopupOpen }) {
  useEffect(() => {
    // Trigger popup after 8 seconds
    const timer = setTimeout(onPopupOpen, 8000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="home">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero__bg">
          <img src="/hero_gym.png" alt="Iron Pulse CrossFit athletes training" className="hero__img" />
          <div className="hero__overlay" />
        </div>
        <div className="container hero__content">
          <div className="badge animate-fadeup" style={{ animationDelay: '0.1s' }}>
            🏆 #1 CrossFit Gym in Austin, TX
          </div>
          <h1 className="hero__title animate-fadeup" style={{ animationDelay: '0.25s' }}>
            Stronger Every Day.<br />
            <span className="highlight">Built for Real Athletes.</span>
          </h1>
          <p className="hero__subtitle animate-fadeup" style={{ animationDelay: '0.45s' }}>
            Coach-led CrossFit training designed to transform your body in <strong>90 days</strong>. Real programming, real coaches, real results.
          </p>
          <div className="hero__ctas animate-fadeup" style={{ animationDelay: '0.6s' }}>
            <button className="btn btn-primary btn-lg" onClick={onPopupOpen}>
              🔥 Start Your 7-Day Free Trial
            </button>
            <Link to="/contact" className="btn btn-outline btn-lg">
              📅 Book Free Intro Session
            </Link>
          </div>
          <div className="hero__trust animate-fadeup" style={{ animationDelay: '0.75s' }}>
            <span>✅ No Contract</span>
            <span>✅ Cancel Anytime</span>
            <span>✅ Certified Coaches</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hero__scroll">
          <div className="hero__scroll-dot" />
        </div>
      </section>

      {/* ── TICKER ── */}
      <Ticker />

      {/* ── SOCIAL PROOF / STATS ── */}
      <section className="section section--darker">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">Our Track Record</span>
            <h2 className="section-title">Results That Speak for Themselves</h2>
            <p className="section-subtitle">
              We've helped hundreds of Austin locals build the body and confidence they've always wanted — and we're just getting started.
            </p>
          </div>
          <div className="grid-4 stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-card card">
                <div className="stat-card__icon">{s.icon}</div>
                <div className="stat-card__value">{s.value}</div>
                <div className="stat-card__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section className="section section--dark">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">What We Offer</span>
            <h2 className="section-title">Programs Built to <span className="highlight">Transform</span> You</h2>
            <p className="section-subtitle">
              Whether you're a first-timer or a seasoned athlete, our programs are built to push your limits and deliver lasting results.
            </p>
          </div>
          <div className="grid-3 programs-grid">
            {programs.map((p, i) => (
              <div key={i} className="program-card card">
                <div className="program-card__img-wrap">
                  <img src={p.image} alt={p.title} className="program-card__img" />
                  <div className="program-card__img-overlay" />
                  {p.tag && <span className="badge program-card__badge">{p.tag}</span>}
                </div>
                <div className="program-card__body">
                  <h3 className="program-card__title">{p.title}</h3>
                  <p className="program-card__desc">{p.desc}</p>
                  <Link to={p.link} className="program-card__link">
                    {p.cta} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="center" style={{ marginTop: 'var(--space-xl)' }}>
            <Link to="/programs" className="btn btn-outline">View All Programs</Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER 1 ── */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2 className="cta-banner__title">Not Sure Where to Start?</h2>
            <p className="cta-banner__sub">Book a FREE 20-minute intro session with a coach. Zero commitment.</p>
          </div>
          <Link to="/contact" className="btn btn-outline btn-lg">Book Your Free Intro →</Link>
        </div>
      </section>

      {/* ── TRANSFORMATIONS ── */}
      <section className="section section--darker">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">Member Results</span>
            <h2 className="section-title">Real People. Real <span className="highlight">Transformations.</span></h2>
            <p className="section-subtitle">
              150+ members have already changed their lives at Iron Pulse. Here's what they have to say.
            </p>
          </div>

          {/* Transformation Gallery */}
          <div className="transformation-gallery">
            <div className="transformation-gallery__img-wrap">
              <img src="/transformations.png" alt="Iron Pulse CrossFit member transformations" className="transformation-gallery__img" />
              <div className="transformation-gallery__label">150+ Member Transformations</div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid-3 testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card card">
                <div className="testimonial-card__top">
                  <div className="testimonial-card__avatar">{t.avatar}</div>
                  <div>
                    <div className="testimonial-card__name">{t.name}</div>
                    <div className="testimonial-card__result">{t.result}</div>
                  </div>
                </div>
                <div className="stars">{'★'.repeat(t.rating)}</div>
                <p className="testimonial-card__quote">{t.quote}</p>
              </div>
            ))}
          </div>

          <div className="center" style={{ marginTop: 'var(--space-xl)' }}>
            <Link to="/transformations" className="btn btn-outline">View All Transformations →</Link>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="section section--dark" id="pricing">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">Membership Plans</span>
            <h2 className="section-title">Simple, Transparent <span className="highlight">Pricing</span></h2>
            <p className="section-subtitle">
              No hidden fees. No long-term lock-ins. Just results-focused membership options for every goal and budget.
            </p>
          </div>
          <div className="pricing-grid">
            {plans.map((plan, i) => (
              <div key={i} className={`pricing-card card ${plan.featured ? 'pricing-card--featured' : ''}`}>
                {plan.featured && (
                  <div className="pricing-card__popular">⭐ Most Popular</div>
                )}
                <h3 className="pricing-card__name">{plan.name}</h3>
                <p className="pricing-card__desc">{plan.desc}</p>
                <div className="pricing-card__price">
                  <span className="pricing-card__amount">{plan.price}</span>
                  <span className="pricing-card__period">{plan.period}</span>
                </div>
                <ul className="pricing-card__features">
                  {plan.features.map((f, j) => (
                    <li key={j}>
                      <span className="pricing-card__check">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'}`}
                  style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}
                  onClick={onPopupOpen}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
          <p className="pricing-note">
            All plans include a <strong>7-day free trial</strong>. No credit card required to start.
          </p>
        </div>
      </section>

      {/* ── URGENCY CTA BANNER ── */}
      <section className="urgency-banner">
        <div className="container urgency-banner__inner">
          <div className="urgency-banner__pulse" />
          <div>
            <div className="urgency-banner__tag">⚠️ Limited Spots Available</div>
            <h2 className="urgency-banner__title">Spots Are Limited – Join This Week</h2>
            <p className="urgency-banner__sub">
              We cap our classes to ensure every member gets personal coach attention. Secure your spot before it's gone.
            </p>
          </div>
          <div className="urgency-banner__actions">
            <button className="btn btn-primary btn-lg" onClick={onPopupOpen}>
              🔥 Claim Your Free Trial
            </button>
            <Link to="/membership" className="btn btn-outline">
              View All Plans
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT / MAP ── */}
      <section className="section section--dark">
        <div className="container">
          <div className="home-contact-grid">
            <div className="home-contact__info">
              <span className="section-tag">Find Us</span>
              <h2 className="section-title">Visit Iron Pulse<br /><span className="highlight">CrossFit</span></h2>
              <div className="divider" />
              <ul className="home-contact__list">
                <li>
                  <span className="home-contact__icon">📍</span>
                  <div>
                    <strong>Address</strong>
                    <p>2847 Burnet Rd, Austin, TX 78757</p>
                  </div>
                </li>
                <li>
                  <span className="home-contact__icon">📞</span>
                  <div>
                    <strong>Phone</strong>
                    <p><a href="tel:+15128765432">(512) 876-5432</a></p>
                  </div>
                </li>
                <li>
                  <span className="home-contact__icon">🕐</span>
                  <div>
                    <strong>Hours</strong>
                    <p>Mon–Fri: 5:00 AM – 9:00 PM<br />Sat: 7:00 AM – 6:00 PM<br />Sun: 8:00 AM – 4:00 PM</p>
                  </div>
                </li>
              </ul>

              {/* Quick Form */}
              <form className="home-contact__form" onSubmit={e => { e.preventDefault(); onPopupOpen() }}>
                <h3 className="home-contact__form-title">Send Us a Message</h3>
                <div className="grid-2" style={{ gap: 'var(--space-sm)' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <input type="text" className="form-input" placeholder="Your Name" required />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <input type="email" className="form-input" placeholder="Your Email" required />
                  </div>
                </div>
                <div className="form-group" style={{ marginTop: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                  <textarea className="form-textarea" rows={3} placeholder="How can we help you?" required />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Message →
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="home-contact__map">
              <iframe
                title="Iron Pulse CrossFit Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.819!2d-97.7404!3d30.3267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b4a9b5dc5a01%3A0x6c9db5d76a5d4a1b!2s2847%20Burnet%20Rd%2C%20Austin%2C%20TX%2078757!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
