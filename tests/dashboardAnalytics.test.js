import test from 'node:test'
import assert from 'node:assert/strict'
import { buildDashboardData } from '../src/utils/dashboardAnalytics.js'

const events = [
  { id: 'tech', title: 'Tech Summit', category: 'Technology', date: '2027-02-20', time: '09:00', price: 100, venue: 'Hall A' },
  { id: 'music-past', title: 'Jazz Night', category: 'Music', date: '2027-02-01', time: '20:00', price: 50, venue: 'Club B' },
  { id: 'music-future', title: 'Live Music', category: 'Music', date: '2027-03-01', time: '18:00', price: 150, venue: 'Park C' },
]
const bookings = [
  { bookingId: 'B-1', eventId: 'tech', quantity: 2, totalAmount: 200, createdAt: '2027-01-10T12:00:00.000Z' },
  { bookingId: 'B-2', eventId: 'music-past', quantity: 1, totalAmount: 50, createdAt: '2027-02-05T12:00:00.000Z' },
  { bookingId: 'B-3', eventId: 'music-future', quantity: 3, totalAmount: 450, createdAt: '2027-02-06T12:00:00.000Z' },
  { bookingId: 'B-4', eventId: 'tech', quantity: 1, totalAmount: 100, createdAt: '2027-02-07T12:00:00.000Z' },
]
const today = new Date(2027, 1, 10, 12)

test('empty local data produces zero totals and empty analytics', () => {
  const result = buildDashboardData([], events, [], today)
  assert.equal(result.validBookings.length, 0)
  assert.equal(result.totalSpending, 0)
  assert.equal(result.upcoming.length, 0)
  assert.equal(result.recent.length, 0)
  assert.equal(result.categories.length, 0)
  assert.equal(result.months.length, 6)
  assert.equal(result.months.reduce((sum, month) => sum + month.bookings, 0), 0)
})

test('booking totals and upcoming event association use saved records', () => {
  const result = buildDashboardData(bookings, events, ['tech', 'music-past'], today)
  assert.equal(result.validBookings.length, 4)
  assert.equal(result.totalSpending, 800)
  assert.equal(result.savedCount, 2)
  assert.deepEqual(result.upcoming.map((booking) => booking.event.id), ['tech', 'music-future'])
  assert.equal(result.upcoming[0].quantity, 3)
  assert.equal(result.upcoming[0].event.venue, 'Hall A')
})

test('monthly booking and spending analytics group by booking creation month', () => {
  const result = buildDashboardData(bookings, events, [], today)
  const january = result.months.find((month) => month.key === '2027-01')
  const february = result.months.find((month) => month.key === '2027-02')
  assert.deepEqual({ bookings: january.bookings, spending: january.spending }, { bookings: 1, spending: 200 })
  assert.deepEqual({ bookings: february.bookings, spending: february.spending }, { bookings: 3, spending: 600 })
})

test('category analytics count ticket quantities and rank most booked category first', () => {
  const result = buildDashboardData(bookings, events, [], today)
  assert.deepEqual(result.categories, [{ category: 'Music', tickets: 4 }, { category: 'Technology', tickets: 3 }])
})

test('invalid and unrelated stored records are ignored safely', () => {
  const result = buildDashboardData([...bookings, null, { bookingId: 'BAD', eventId: 'missing', quantity: 4 }], events, null, today)
  assert.equal(result.validBookings.length, 4)
  assert.equal(result.savedCount, 0)
})
