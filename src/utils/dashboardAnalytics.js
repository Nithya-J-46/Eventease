function localDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function buildDashboardData(bookings, events, favoriteIds, today = new Date()) {
  const eventsById = new Map(events.map((event) => [event.id, event]))
  const validBookings = (Array.isArray(bookings) ? bookings : []).filter((booking) =>
    booking && typeof booking === 'object'
    && typeof booking.bookingId === 'string'
    && eventsById.has(booking.eventId)
    && Number.isInteger(booking.quantity) && booking.quantity > 0,
  ).map((booking) => ({ ...booking, event: eventsById.get(booking.eventId) }))

  const totalSpending = validBookings.reduce((sum, booking) => {
    const amount = Number(booking.totalAmount)
    return sum + (Number.isFinite(amount) && amount >= 0 ? amount : booking.event.price * booking.quantity)
  }, 0)
  const upcomingByEvent = new Map()
  validBookings.filter((booking) => booking.event.date >= localDateKey(today))
    .sort((a, b) => a.event.date.localeCompare(b.event.date) || a.event.time.localeCompare(b.event.time))
    .forEach((booking) => {
      const existing = upcomingByEvent.get(booking.event.id)
      if (existing) {
        existing.quantity += booking.quantity
        existing.bookingIds.push(booking.bookingId)
      } else {
        upcomingByEvent.set(booking.event.id, { ...booking, bookingIds: [booking.bookingId] })
      }
    })
  const upcoming = [...upcomingByEvent.values()]
  const recent = [...validBookings].sort((a, b) => {
    const dateA = Date.parse(a.createdAt) || 0
    const dateB = Date.parse(b.createdAt) || 0
    return dateB - dateA
  }).slice(0, 6)

  const allBookings = [...validBookings].sort((a, b) => {
    const dateA = Date.parse(a.createdAt) || 0
    const dateB = Date.parse(b.createdAt) || 0
    return dateB - dateA
  })
  const monthStart = new Date(today.getFullYear(), today.getMonth() - 5, 1)
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(monthStart.getFullYear(), monthStart.getMonth() + index, 1)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    return { key, label: new Intl.DateTimeFormat('en-IN', { month: 'short' }).format(date), bookings: 0, spending: 0 }
  })
  const monthIndex = new Map(months.map((month, index) => [month.key, index]))
  validBookings.forEach((booking) => {
    const createdAt = Date.parse(booking.createdAt)
    if (!Number.isFinite(createdAt)) return
    const created = new Date(createdAt)
    const key = `${created.getFullYear()}-${String(created.getMonth() + 1).padStart(2, '0')}`
    const index = monthIndex.get(key)
    if (index === undefined) return
    months[index].bookings += 1
    const amount = Number(booking.totalAmount)
    months[index].spending += Number.isFinite(amount) && amount >= 0 ? amount : booking.event.price * booking.quantity
  })

  const categoryCounts = new Map()
  validBookings.forEach((booking) => categoryCounts.set(booking.event.category, (categoryCounts.get(booking.event.category) ?? 0) + booking.quantity))
  const categories = [...categoryCounts].map(([category, tickets]) => ({ category, tickets }))
    .sort((a, b) => b.tickets - a.tickets || a.category.localeCompare(b.category))

  return { validBookings, totalSpending, upcoming, recent, allBookings, months, categories, savedCount: Array.isArray(favoriteIds) ? favoriteIds.length : 0 }
}
