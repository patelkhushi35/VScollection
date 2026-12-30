import { Camera } from 'lucide-react'
import { Link } from 'react-router-dom'

const copyrightYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link className="wordmark footer-wordmark" to="/">
            <span>VS</span><span className="wordmark-sub">COLLECTION</span>
          </Link>
          <p>Thoughtful tailoring, made for the moments that matter.</p>
        </div>
        <div className="footer-links">
          <Link to="/services">Services</Link>
          <Link to="/gallery">Our work</Link>
          <Link to="/book">Book an appointment</Link>
          <Link to="/contact">Get in touch</Link>
        </div>
        <a className="social-link" href="https://instagram.com" rel="noreferrer" target="_blank">
          <Camera size={17} /> Follow along
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {copyrightYear} VS Collection. Made with care.</span>
        <span>Made to fit. Made to last.</span>
      </div>
    </footer>
  )
}

export default Footer
