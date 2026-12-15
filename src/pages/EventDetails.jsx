import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import FavoriteButton from '../components/FavoriteButton.jsx'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { useEventStore } from '../context/EventStoreContext.jsx'
import { formatEventDate, formatEventTime, formatPrice } from '../utils/formatters.js'
import SimilarEvents from '../components/SimilarEvents.jsx'
import { usePersonalization } from '../context/PersonalizationContext.jsx'
import EventImage from '../components/EventImage.jsx'

function MissingEvent() {
  return <div className="wishlist-page"><Navbar/><main className="wishlist-content"><section className="wishlist-panel"><h1>Event not found</h1><p className="wishlist-message">This event may no longer be available.</p><Link className="button button--primary" to="/#events">Back to Events</Link></section></main><Footer/></div>
}

export default function EventDetails() {
  const { id } = useParams()
  const { events } = useEventStore()
  const { recordRecentlyViewed } = usePersonalization()
  const event = events.find((item) => item.id === id)
  const eventId = event?.id
  useEffect(() => {
    if (eventId) recordRecentlyViewed(eventId)
  }, [eventId, recordRecentlyViewed])
  if (!event) return <MissingEvent />

  return (
    <div id="top" className="detail-page">
      <Navbar />
      <main className="page-container detail-main">
        <Link className="back-link" to="/#events"><span aria-hidden="true">←</span> Back to Events</Link>
        <article className="event-detail" aria-labelledby="event-detail-title">
          <div className="event-detail__image"><EventImage src={event.image} alt={event.imageAlt} position={event.imagePosition} loading="eager" fetchPriority="high"/><span className="event-card__category">{event.category}</span></div>
          <div className="event-detail__body">
            <p className="eyebrow eyebrow--dark">Event details</p>
            <h1 id="event-detail-title">{event.title}</h1>
            <p className="event-detail__description">{event.description}</p>
            <dl className="event-detail__facts">
              <div><dt>Date</dt><dd><time dateTime={event.date}>{formatEventDate(event.date)}</time></dd></div>
              <div><dt>Time</dt><dd>{formatEventTime(event.time)}</dd></div>
              <div><dt>City</dt><dd>{event.city}</dd></div>
              <div><dt>Venue</dt><dd>{event.venue}</dd></div>
              <div><dt>Available seats</dt><dd>{event.availableSeats}</dd></div>
            </dl>
            <div className="event-detail__actions">
              <div className="event-detail__price"><span>Ticket price</span><strong className={event.price === 0 ? 'event-price--free' : ''}>{formatPrice(event.price)}{event.price > 0 && <small> / person</small>}</strong></div>
              <div className="event-detail__buttons"><FavoriteButton eventId={event.id} className="favorite-button--detail" showLabel/>{event.availableSeats === 0 ? <button className="button button--primary button--disabled" type="button" disabled>Book Now</button> : <Link className="button button--primary" to={`/events/${event.id}/book`}>Book Now <span aria-hidden="true">↗</span></Link>}</div>
            </div>
            {event.availableSeats === 0 && <p className="seat-notice" role="status">No seats remain for this event.</p>}
          </div>
        </article>
        <SimilarEvents currentEvent={event} events={events} />
      </main>
      <Footer />
    </div>
  )
}
