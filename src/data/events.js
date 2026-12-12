import eventRecords from './events.json'

const imagesByFilename = import.meta.glob('../assets/images/*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
})

const events = eventRecords.map((event) => {
  const image = imagesByFilename[`../assets/images/${event.image}`]
  if (!image) throw new Error(`Event image not found for "${event.title}": ${event.image}`)
  return { ...event, image }
})

export default events