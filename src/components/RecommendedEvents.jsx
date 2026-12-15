import { Link } from 'react-router-dom'
import EventCollection from './EventCollection.jsx'
import EventCard from './EventCard.jsx'
import { useEventStore } from '../context/EventStoreContext.jsx'
import { INTEREST_OPTIONS, usePersonalization } from '../context/PersonalizationContext.jsx'

function todayKey() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export default function RecommendedEvents() {
  const { events } = useEventStore()
  const { interests, recentlyViewedIds } = usePersonalization()
  const options = interests.map((label) => INTEREST_OPTIONS.find((item) => item.label === label)).filter(Boolean)
  const upcoming = events.filter((event) => event.date >= todayKey() && !recentlyViewedIds.includes(event.id))
  const matched = upcoming.map((event) => {
    const option = options.find((item) => item.categories.includes(event.category))
    return option ? { event, reason: `Because you like ${option.label}` } : null
  }).filter(Boolean).slice(0, 4)

  if (!interests.length) {
    const fallback = [...events].filter((event) => event.date >= todayKey() && !recentlyViewedIds.includes(event.id))
      .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3).map((event) => ({ event }))
    return <section className="personalized-section" aria-labelledby="recommended-heading"><div className="page-container">
      <div className="personalized-heading"><div><p className="eyebrow eyebrow--dark">A good place to start</p><h2 id="recommended-heading">Recommended for you<span>.</span></h2><p className="section-heading__description">Choose your interests above for picks that feel more personal.</p></div></div>
      {fallback.length ? <div className="event-grid">{fallback.map(({ event }) => <div className="personalized-card" key={event.id}><EventCard event={event}/></div>)}</div> : <p className="personalized-empty">New events are on the way. <Link to="/#events">Browse all events</Link></p>}
    </div></section>
  }

  return matched.length
    ? <EventCollection id="recommended" eyebrow="Picked for you" title="Recommended for you" description="Experiences selected around the things you enjoy." events={matched} />
    : <section className="personalized-section"><div className="page-container personalized-empty"><h2>No upcoming matches yet.</h2><p>Your selected interests are saved. Browse the full event list to discover something new.</p><Link className="button button--primary" to="/#events">Browse all events</Link></div></section>
}

