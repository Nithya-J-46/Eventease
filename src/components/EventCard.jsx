import { Link } from 'react-router-dom'
import FavoriteButton from './FavoriteButton.jsx'
import { formatEventDate, formatPrice } from '../utils/formatters.js'

export default function EventCard({ event }) {
  return (
    <article className="event-card" aria-labelledby={`event-${event.id}`}>
      <FavoriteButton eventId={event.id} className="favorite-button--card"/>
      <Link className="event-card__link" to={`/events/${event.id}`}>
        <div className="event-card__image-wrap">
          <img className="event-card__image" src={event.image} alt={event.imageAlt} loading="lazy"/>
          <span className="event-card__category">{event.category}</span>
        </div>
        <div className="event-card__content">
          <h3 id={`event-${event.id}`}>{event.title}</h3>
          <div className="event-card__meta">
            <span className="event-card__meta-item"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="5" width="14" height="12" rx="2"/><path d="M6 3v4M14 3v4M3 9h14"/></svg><time dateTime={event.date}>{formatEventDate(event.date)}</time></span>
            <span className="event-card__meta-item"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 8c0 4.2-6 9-6 9S4 12.2 4 8a6 6 0 1 1 12 0Z"/><circle cx="10" cy="8" r="2"/></svg>{event.city}</span>
          </div>
          <div className="event-card__bottom"><span className={`event-price${event.price === 0 ? ' event-price--free' : ''}`}>{formatPrice(event.price)}{event.price > 0 && <small> / person</small>}</span><span className="event-card__venue">{event.venue}</span></div>
        </div>
      </Link>
    </article>
  )
}