import EventCard from './EventCard.jsx'

export default function EventCollection({ eyebrow, title, description, events, emptyMessage, note, id, className = '', horizontal = false }) {
  if (!events.length && !emptyMessage) return null
  return (
    <section className={`personalized-section ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className="page-container">
        <div className="personalized-heading">
          <div><p className="eyebrow eyebrow--dark">{eyebrow}</p><h2 id={`${id}-heading`}>{title}<span>.</span></h2>{description && <p className="section-heading__description">{description}</p>}</div>
          {note && <p className="personalized-note">{note}</p>}
        </div>
        {events.length ? <div className="event-grid" role={horizontal ? 'region' : undefined} aria-label={horizontal ? `${title} events` : undefined} tabIndex={horizontal ? 0 : undefined}>{events.map(({ event, reason }) => (
          <div className="personalized-card" key={event.id}>
            {reason && <p className="recommendation-reason">{reason}</p>}
            <EventCard event={event} />
          </div>
        ))}</div> : <div className="personalized-empty recently-viewed-empty" role="status"><span aria-hidden="true">&#9675;</span><p>{emptyMessage}</p></div>}
      </div>
    </section>
  )
}
