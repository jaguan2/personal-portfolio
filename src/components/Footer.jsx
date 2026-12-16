import SocialLinks from './SocialLinks'
import CafeRadio from './CafeRadio'
import './Footer.css'

function Footer() {
  return (
    <footer id="footer">
      <p className="footer-identity">
        <strong>Jason Guan</strong>
        <span>Software Engineer</span>
      </p>
      <p className="footer-tagline">Thank you for taking a part of your day to scroll.</p>
      <div className="footer-controls" role="group" aria-label="Contact, resume, and cafe music">
        <span className="footer-controls-label">Contact & resume</span>
        <SocialLinks />
        <CafeRadio />
      </div>
      <p className="footer-copyright">© 2026 Jason Guan</p>
    </footer>
  )
}

export default Footer
