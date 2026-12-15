import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useEventStore } from '../context/EventStoreContext.jsx'
import { formatEventTime } from '../utils/formatters.js'
import { getNextUpcomingEvent, localDateFromKey } from '../utils/calendarDates.js'
import EventImage from './EventImage.jsx'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const CATEGORY_COLORS = {
  Music: '#c084fc', Technology: '#60a5fa', Sports: '#fb7185',
  'Arts & Culture': '#f0abfc', Art: '#f0abfc', Business: '#fbbf24',
  'Food & Drink': '#fb923c', Wellness: '#34d399', Outdoors: '#2dd4bf',
}

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function dateLabel(date, options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) {
  return new Intl.DateTimeFormat('en-IN', options).format(date)
}

function shiftMonth(date, amount) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1)
}

function monthCells(month) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const offset = first.getDay()
  return Array.from({ length: 42 }, (_, index) => new Date(month.getFullYear(), month.getMonth(), index - offset + 1))
}

export default function EventCalendar() {
  const { events } = useEventStore()
  const [today] = useState(() => new Date())
  const todayKey = dateKey(today)
  const nextUpcomingEvent = useMemo(() => getNextUpcomingEvent(events, todayKey), [events, todayKey])
  const initialSelectedDate = nextUpcomingEvent ? localDateFromKey(nextUpcomingEvent.date) ?? today : today
  const [selectedDate, setSelectedDate] = useState(() => initialSelectedDate)
  const [visibleMonth, setVisibleMonth] = useState(() => new Date(initialSelectedDate.getFullYear(), initialSelectedDate.getMonth(), 1))
  const selectedKey = dateKey(selectedDate)
  const cells = useMemo(() => monthCells(visibleMonth), [visibleMonth])
  const eventsByDate = useMemo(() => {
    const grouped = new Map()
    events.forEach((event) => grouped.set(event.date, [...(grouped.get(event.date) ?? []), event]))
    grouped.forEach((items) => items.sort((a, b) => a.time.localeCompare(b.time)))
    return grouped
  }, [events])
  const selectedEvents = eventsByDate.get(selectedKey) ?? []
  const currentMonthHasUpcomingEvents = events.some((event) => event.date >= todayKey
    && event.date.startsWith(`${visibleMonth.getFullYear()}-${String(visibleMonth.getMonth() + 1).padStart(2, '0')}`))

  function chooseDate(date) {
    setSelectedDate(date)
    setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1))
  }

  function navigateMonth(amount) {
    const nextMonth = shiftMonth(visibleMonth, amount)
    const day = Math.min(selectedDate.getDate(), new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 0).getDate())
    chooseDate(new Date(nextMonth.getFullYear(), nextMonth.getMonth(), day))
  }

  function handleDateKeyDown(event, date) {
    let nextDate
    if (event.key === 'ArrowLeft') nextDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1)
    else if (event.key === 'ArrowRight') nextDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1)
    else if (event.key === 'ArrowUp') nextDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 7)
    else if (event.key === 'ArrowDown') nextDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 7)
    else if (event.key === 'Home') nextDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay())
    else if (event.key === 'End') nextDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() + (6 - date.getDay()))
    else if (event.key === 'PageUp' || event.key === 'PageDown') {
      const direction = event.key === 'PageUp' ? -1 : 1
      const targetMonth = new Date(date.getFullYear(), date.getMonth() + direction, 1)
      const targetDay = Math.min(date.getDate(), new Date(targetMonth.getFullYear(), targetMonth.getMonth() + 1, 0).getDate())
      nextDate = new Date(targetMonth.getFullYear(), targetMonth.getMonth(), targetDay)
    }
    if (nextDate) {
      event.preventDefault()
      chooseDate(nextDate)
      requestAnimationFrame(() => document.querySelector(`[data-calendar-date="${dateKey(nextDate)}"]`)?.focus())
    }
  }

  function jumpToNextEvent() {
    if (!nextUpcomingEvent) return
    const nextDate = localDateFromKey(nextUpcomingEvent.date)
    if (!nextDate) return
    chooseDate(nextDate)
    requestAnimationFrame(() => document.querySelector(`[data-calendar-date="${dateKey(nextDate)}"]`)?.focus())
  }

  function goToToday() {
    chooseDate(today)
    requestAnimationFrame(() => document.querySelector(`[data-calendar-date="${todayKey}"]`)?.focus())
  }

  return (
    <section className="upcoming-calendar" id="upcoming-calendar" aria-labelledby="calendar-heading">
      <div className="page-container">
        <div className="calendar-intro">
          <div><p className="eyebrow eyebrow--dark">Make a little room for fun</p><h2 id="calendar-heading">Upcoming events<span>.</span></h2><p className="section-heading__description">Explore the calendar and find a date worth looking forward to.</p></div>
          <span className="calendar-intro__mark" aria-hidden="true">✳</span>
        </div>
        <div className="calendar-layout">
          <div className="calendar-panel">
            <div className="calendar-toolbar">
              <div className="calendar-month" aria-live="polite">{new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(visibleMonth)}</div>
              <div className="calendar-actions">
                <button className="calendar-today" type="button" onClick={goToToday}>Today</button>
                <button className="calendar-nav" type="button" aria-label="Previous month" onClick={() => navigateMonth(-1)}>‹</button>
                <button className="calendar-nav" type="button" aria-label="Next month" onClick={() => navigateMonth(1)}>›</button>
              </div>
            </div>
            {nextUpcomingEvent && !currentMonthHasUpcomingEvents && <button className="calendar-next-event" type="button" onClick={jumpToNextEvent} aria-label={`Jump to next event on ${dateLabel(localDateFromKey(nextUpcomingEvent.date), { day: 'numeric', month: 'long', year: 'numeric' })}`}>
              <span className="calendar-next-event__icon" aria-hidden="true">&#8599;</span><span><small>Next on the calendar</small><strong>Jump to next event &middot; {dateLabel(localDateFromKey(nextUpcomingEvent.date), { day: 'numeric', month: 'short' })}</strong></span>
            </button>}
            <div className="calendar-grid" role="grid" aria-labelledby="calendar-heading" aria-rowcount="7" aria-colcount="7">
              <div className="calendar-row" role="row">
                {WEEKDAYS.map((weekday) => <div className="calendar-weekday" role="columnheader" key={weekday}>{weekday}</div>)}
              </div>
              {Array.from({ length: 6 }, (_, weekIndex) => <div className="calendar-row" role="row" key={`week-${weekIndex}`}>
                {cells.slice(weekIndex * 7, weekIndex * 7 + 7).map((date) => {
                  const key = dateKey(date)
                  const inMonth = date.getMonth() === visibleMonth.getMonth()
                  const dayEvents = eventsByDate.get(key) ?? []
                  const categories = [...new Set(dayEvents.map((item) => item.category))]
                  const isToday = key === todayKey
                  const isSelected = key === selectedKey
                  const label = `${dateLabel(date)}${dayEvents.length ? `, ${dayEvents.length} ${dayEvents.length === 1 ? 'event' : 'events'}: ${dayEvents.map((item) => item.title).join(', ')}` : ', no events'}`
                  return <div className="calendar-cell" role="gridcell" key={key}>
                    {inMonth ? <button className={`calendar-date${isToday ? ' calendar-date--today' : ''}${isSelected ? ' calendar-date--selected' : ''}${dayEvents.length ? ' calendar-date--has-events' : ''}`} type="button" data-calendar-date={key} aria-label={label} aria-pressed={isSelected} tabIndex={isSelected ? 0 : -1} onClick={() => chooseDate(date)} onKeyDown={(event) => handleDateKeyDown(event, date)}>
                      <span className="calendar-date__number">{date.getDate()}</span>
                      {dayEvents.length > 0 && <span className="calendar-date__indicators" aria-hidden="true">{categories.slice(0, 3).map((category) => <i key={category} style={{ '--calendar-dot': CATEGORY_COLORS[category] ?? '#a78bfa' }} />)}{dayEvents.length > 3 && <small>+{dayEvents.length - 3}</small>}</span>}
                    </button> : <span className="calendar-date calendar-date--outside" aria-hidden="true">{date.getDate()}</span>}
                  </div>
                })}
              </div>)}
            </div>
            <div className="calendar-legend" aria-label="Calendar indicator legend"><span><i aria-hidden="true" /> Event scheduled</span><span>Dots use event categories</span></div>
          </div>
          <aside className="calendar-agenda" aria-labelledby="calendar-agenda-heading" aria-live="polite">
            <div className="calendar-agenda__heading"><p className="eyebrow eyebrow--dark">Your day, your way</p><h3 id="calendar-agenda-heading">{dateLabel(selectedDate, { weekday: 'long', day: 'numeric', month: 'long' })}</h3><p>{selectedEvents.length ? `${selectedEvents.length} ${selectedEvents.length === 1 ? 'event' : 'events'} scheduled` : 'A little breathing room.'}</p></div>
            {selectedEvents.length ? <div className="calendar-event-list">{selectedEvents.map((event) => <article className="calendar-event-card" key={event.id}>
              <EventImage src={event.image} alt={event.imageAlt} position={event.imagePosition} />
              <div className="calendar-event-card__content"><span className="calendar-event-card__category">{event.category}</span><h4>{event.title}</h4><p>{event.city}<span aria-hidden="true"> · </span>{formatEventTime(event.time)}</p><Link className="calendar-event-card__link" to={`/events/${event.id}`}>View Event <span aria-hidden="true">↗</span></Link></div>
            </article>)}</div> : <div className="calendar-empty"><span aria-hidden="true">✦</span><h4>No events on this day</h4><p>Pick a highlighted date to see what’s happening, or browse the full event list for more ideas.</p><a href="#events">Browse all events</a></div>}
          </aside>
        </div>
      </div>
    </section>
  )
}
