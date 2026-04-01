import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">⚡</span>
              <span className="footer__logo-text">Iron<span className="highlight">Pulse</span> CrossFit</span>
            </div>
            <p className="footer__tagline">
              Stronger Every Day.<br />Built for Real Athletes.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Instagram">📸 Instagram</a>
              <a href="#" className="footer__social-link" aria-label="Facebook">📘 Facebook</a>
              <a href="#" className="footer__social-link" aria-label="YouTube">▶️ YouTube</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/programs">Programs</Link></li>
              <li><Link to="/membership">Membership</Link></li>
              <li><Link to="/transformations">Transformations</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div className="footer__col">
            <h4 className="footer__heading">Programs</h4>
            <ul className="footer__links">
              <li><a href="/programs">CrossFit Group Classes</a></li>
              <li><a href="/programs">Personal Training</a></li>
              <li><a href="/programs">Nutrition Coaching</a></li>
              <li><a href="/programs">Olympic Lifting</a></li>
              <li><a href="/programs">Endurance Training</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__heading">Contact Us</h4>
            <ul className="footer__contact-list">
              <li>
                <span className="footer__icon">📍</span>
                <span>2847 Burnet Rd, Austin, TX 78757</span>
              </li>
              <li>
                <span className="footer__icon">📞</span>
                <a href="tel:+15128765432">(512) 876-5432</a>
              </li>
              <li>
                <span className="footer__icon">✉️</span>
                <a href="mailto:info@ironpulsecrossfit.com">info@ironpulsecrossfit.com</a>
              </li>
            </ul>
            <div className="footer__hours">
              <h5>Gym Hours</h5>
              <p>Mon–Fri: 5:00 AM – 9:00 PM</p>
              <p>Saturday: 7:00 AM – 6:00 PM</p>
              <p>Sunday: 8:00 AM – 4:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} Iron Pulse CrossFit · Austin, TX. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
