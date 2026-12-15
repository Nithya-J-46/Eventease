import { Link } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'

export default function NotFound() {
  return <div id="top" className="not-found-page"><Navbar/><main className="not-found-main page-container"><section className="not-found-card" aria-labelledby="not-found-heading"><p className="eyebrow eyebrow--dark">Lost in the city?</p><h1 id="not-found-heading">This page isn’t on the map<span>.</span></h1><p>That address doesn’t match an EventEase page. Head back to discover local events.</p><Link className="button button--primary" to="/#events">Explore events <span aria-hidden="true">↗</span></Link></section></main><Footer/></div>
}
