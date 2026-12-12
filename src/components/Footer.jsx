import { Link } from 'react-router-dom'

function FooterBrand() {
  return <Link className="brand brand--footer" to="/" aria-label="EventEase home"><span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" focusable="false"><path d="M16 4 27 10v12l-11 6L5 22V10l11-6Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M12 20V12l8 8v-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>Event<span className="brand__accent">Ease</span></span></Link>
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main page-container">
        <div className="site-footer__about"><FooterBrand/><p>Making it easier to find the moments you will remember.</p></div>
        <nav className="footer-nav" aria-label="Footer navigation"><Link to="/#events">Events</Link><Link to="/wishlist">Wishlist</Link></nav>
        <a className="footer-back-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
      <div className="site-footer__bottom page-container"><span>© {new Date().getFullYear()} EventEase. Made for good days out.</span><span className="footer-location"><span aria-hidden="true">●</span> Made with care in India</span></div>
    </footer>
  )
}