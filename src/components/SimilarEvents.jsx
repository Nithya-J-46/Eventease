import { useState } from 'react'
import EventCollection from './EventCollection.jsx'

export default function SimilarEvents({ currentEvent, events }) {
  const [todayKey] = useState(() => {
    const today = new Date()
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  })
  const related = events.filter((event) => event.id !== currentEvent.id && event.date >= todayKey
    && (event.category === currentEvent.category || event.city === currentEvent.city))
    .sort((a, b) => {
      const scoreA = Number(a.category === currentEvent.category) + Number(a.city === currentEvent.city)
      const scoreB = Number(b.category === currentEvent.category) + Number(b.city === currentEvent.city)
      return scoreB - scoreA || a.date.localeCompare(b.date)
    }).slice(0, 3).map((event) => ({ event }))
  return <EventCollection id="similar-events" eyebrow="Keep exploring" title="Similar events" events={related} />
}
