import { useState } from 'react'
import './Contact.css'

const goals = [
  'Fat Loss',
  'Build Muscle',
  'Athletic Performance',
  'General Fitness',
  'Nutrition Only',
  'Just Looking Around',
]

const info = [
  {
    icon: '📍',
    title: 'Our Location',
    lines: ['2847 Burnet Rd', 'Austin, TX 78757'],
    link: null,
  },
  {
    icon: '📞',
    title: 'Call or Text',
    lines: ['(512) 876-5432'],
    link: 'tel:+15128765432',
  },
  {
    icon: '✉️',
    title: 'Email Us',
    lines: ['info@ironpulsecrossfit.com'],
    link: 'mailto:info@ironpulsecrossfit.com',
  },
  {
    icon: '🕐',
    title: 'Gym Hours',
    lines: [
      'Mon–Fri: 5:00 AM – 9:00 PM',
      'Saturday: 7:00 AM – 6:00 PM',
      'Sunday: 8:00 AM – 4:00 PM',
    ],
    link: null,
  },
]

export default function Contact({ onPopupOpen }) {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', goal: '', message: '',
  })
  const [status, setStatus] = useState('idle') // idle | loading | success

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => setStatus('success'), 1400)
  }

  return (
    <div className="contact-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <span className="section-tag">Get In Touch</span>
          <h1 className="page-hero__title">Let's Start Your <span className="highlight">Journey</span></h1>
          <p className="page-hero__sub">
            Have a question? Ready to book your free intro? Fill out the form and our team will respond within 2 hours during business hours.
          </p>
        </div>
      </div>

      {/* Contact Grid */}
      <section className="section section--dark">
        <div className="container contact-main-grid">
          {/* Form */}
          <div className="contact-form-wrap">
            {status !== 'success' ? (
              <>
                <div className="contact-form-header">
                  <h2 className="contact-form-title">Book Your Free Intro Session</h2>
                  <p className="contact-form-sub">
                    No commitment. No credit card. Just a 20-minute session with a certified coach to discuss your goals and see if Iron Pulse is right for you.
                  </p>
                </div>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="grid-2" style={{ gap: 'var(--space-sm)' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">First Name *</label>
                      <input
                        type="text" name="firstName"
                        className="form-input"
                        placeholder="John"
                        value={form.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Last Name *</label>
                      <input
                        type="text" name="lastName"
                        className="form-input"
                        placeholder="Smith"
                        value={form.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: 'var(--space-sm)', marginTop: 'var(--space-sm)' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email" name="email"
                        className="form-input"
                        placeholder="john@email.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel" name="phone"
                        className="form-input"
                        placeholder="(512) 555-0100"
                        value={form.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginTop: 'var(--space-sm)' }}>
                    <label className="form-label">What's Your Primary Goal? *</label>
                    <select
                      name="goal"
                      className="form-select"
                      value={form.goal}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a goal...</option>
                      {goals.map((g, i) => <option key={i} value={g}>{g}</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Anything else you'd like us to know?</label>
                    <textarea
                      name="message"
                      className="form-textarea"
                      placeholder="Previous injuries, schedule preferences, questions about classes..."
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    style={{ width: '100%', justifyContent: 'center' }}
                    disabled={status === 'loading'}
                    id="contact-submit-btn"
                  >
                    {status === 'loading' ? '⏳ Sending...' : '📅 Book My Free Intro Session'}
                  </button>
                  <p className="contact-form__disclaimer">
                    🔒 Your information is 100% safe. We never sell or share your data. One of our coaches will reach out within 2 hours.
                  </p>
                </form>
              </>
            ) : (
              <div className="contact-success">
                <div className="contact-success__icon">🎉</div>
                <h2 className="contact-success__title">
                  Got it, {form.firstName}! You're confirmed.
                </h2>
                <p className="contact-success__body">
                  A confirmation email is on its way to <strong>{form.email}</strong>. One of our certified coaches will reach out within the next 2 hours to schedule your free intro session.
                </p>
                <div className="contact-success__email-preview">
                  <h4>What to expect in your email:</h4>
                  <ul>
                    <li>✅ Booking confirmation with date & time options</li>
                    <li>✅ What to wear & bring to your first session</li>
                    <li>✅ Your free 7-Day Workout Plan PDF</li>
                    <li>✅ Introduction to your assigned coach</li>
                  </ul>
                </div>
                <p className="contact-success__body" style={{ marginTop: '1rem' }}>
                  In the meantime, feeling pumped? Check out our <strong>Programs page</strong> to get familiar with what we offer.
                </p>
                <button className="btn btn-primary" onClick={onPopupOpen} style={{ marginTop: '1.25rem' }}>
                  🔥 Get Your Free Workout Plan Too
                </button>
              </div>
            )}
          </div>

          {/* Info Sidebar */}
          <div className="contact-sidebar">
            <div className="contact-info-cards">
              {info.map((item, i) => (
                <div key={i} className="contact-info-card card">
                  <div className="contact-info-card__icon">{item.icon}</div>
                  <h3 className="contact-info-card__title">{item.title}</h3>
                  {item.lines.map((l, j) =>
                    item.link
                      ? <a key={j} href={item.link} className="contact-info-card__line contact-info-card__line--link">{l}</a>
                      : <p key={j} className="contact-info-card__line">{l}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="contact-map">
              <iframe
                title="Iron Pulse CrossFit Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.819!2d-97.7404!3d30.3267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b4a9b5dc5a01%3A0x6c9db5d76a5d4a1b!2s2847%20Burnet%20Rd%2C%20Austin%2C%20TX%2078757!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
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
