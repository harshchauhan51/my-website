import { useState } from 'react'
import './LeadPopup.css'

export default function LeadPopup({ isOpen, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', goal: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  const handleClose = () => {
    setSubmitted(false)
    setForm({ name: '', email: '', goal: '' })
    onClose()
  }

  return (
    <div className="popup-overlay" onClick={handleClose}>
      <div className="popup" onClick={e => e.stopPropagation()}>
        <button className="popup__close" onClick={handleClose} aria-label="Close">✕</button>

        {!submitted ? (
          <>
            <div className="popup__badge">
              <span>🎁 Limited Time Offer</span>
            </div>
            <h2 className="popup__title">
              Get Your Free<br /><span className="highlight">7-Day Workout Plan</span>
            </h2>
            <p className="popup__subtitle">
              Our certified coaches built this plan for real results — fat loss, muscle, and performance. Enter your info to get it instantly.
            </p>

            <form onSubmit={handleSubmit} className="popup__form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="John Smith"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Primary Goal</label>
                <select name="goal" className="form-select" value={form.goal} onChange={handleChange} required>
                  <option value="">Select your goal...</option>
                  <option value="fat-loss">Fat Loss</option>
                  <option value="muscle">Build Muscle</option>
                  <option value="endurance">Improve Endurance</option>
                  <option value="general">General Fitness</option>
                </select>
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                disabled={loading}
              >
                {loading ? '⏳ Sending...' : '🔥 Send Me The Free Plan'}
              </button>
            </form>
            <p className="popup__disclaimer">
              No spam, ever. Unsubscribe anytime. 🔒 Your info is safe.
            </p>
          </>
        ) : (
          <div className="popup__success">
            <div className="popup__success-icon">✅</div>
            <h2 className="popup__title">You're In, {form.name.split(' ')[0]}!</h2>
            <p className="popup__subtitle">
              Your free 7-Day Workout Plan is on its way to <strong>{form.email}</strong>. Check your inbox in the next few minutes.
            </p>
            <p className="popup__success-offer">
              Ready to go further? <strong>Book a free intro session</strong> with a certified coach and start your transformation this week.
            </p>
            <button className="btn btn-primary" onClick={handleClose} style={{ marginTop: '1rem' }}>
              Book Free Intro Session →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
