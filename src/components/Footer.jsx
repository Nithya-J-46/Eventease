import { Link } from 'react-router-dom'

const CURRENT_YEAR = new Date().getFullYear()

function FooterBrand() {
  return <Link className="brand brand--footer" to="/" aria-label="EventEase home"><span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" focusable="false"><path d="M16 4 27 10v12l-11 6L5 22V10l11-6Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M12 20V12l8 8v-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>Event<span className="brand__accent">Ease</span></span></Link>
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main page-container">
        <div className="site-footer__about">
          <FooterBrand />
          <p>Curated moments. Local stories. Your next favorite day out starts here.</p>
        </div>
        <div className="site-footer__links">
          <span className="site-footer__label">MAKE A PLAN</span>
          <nav className="footer-nav" aria-label="Footer navigation"><Link to="/#events">Discover events</Link><Link to="/wishlist">Your wishlist</Link></nav>
        </div>
        <a className="footer-back-top" href="#top"><span>Back to top</span><span className="footer-back-top__arrow" aria-hidden="true">↑</span></a>
      </div>
      <div className="site-footer__bottom page-container"><span>© {CURRENT_YEAR} EventEase</span><span className="footer-location"><span aria-hidden="true">✦</span> Thoughtfully made in India</span></div>
    </footer>
  )
}
