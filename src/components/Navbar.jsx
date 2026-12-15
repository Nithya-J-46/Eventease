import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useEventStore } from '../context/EventStoreContext.jsx'
import ThemeToggle from './ThemeToggle.jsx'

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" focusable="false"><path d="M16 4 27 10v12l-11 6L5 22V10l11-6Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M12 20V12l8 8v-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { favoriteIds } = useEventStore()
  const closeMenu = () => setMenuOpen(false)
  return (
    <header className="site-header">
      <div className="site-header__inner page-container">
        <Link className="brand" to="/" aria-label="EventEase home" onClick={closeMenu}><BrandMark/><span>Event<span className="brand__accent">Ease</span></span></Link>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}><span/><span/><span className="visually-hidden">Menu</span></button>
        <div className="site-header__right">
          <nav className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`} id="primary-navigation" aria-label="Primary navigation">
            <Link to="/#events" onClick={closeMenu}>Discover</Link>
            <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>
            <Link className="primary-nav__wishlist" to="/wishlist" onClick={closeMenu}>Wishlist{favoriteIds.length > 0 && <span className="nav-wishlist-count" aria-label={`${favoriteIds.length} saved`}>{favoriteIds.length}</span>}</Link>
            <Link className="primary-nav__cta" to="/#events" onClick={closeMenu}>Find an event <span aria-hidden="true">→</span></Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
