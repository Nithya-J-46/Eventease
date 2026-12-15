import test from 'node:test'
import assert from 'node:assert/strict'
import { getNextUpcomingEvent, localDateFromKey } from '../src/utils/calendarDates.js'

const events = [
  { id: 'later', date: '2027-03-05', time: '18:00' },
  { id: 'past', date: '2026-12-12', time: '18:00' },
  { id: 'invalid', date: '2027-02-30', time: '09:00' },
  { id: 'soon-late', date: '2027-01-24', time: '20:00' },
  { id: 'soon-first', date: '2027-01-24', time: '18:30' },
]

test('calendar chooses the nearest upcoming event and earliest same-day time', () => {
  assert.equal(getNextUpcomingEvent(events, '2026-12-13').id, 'soon-first')
  assert.equal(getNextUpcomingEvent(events, '2027-02-01').id, 'later')
})

test('calendar date parsing rejects impossible and malformed dates', () => {
  assert.equal(localDateFromKey('2027-02-30'), null)
  assert.equal(localDateFromKey('next-week'), null)
  assert.equal(localDateFromKey('2027-02-28').getDate(), 28)
  assert.equal(getNextUpcomingEvent([], '2027-01-01'), null)
})
