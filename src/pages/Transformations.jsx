import './Transformations.css'

const stories = [
  {
    name: 'Marcus T.',
    age: 34,
    location: 'Austin, TX',
    goal: 'Fat Loss & Strength',
    result: '-34 lbs in 90 days',
    lostGained: 'Lost',
    amount: '34 lbs',
    time: '90 days',
    quote: '"I was skeptical at first. I\'d tried every gym in Austin and nothing stuck. Iron Pulse was different from day one — the coaches actually care about your progress and the community pulled me in. Three months later I\'m down 34 pounds and I can deadlift twice my body weight."',
    stars: 5,
    emoji: '🔥',
  },
  {
    name: 'Ashley R.',
    age: 28,
    location: 'Round Rock, TX',
    goal: 'Body Composition',
    result: 'Dropped 2 dress sizes',
    lostGained: 'Dropped',
    amount: '2 Sizes',
    time: '8 weeks',
    quote: '"I was intimidated by CrossFit — no way around it. But the on-ramp program at Iron Pulse is so good. Within two months I was doing things I never thought possible. The nutrition coaching changed the way I eat forever."',
    stars: 5,
    emoji: '💪',
  },
  {
    name: 'Derek M.',
    age: 31,
    location: 'Cedar Park, TX',
    goal: 'Muscle Gain',
    result: '+18 lbs lean muscle',
    lostGained: 'Gained',
    amount: '18 lbs',
    time: '4 months',
    quote: '"I came in already training for 5 years at a regular commercial gym. Programs at Iron Pulse are on another level — structured, scientific, and progressive. The personal coaching attention here beats anything I\'ve seen."',
    stars: 5,
    emoji: '⚡',
  },
  {
    name: 'Linda K.',
    age: 42,
    location: 'Austin, TX',
    goal: 'General Fitness & Energy',
    result: 'Completely transformed',
    lostGained: 'Lost',
    amount: '22 lbs',
    time: '3 months',
    quote: '"As a mom of two with a full-time job, I thought I had no time for fitness. The 5:30 AM classes fit my schedule perfectly. I\'ve lost weight, built muscle, and I have more energy now than I did at 25."',
    stars: 5,
    emoji: '🌟',
  },
  {
    name: 'James O.',
    age: 25,
    location: 'South Austin, TX',
    goal: 'Athletic Performance',
    result: '40% strength improvement',
    lostGained: 'Gained',
    amount: '40%',
    time: '6 months',
    quote: '"I played college football and thought my athletic peak was behind me. Iron Pulse proved me wrong. The Olympic lifting program got my power numbers back up and my conditioning is better than it\'s ever been."',
    stars: 5,
    emoji: '🏈',
  },
  {
    name: 'Rachel S.',
    age: 37,
    location: 'Georgetown, TX',
    goal: 'Confidence & Tone',
    result: 'Changed her life',
    lostGained: 'Lost',
    amount: '19 lbs',
    time: '10 weeks',
    quote: '"I have never in my life felt this confident. Iron Pulse isn\'t just a gym — it\'s a community of people who genuinely want each other to succeed. The coaches remember your name, your goals, and your wins."',
    stars: 5,
    emoji: '✨',
  },
]

const stats = [
  { value: '150+', label: 'Members Transformed' },
  { value: '94%',  label: 'Trial Members Who Stay' },
  { value: '4.9',  label: 'Average Star Rating' },
  { value: '90',   label: 'Day Average Transformation' },
]

export default function Transformations({ onPopupOpen }) {
  return (
    <div className="transforms-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <span className="section-tag">Real Results</span>
          <h1 className="page-hero__title">
            150+ Members.<br />
            <span className="highlight">150+ Transformations.</span>
          </h1>
          <p className="page-hero__sub">
            Every story below is from a real Iron Pulse member in the Austin area. Average person. Extraordinary results — with the right coaching.
          </p>
          <div className="page-hero__ctas">
            <button className="btn btn-primary btn-lg" onClick={onPopupOpen}>🔥 Start Your Story Today</button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="transform-stats">
        <div className="container transform-stats__grid">
          {stats.map((s, i) => (
            <div key={i} className="transform-stat">
              <div className="transform-stat__value">{s.value}</div>
              <div className="transform-stat__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Image */}
      <section className="section section--dark">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">Transformation Gallery</span>
            <h2 className="section-title">Before & After <span className="highlight">Results</span></h2>
            <p className="section-subtitle">
              Real members, real results. No photoshop. No gimmicks. Just hard work + the right coaching system.
            </p>
          </div>
          <div className="transforms-gallery">
            <img src="/transformations.png" alt="Before and after member transformations at Iron Pulse CrossFit" />
          </div>
        </div>
      </section>

      {/* Testimonial Cards */}
      <section className="section section--darker">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">Member Stories</span>
            <h2 className="section-title">Hear It From <span className="highlight">Our Athletes</span></h2>
          </div>
          <div className="stories-grid">
            {stories.map((s, i) => (
              <div key={i} className="story-card card">
                <div className="story-card__header">
                  <div className="story-card__avatar">{s.emoji}</div>
                  <div>
                    <div className="story-card__name">{s.name}</div>
                    <div className="story-card__meta">Age {s.age} · {s.location}</div>
                    <div className="story-card__goal">Goal: {s.goal}</div>
                  </div>
                </div>

                <div className="story-card__result-pill">
                  <span className="story-card__result-label">{s.lostGained}</span>
                  <span className="story-card__result-value">{s.amount}</span>
                  <span className="story-card__result-time">in {s.time}</span>
                </div>

                <div className="stars" style={{ marginBottom: '0.75rem' }}>
                  {'★'.repeat(s.stars)}
                </div>

                <p className="story-card__quote">{s.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section--dark">
        <div className="container center">
          <span className="section-tag">Your Turn</span>
          <h2 className="section-title">Ready to Write Your <span className="highlight">Own Story?</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto var(--space-lg)' }}>
            Every transformation starts with a single decision. Join Iron Pulse this week and get 7 days free — no credit card required.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={onPopupOpen}>🔥 Start Your Free Trial</button>
          </div>
        </div>
      </section>
    </div>
  )
}
