import { Link } from 'react-router-dom'
import './Membership.css'

const plans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/month',
    desc: 'Great for people just getting started or on a tight schedule',
    cta: 'Get Started',
    featured: false,
    features: {
      'Group Classes': '3 per week',
      'Open Gym Access': '✓',
      'App & Programming Access': '✓',
      'Community Events': '✓',
      'Nutrition Guidance': '—',
      'Progress Check-ins': '—',
      'Personal Training Sessions': '—',
      'Custom Nutrition Plan': '—',
      'Body Composition Analysis': '—',
      'VIP Coach Access': '—',
    },
  },
  {
    name: 'Unlimited',
    price: '$79',
    period: '/month',
    desc: 'Best value for serious athletes committed to results',
    cta: 'Start Free Trial',
    featured: true,
    features: {
      'Group Classes': 'Unlimited',
      'Open Gym Access': '✓',
      'App & Programming Access': '✓',
      'Community Events': '✓',
      'Nutrition Guidance': 'Basic',
      'Progress Check-ins': 'Monthly',
      'Personal Training Sessions': '—',
      'Custom Nutrition Plan': '—',
      'Body Composition Analysis': '—',
      'VIP Coach Access': '—',
    },
  },
  {
    name: 'Elite Coaching',
    price: '$129',
    period: '/month',
    desc: 'Maximum results with direct coach access and custom programming',
    cta: 'Go Elite',
    featured: false,
    features: {
      'Group Classes': 'Unlimited',
      'Open Gym Access': '✓',
      'App & Programming Access': '✓',
      'Community Events': '✓',
      'Nutrition Guidance': 'Advanced',
      'Progress Check-ins': 'Weekly',
      'Personal Training Sessions': '2 / month',
      'Custom Nutrition Plan': '✓',
      'Body Composition Analysis': 'Monthly',
      'VIP Coach Access': '✓',
    },
  },
]

const featureKeys = [
  'Group Classes',
  'Open Gym Access',
  'App & Programming Access',
  'Community Events',
  'Nutrition Guidance',
  'Progress Check-ins',
  'Personal Training Sessions',
  'Custom Nutrition Plan',
  'Body Composition Analysis',
  'VIP Coach Access',
]

const faqs = [
  {
    q: 'Is there a sign-up fee or contract?',
    a: "No sign-up fee. No long-term contract. You can cancel at any time with 30 days notice. We believe you'll stay because of the results — not because you're locked in.",
  },
  {
    q: 'Do I need CrossFit experience to join?',
    a: 'Absolutely not. Every new member starts with a complimentary Foundations session where a coach will teach you the key movements and assess your fitness level before you join group classes.',
  },
  {
    q: 'What is included in the 7-day free trial?',
    a: "Your free trial includes access to all group CrossFit classes for 7 days. You'll also get a 20-minute intro session with a coach to set your goals.",
  },
  {
    q: 'Can I freeze my membership?',
    a: 'Yes. You can freeze your membership for up to 2 months per year for $20/month (e.g., for travel or injury recovery).',
  },
  {
    q: 'Do you offer student or military discounts?',
    a: 'We offer a 15% discount for active military, first responders, and full-time students with a valid ID. Contact us to apply.',
  },
]

export default function Membership({ onPopupOpen }) {
  return (
    <div className="membership-page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="container">
          <span className="section-tag">Membership Plans</span>
          <h1 className="page-hero__title">One Membership. <span className="highlight">Infinite Potential.</span></h1>
          <p className="page-hero__sub">
            Transparent pricing. No contracts. No hidden fees. Just the best CrossFit coaching in Austin, TX — at a price that makes sense for you.
          </p>
          <div className="page-hero__ctas">
            <button className="btn btn-primary btn-lg" onClick={onPopupOpen}>🔥 Start Your Free Trial</button>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <section className="section section--dark">
        <div className="container">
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
                <button
                  className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'}`}
                  style={{ width: '100%', justifyContent: 'center', marginBottom: 'var(--space-md)' }}
                  onClick={onPopupOpen}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section section--darker">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">Feature Comparison</span>
            <h2 className="section-title">What's Included in <span className="highlight">Each Plan</span></h2>
          </div>
          <div className="comparison-table-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th className="comparison-table__feature-col">Feature</th>
                  {plans.map((p, i) => (
                    <th key={i} className={p.featured ? 'comparison-table__featured' : ''}>
                      {p.featured && <span className="comparison-table__best">Best Value</span>}
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featureKeys.map((key, i) => (
                  <tr key={i}>
                    <td className="comparison-table__label">{key}</td>
                    {plans.map((plan, j) => {
                      const val = plan.features[key]
                      return (
                        <td key={j} className={`comparison-table__cell ${plan.featured ? 'comparison-table__featured' : ''} ${val === '—' ? 'comparison-table__none' : ''}`}>
                          {val === '✓' ? <span className="comparison-table__yes">✓</span> : val === '—' ? <span className="comparison-table__no">—</span> : val}
                        </td>
                      )
                    })}
                  </tr>
                ))}
                <tr className="comparison-table__cta-row">
                  <td />
                  {plans.map((p, i) => (
                    <td key={i} className={p.featured ? 'comparison-table__featured' : ''}>
                      <button
                        className={`btn ${p.featured ? 'btn-primary' : 'btn-outline'} btn-sm`}
                        onClick={onPopupOpen}
                        style={{ width: '100%', justifyContent: 'center' }}
                      >
                        {p.cta}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section section--dark">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">Why Iron Pulse</span>
            <h2 className="section-title">Every Member Gets <span className="highlight">This</span></h2>
          </div>
          <div className="grid-3 benefits-grid">
            {[
              { icon: '🎓', title: 'Certified Coaches', desc: 'All coaches hold CF-L2+ certifications and attend ongoing education.' },
              { icon: '🏆', title: 'Proven Programming', desc: '5+ years of tested, results-driven CrossFit programming.' },
              { icon: '📱', title: 'Members App', desc: 'Track your WODs, PRs, body stats, and nutrition all in one place.' },
              { icon: '🤝', title: 'Welcoming Community', desc: 'No egos. Just hardworking people who cheer each other on.' },
              { icon: '💪', title: 'Unlimited Open Gym', desc: 'Access to our full 6,000 sq ft facility during all open hours.' },
              { icon: '🎯', title: 'Goal Setting Sessions', desc: 'Regular check-ins with coaches to keep you on track and progressing.' },
            ].map((b, i) => (
              <div key={i} className="benefit-card card">
                <div className="benefit-card__icon">{b.icon}</div>
                <h3 className="benefit-card__title">{b.title}</h3>
                <p className="benefit-card__desc">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--darker">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">Questions?</span>
            <h2 className="section-title">Frequently Asked <span className="highlight">Questions</span></h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <h3 className="faq-item__q">{faq.q}</h3>
                <p className="faq-item__a">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="center" style={{ marginTop: 'var(--space-xl)' }}>
            <p style={{ color: 'var(--color-grey)', marginBottom: '1rem' }}>Still have questions?</p>
            <Link to="/contact" className="btn btn-outline">Get In Touch →</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
