import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useEventStore } from '../context/EventStoreContext.jsx'

function safeDecode(segment) {
  try { return decodeURIComponent(segment) } catch { return segment }
}

function setMeta(selector, attribute, key, content) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.append(tag)
  }
  tag.setAttribute('content', content)
}

export default function PageMetadata() {
  const { pathname } = useLocation()
  const { bookings, events } = useEventStore()

  useEffect(() => {
    const segments = pathname.split('/').filter(Boolean).map(safeDecode)
    const event = segments[0] === 'events' ? events.find((item) => item.id === segments[1]) : null
    const booking = segments[0] === 'booking-confirmation'
      ? (Array.isArray(bookings) ? bookings : []).find((item) => item && item.bookingId === segments[1])
      : null
    const bookedEvent = booking ? events.find((item) => item.id === booking.eventId) : null
    const ticketBooking = segments[0] === 'tickets'
      ? (Array.isArray(bookings) ? bookings : []).find((item) => item && item.bookingId === segments[1])
      : null
    const ticketEvent = ticketBooking ? events.find((item) => item.id === ticketBooking.eventId) : null

    let title = 'Discover Events Near You'
    let description = 'Discover curated local events, save your favourites, and make sample bookings with EventEase.'
    if (pathname === '/wishlist') title = 'Your Wishlist'
    else if (pathname === '/dashboard') title = 'Your Dashboard'
    else if (event && segments.length === 2) {
      title = event.title
      description = event.description
    } else if (event && segments[2] === 'book') {
      title = `Book tickets for ${event.title}`
      description = `Review event details and make a sample booking for ${event.title}. No payment is collected.`
    } else if (bookedEvent) {
      title = 'Booking Confirmed'
      description = `Your sample booking for ${bookedEvent.title} is confirmed. No payment was processed.`
    } else if (ticketEvent) {
      title = `Digital Ticket for ${ticketEvent.title}`
      description = 'View or print your EventEase sample ticket. This ticket does not validate entry.'
    } else if (segments.length > 0 && !event && !booking && !ticketBooking) {
      title = 'Page Not Found'
      description = 'The page you requested could not be found. Browse the EventEase event collection instead.'
    }

    const fullTitle = `${title} | EventEase`
    document.title = fullTitle
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary')
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
  }, [pathname, bookings, events])

  return null
}
