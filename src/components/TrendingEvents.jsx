import { useState } from 'react'
import EventCollection from './EventCollection.jsx'
import { useEventStore } from '../context/EventStoreContext.jsx'

// Deterministic editorial sample ranking for this local demo; it is not based
// on attendance, popularity, conversion, or booking statistics.
const SAMPLE_EDITORIAL_ORDER = ['chennai-marina-lights', 'hyderabad-deccan-flavours', 'bengaluru-jazz-afterhours']

export default function TrendingEvents() {
  const { events } = useEventStore()
  const [todayKey] = useState(() => {
    const today = new Date()
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  })
  const ranked = SAMPLE_EDITORIAL_ORDER.map((id) => events.find((event) => event.id === id))
    .filter((event) => event && event.date >= todayKey).map((event) => ({ event }))
  return <EventCollection id="trending" eyebrow="Worth a look" title="Trending events" events={ranked} note="Sample editorial order · not live popularity data." />
}
