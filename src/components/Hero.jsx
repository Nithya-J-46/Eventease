import { Link } from 'react-router-dom'
import { useEventStore } from '../context/EventStoreContext.jsx'
import { formatEventDate } from '../utils/formatters.js'
import editorialHero from '../assets/images/eventease-editorial-hero.jpg'
import EventImage from './EventImage.jsx'

const FEATURED_CATEGORIES = ['Music', 'Technology', 'Food & Drink']
const FLOATING_LABELS = [
  { text: 'Trending this week', className: 'hero-float-label--trend' },
  { text: 'Your next favourite experience', className: 'hero-float-label--favourite' },
  { text: 'Worth going out for', className: 'hero-float-label--worth' },
]

function getFeaturedEvents(events) {
  return FEATURED_CATEGORIES.map((category) => events.find((event) => event.category === category)).filter(Boolean)
}

export default function Hero() {
  const { events } = useEventStore()
  const featuredEvents = getFeaturedEvents(events)
  return (
    <section className="hero hero--editorial" aria-labelledby="hero-heading">
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />
      <div className="hero__inner hero-editorial__inner page-container">
        <div className="hero__copy hero-editorial__copy">
          <p className="eyebrow"><span className="eyebrow__spark" aria-hidden="true">✦</span> Find your next story</p>
          <h1 id="hero-heading">Your next <em>unforgettable</em> moment starts here.</h1>
          <p className="hero__description">Discover extraordinary experiences, explore hidden gems and find events worth stepping out for.</p>
          <div className="hero-editorial__actions">
            <a className="button button--primary" href="#events">Explore Events <span aria-hidden="true">↗</span></a>
            <a className="button button--calendar" href="#upcoming-calendar">Explore Calendar <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-editorial__note"><span aria-hidden="true">✦</span><span>Thoughtful plans, closer to home</span></div>
        </div>
        <div className="hero-showcase" aria-label="A selection of local experiences">
          <figure className="hero-showcase__cover"><img src={editorialHero} alt="A singer performing for an audience in a warmly lit local venue" fetchPriority="high"/><figcaption><span>AFTER HOURS</span><strong>A night to remember</strong><small>Discover the moments that make a city.</small></figcaption></figure>
          {featuredEvents.map((event) => {
            const kind = event.category === 'Technology' ? 'tech' : event.category === 'Food & Drink' ? 'food' : 'music'
            return (
              <Link className={`hero-event-card hero-event-card--${kind}`} to={`/events/${event.id}`} key={event.id} aria-label={`${event.category}: ${event.title}, ${event.city}`}>
                <EventImage src={event.image} alt="" position={event.imagePosition} />
                <span className="hero-event-card__shade" aria-hidden="true" />
                <span className="hero-event-card__category">{event.category}</span>
                <span className="hero-event-card__details"><strong>{event.title}</strong><small>{event.city} <span aria-hidden="true">·</span> {formatEventDate(event.date)}</small></span>
                <span className="hero-event-card__arrow" aria-hidden="true">↗</span>
              </Link>
            )
          })}
          {FLOATING_LABELS.map(({ text, className }) => <span className={`hero-float-label ${className}`} key={text}><i aria-hidden="true" />{text}</span>)}
          <span className="hero-showcase__halo" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
