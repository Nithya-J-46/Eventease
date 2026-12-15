import eventRecords from './events.json'

const events = eventRecords.map((event) => ({
  ...event,
  image: `${import.meta.env.BASE_URL}images/${event.image}`,
}))

export default events
