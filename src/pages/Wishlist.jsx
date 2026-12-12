import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard.jsx'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { useEventStore } from '../context/EventStoreContext.jsx'

export default function Wishlist() {
  const { favoriteEvents } = useEventStore()
  return (
    <div id="top" className="wishlist-page">
      <Navbar />
      <main className="wishlist-content">
        {favoriteEvents.length > 0 ? (
          <section className="wishlist-list page-container" aria-labelledby="wishlist-heading">
            <div className="section-heading"><div><p className="eyebrow eyebrow--dark">Saved for later</p><h1 id="wishlist-heading">Your Wishlist</h1><p className="section-heading__description">Your favourite events, all in one place.</p></div><span className="event-count">{favoriteEvents.length} saved {favoriteEvents.length === 1 ? 'event' : 'events'}</span></div>
            <div className="event-grid">{favoriteEvents.map((event) => <EventCard key={event.id} event={event}/>)}</div>
          </section>
        ) : (
          <section className="wishlist-panel" aria-labelledby="wishlist-heading">
            <span className="wishlist-icon" aria-hidden="true"><svg viewBox="0 0 48 48" focusable="false"><path d="M24 39s-16-9.6-16-21a9 9 0 0 1 16-5.8A9 9 0 0 1 40 18c0 11.4-16 21-16 21Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
            <p className="eyebrow eyebrow--dark">Keep the good plans close</p>
            <h1 id="wishlist-heading">Your Wishlist</h1>
            <p className="wishlist-message">Your favourite events will appear here.</p>
            <Link className="button button--primary" to="/#events">Explore events <span aria-hidden="true">↗</span></Link>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}