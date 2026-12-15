import { Link } from 'react-router-dom'
import FavoriteButton from './FavoriteButton.jsx'
import { formatEventDate, formatPrice } from '../utils/formatters.js'
import EventImage from './EventImage.jsx'

export default function EventCard({ event }) {
  return (
    <article className="event-card" aria-labelledby={`event-${event.id}`}>
      <Link className="event-card__link" to={`/events/${event.id}`}>
        <div className="event-card__image-wrap">
          <EventImage className="event-card__image" src={event.image} alt={event.imageAlt} position={event.imagePosition} />
          <span className="event-card__image-shade" aria-hidden="true" />
          <span className="event-card__category">{event.category}</span>
          <span className="event-card__image-date">{formatEventDate(event.date)}</span>
        </div>
        <div className="event-card__content">
          <div className="event-card__title-row">
            <h3 id={`event-${event.id}`}>{event.title}</h3>
            <span className="event-card__arrow" aria-hidden="true">↗</span>
          </div>
          <div className="event-card__meta">
            <span className="event-card__meta-item"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 8c0 4.2-6 9-6 9S4 12.2 4 8a6 6 0 1 1 12 0Z"/><circle cx="10" cy="8" r="2"/></svg>{event.city}<span aria-hidden="true">·</span>{event.venue}</span>
          </div>
          <div className="event-card__bottom">
            <span className="event-price"><small>{event.price === 0 ? 'ENTRY' : 'FROM'}</small>{formatPrice(event.price)}{event.price > 0 && <span className="event-price__unit"> / person</span>}</span>
            <span className="event-card__availability">{event.availableSeats > 0 ? 'Tickets available' : 'Sold out'}</span>
          </div>
        </div>
      </Link>
      <FavoriteButton eventId={event.id} className="favorite-button--card" />
    </article>
  )
}
