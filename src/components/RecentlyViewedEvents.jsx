import EventCollection from './EventCollection.jsx'
import { usePersonalization } from '../context/PersonalizationContext.jsx'

export default function RecentlyViewedEvents() {
  const { recentlyViewedEvents } = usePersonalization()
  return <EventCollection id="recently-viewed" className="recently-viewed-section" horizontal eyebrow="Pick up where you left off" title="Recently viewed" description={recentlyViewedEvents.length ? 'Your recent discoveries, ready when you are.' : 'Events you open will appear here so you can pick up where you left off.'} emptyMessage="Nothing here just yet. Explore an event to start your recently viewed list." events={recentlyViewedEvents.map((event) => ({ event }))} />
}
