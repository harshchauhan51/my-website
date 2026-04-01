import { Link } from 'react-router-dom'
import './Programs.css'

const classes = [
  {
    icon: '🏋️',
    title: 'CrossFit Group Classes',
    tag: 'Most Popular',
    desc: 'Our signature coach-led group classes run 60 minutes per session and combine strength, conditioning, gymnastics, and sport. Every class is scalable for all fitness levels — from your first workout ever to competing at the Masters level.',
    bullets: [
      'Daily WODs programmed by Level 2 Certified Coaches',
      'Classes capped at 18 athletes for personal attention',
      'Full warmup, skill work, and cool-down included',
      'RX, Scaled, and Foundations options every day',
    ],
  },
  {
    icon: '🎯',
    title: 'Personal Training',
    tag: 'Fastest Results',
    desc: '1-on-1 sessions are the fastest way to reach your goals. Your coach builds a fully custom program around your body, schedule, and targets. Perfect for people who want focused attention, are coming back from injury, or need specialized programming.',
    bullets: [
      'Fully customized training program',
      'Progress tracking via monthly assessments',
      'Movement screening and technique correction',
      'Flexible scheduling — train when suits you',
    ],
  },
  {
    icon: '🥗',
    title: 'Nutrition Coaching',
    tag: 'Game Changer',
    desc: 'Training is only half the battle. Our certified nutrition coaches teach you how to fuel your body for performance and body composition without giving up the foods you love. No fad diets — just science-backed strategies that last.',
    bullets: [
      'Custom macro and calorie targets',
      'Weekly check-ins via app or in-person',
      'Meal plan templates and food swaps',
      'Supplement guidance from certified pros',
    ],
  },
  {
    icon: '🏃',
    title: 'Olympic Weightlifting',
    tag: 'Specialty',
    desc: 'Dedicated snatch and clean & jerk skill development with USAW-certified coaches. Whether you want to improve your CrossFit lifts or compete in Olympic lifting, this specialty program will transform your technique.',
    bullets: [
      'USAW certified coaching staff',
      'Technique video review every session',
      'Competition prep programs available',
      'Open to athletes of all levels',
    ],
  },
  {
    icon: '💨',
    title: 'Endurance Training',
    tag: 'New',
    desc: 'Structured running, rowing, and mixed modal conditioning designed to improve your aerobic base and athletic performance. Science-based programming that makes you faster, more resilient, and better at CrossFit.',
    bullets: [
      'Programmed by USATF-certified coach',
      'Track runs, tempo work & long-slow distance',
      'Heart rate zone training',
      'Pairs perfectly with CrossFit programming',
    ],
  },
  {
    icon: '🌅',
    title: 'Open Gym',
    tag: 'Included',
    desc: 'All members get unlimited access to our 6,000 sq ft facility during open gym hours. Come in to work on skills, recover with our mobility equipment, or make up sessions on your own schedule.',
    bullets: [
      'Included with all memberships',
      '6,000 sq ft of floor space',
      'Full Rogue equipment setup',
      'Recovery tools: foam rollers, bands, bands',
    ],
  },
]

const schedule = [
  { day: 'Monday',    times: ['5:30 AM', '6:30 AM', '12:00 PM', '4:30 PM', '5:30 PM', '6:30 PM'] },
  { day: 'Tuesday',   times: ['5:30 AM', '6:30 AM', '12:00 PM', '4:30 PM', '5:30 PM', '6:30 PM'] },
  { day: 'Wednesday', times: ['5:30 AM', '6:30 AM', '12:00 PM', '4:30 PM', '5:30 PM', '6:30 PM'] },
  { day: 'Thursday',  times: ['5:30 AM', '6:30 AM', '12:00 PM', '4:30 PM', '5:30 PM', '6:30 PM'] },
  { day: 'Friday',    times: ['5:30 AM', '6:30 AM', '12:00 PM', '4:30 PM', '5:30 PM'] },
  { day: 'Saturday',  times: ['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM'] },
  { day: 'Sunday',    times: ['8:00 AM', '9:00 AM', '10:00 AM'] },
]

const coaches = [
  { name: 'Jake Morrison', title: 'Head Coach, CF-L3', emoji: '👨‍🏫', specialty: 'Strength & Conditioning', years: 9 },
  { name: 'Priya Kapoor',  title: 'CF-L2 | Nutrition Coach', emoji: '👩‍🏫', specialty: 'Nutrition & Performance', years: 6 },
  { name: 'Ryan Davis',    title: 'CF-L2 | USAW Coach', emoji: '🏋️', specialty: 'Olympic Weightlifting', years: 7 },
  { name: 'Tara Collins',  title: 'CF-L2 | Endurance', emoji: '🏃', specialty: 'Endurance & Recovery', years: 5 },
]

export default function Programs({ onPopupOpen }) {
  return (
    <div className="programs-page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="container">
          <span className="section-tag">Our Programs</span>
          <h1 className="page-hero__title">Training That <span className="highlight">Gets Results</span></h1>
          <p className="page-hero__sub">
            Every program at Iron Pulse is designed with one goal: to help you get measurably stronger, leaner, and more athletic in the shortest time possible.
          </p>
          <div className="page-hero__ctas">
            <button className="btn btn-primary btn-lg" onClick={onPopupOpen}>🔥 Start Free Trial</button>
            <a href="#schedule" className="btn btn-outline btn-lg">View Schedule</a>
          </div>
        </div>
      </div>

      {/* Classes Grid */}
      <section className="section section--dark">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">What We Offer</span>
            <h2 className="section-title">6 Ways to <span className="highlight">Train</span></h2>
            <p className="section-subtitle">From total beginners to elite athletes — we have a program that fits where you are and where you want to go.</p>
          </div>
          <div className="grid-2 classes-grid">
            {classes.map((cls, i) => (
              <div key={i} className="class-card card">
                <div className="class-card__header">
                  <span className="class-card__icon">{cls.icon}</span>
                  <div>
                    <span className="badge">{cls.tag}</span>
                    <h3 className="class-card__title">{cls.title}</h3>
                  </div>
                </div>
                <p className="class-card__desc">{cls.desc}</p>
                <ul className="class-card__bullets">
                  {cls.bullets.map((b, j) => (
                    <li key={j}><span className="check">✓</span> {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="section section--darker" id="schedule">
        <div className="container">
          <div className="center" style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="section-tag">Class Times</span>
            <h2 className="section-title">Weekly <span className="highlight">Schedule</span></h2>
            <p className="section-subtitle">Group classes run 6 days a week to fit any schedule. No excuses.</p>
          </div>
          <div className="schedule-grid">
            {schedule.map((day, i) => (
              <div key={i} className="schedule-day card">
                <div className="schedule-day__name">{day.day}</div>
                <div className="schedule-day__times">
                  {day.times.map((t, j) => (
                    <span key={j} className="schedule-time">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching Philosophy */}
      <section className="section section--dark">
        <div className="container">
          <div className="philosophy-grid">
            <div className="philosophy__text">
              <span className="section-tag">Our Philosophy</span>
              <h2 className="section-title">We Coach the <span className="highlight">Person, Not the Program</span></h2>
              <div className="divider" />
              <p className="philosophy__body">
                Every athlete who walks through our doors gets treated as an individual. We don't believe in one-size-fits-all. Your history, your injuries, your goals, your life — it all matters to us.
              </p>
              <p className="philosophy__body">
                Our coaches hold Level 2+ CrossFit certifications and attend ongoing education every year. We program for long-term athletic development, not just the daily WOD. Safety and sustainable progression are always the priority.
              </p>
              <div className="philosophy__values">
                {['Technique First', 'Community Driven', 'Measurable Progress', 'Inclusive Environment'].map((v, i) => (
                  <div key={i} className="philosophy__value">
                    <span className="philosophy__value-dot" />
                    {v}
                  </div>
                ))}
              </div>
            </div>
            <div className="coaches-grid">
              {coaches.map((c, i) => (
                <div key={i} className="coach-card card">
                  <div className="coach-card__avatar">{c.emoji}</div>
                  <h4 className="coach-card__name">{c.name}</h4>
                  <p className="coach-card__title">{c.title}</p>
                  <p className="coach-card__specialty">{c.specialty}</p>
                  <p className="coach-card__years">{c.years} yrs experience</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="urgency-banner" style={{ padding: 'var(--space-2xl) 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Ready to Pick Your Program?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto var(--space-lg)' }}>
            Start with a free 7-day trial and a complimentary intro session with a coach.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={onPopupOpen}>🔥 Start Free Trial</button>
            <Link to="/membership" className="btn btn-outline btn-lg">View Pricing →</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
