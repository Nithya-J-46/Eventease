import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import eventsData from '../data/events.js'

const EventStoreContext = createContext(null)
const STORAGE_KEYS = {
  favorites: 'eventease-favorite-ids',
  seats: 'eventease-available-seats',
  bookings: 'eventease-bookings',
}

function readStorage(key, fallback) {
  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function isStoredBooking(booking) {
  return Boolean(booking && typeof booking === 'object'
    && typeof booking.bookingId === 'string' && booking.bookingId.length > 0
    && typeof booking.eventId === 'string' && eventsData.some((event) => event.id === booking.eventId)
    && Number.isInteger(booking.quantity) && booking.quantity > 0)
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Keep the current session usable when browser storage is unavailable.
  }
}

function createBookingId() {
  const uniquePart = globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 10)
  return `EE-${Date.now().toString(36).toUpperCase()}-${uniquePart.slice(0, 8).toUpperCase()}`
}

export function EventStoreProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.favorites, [])
    return Array.isArray(saved) ? saved.filter((id) => eventsData.some((event) => event.id === id)) : []
  })
  const [seatOverrides, setSeatOverrides] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.seats, {})
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {}
  })
  const [bookings, setBookings] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.bookings, [])
    return Array.isArray(saved) ? saved.filter(isStoredBooking) : []
  })

  const events = useMemo(() => eventsData.map((event) => ({
    ...event,
    availableSeats: Number.isInteger(seatOverrides[event.id])
      ? Math.max(0, seatOverrides[event.id])
      : event.availableSeats,
  })), [seatOverrides])

  useEffect(() => writeStorage(STORAGE_KEYS.favorites, favoriteIds), [favoriteIds])
  useEffect(() => writeStorage(STORAGE_KEYS.seats, seatOverrides), [seatOverrides])
  useEffect(() => writeStorage(STORAGE_KEYS.bookings, bookings), [bookings])

  const toggleFavorite = useCallback((eventId) => {
    setFavoriteIds((current) => current.includes(eventId)
      ? current.filter((id) => id !== eventId)
      : [...current, eventId])
  }, [])

  const createBooking = useCallback(({ eventId, customerName, email, phone, quantity }) => {
    const event = events.find((item) => item.id === eventId)
    if (!event) return { error: 'event' }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 6) return { error: 'quantity' }
    if (quantity > event.availableSeats) return { error: 'seats', availableSeats: event.availableSeats }

    const booking = {
      bookingId: createBookingId(),
      eventId,
      customerName,
      email,
      phone,
      quantity,
      totalAmount: event.price * quantity,
      createdAt: new Date().toISOString(),
    }
    const nextSeatOverrides = { ...seatOverrides, [eventId]: event.availableSeats - quantity }
    const nextBookings = [...bookings, booking]

    writeStorage(STORAGE_KEYS.seats, nextSeatOverrides)
    writeStorage(STORAGE_KEYS.bookings, nextBookings)
    setSeatOverrides(nextSeatOverrides)
    setBookings(nextBookings)
    return { booking }
  }, [bookings, events, seatOverrides])

  const value = useMemo(() => ({
    events,
    favoriteIds,
    favoriteEvents: events.filter((event) => favoriteIds.includes(event.id)),
    toggleFavorite,
    isFavorite: (eventId) => favoriteIds.includes(eventId),
    bookings,
    createBooking,
  }), [events, favoriteIds, toggleFavorite, bookings, createBooking])

  return <EventStoreContext.Provider value={value}>{children}</EventStoreContext.Provider>
}

export function useEventStore() {
  const context = useContext(EventStoreContext)
  if (!context) throw new Error('useEventStore must be used within an EventStoreProvider')
  return context
}