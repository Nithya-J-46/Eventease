import eventRecords from './events.json'

const events = eventRecords.map((event) => ({
  ...event,
  image: '/images/' + event.image,
}))

export default events
