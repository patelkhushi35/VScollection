import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

function Header({ user, onSignOut }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="announcement">A little more you, in every stitch.</div>
      <div className="nav-wrap">
        <Link className="wordmark" to="/" onClick={closeMenu}>
          <span>VS</span>
          <span className="wordmark-sub">COLLECTION</span>
        </Link>
        <button
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <NavLink onClick={closeMenu} to="/services">Services</NavLink>
          <NavLink onClick={closeMenu} to="/gallery">Our work</NavLink>
          <NavLink onClick={closeMenu} to="/#about">Our story</NavLink>
          <NavLink onClick={closeMenu} to="/contact">Contact</NavLink>
          {user?.role === 'admin' ? (
            <>
              <NavLink onClick={closeMenu} to="/admin">Dashboard</NavLink>
              <button className="nav-signout" onClick={onSignOut} type="button">Sign out</button>
            </>
          ) : (
            <Link className="nav-login" onClick={closeMenu} to="/admin/login">Admin</Link>
          )}
        </nav>
        <Link className="button button-small nav-book" to="/book">Book a fitting <ArrowRight size={15} /></Link>
      </div>
    </header>
  )
}

export default Header
