import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

export default function Header({ onPopupOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const navLinks = [
    { to: '/',               label: 'Home' },
    { to: '/programs',       label: 'Programs' },
    { to: '/membership',     label: 'Membership' },
    { to: '/transformations',label: 'Transformations' },
    { to: '/contact',        label: 'Contact' },
  ]

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        {/* Logo */}
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">⚡</span>
          <span className="header__logo-text">Iron<span className="highlight">Pulse</span></span>
        </Link>

        {/* Desktop Nav */}
        <nav className="header__nav">
          {navLinks.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`header__nav-link ${location.pathname === l.to ? 'header__nav-link--active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="header__actions">
          <button className="btn btn-primary btn-sm" onClick={onPopupOpen}>
            Free 7-Day Trial
          </button>
          <button
            className={`header__hamburger ${menuOpen ? 'header__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <nav className={`header__mobile-nav ${menuOpen ? 'header__mobile-nav--open' : ''}`}>
        {navLinks.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`header__mobile-link ${location.pathname === l.to ? 'header__mobile-link--active' : ''}`}
          >
            {l.label}
          </Link>
        ))}
        <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={onPopupOpen}>
          Free 7-Day Trial
        </button>
      </nav>
    </header>
  )
}
