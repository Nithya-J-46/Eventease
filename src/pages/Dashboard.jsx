import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { useEventStore } from '../context/EventStoreContext.jsx'
import { formatAmount, formatEventDate } from '../utils/formatters.js'
import { buildDashboardData } from '../utils/dashboardAnalytics.js'
import EventImage from '../components/EventImage.jsx'

function SummaryCard({ label, value, detail, icon, tone }) {
  return <article className={`dashboard-stat dashboard-stat--${tone}`}><div className="dashboard-stat__top"><span>{label}</span><span className="dashboard-stat__icon" aria-hidden="true">{icon}</span></div><strong>{value}</strong><p>{detail}</p></article>
}

function MonthlyChart({ data, field, type }) {
  const maximum = Math.max(1, ...data.map((item) => item[field]))
  const chartTitle = type === 'bookings' ? 'Booking activity by month' : 'Spending by month'
  return <div className="dashboard-chart-wrap"><svg className="dashboard-chart" viewBox="0 0 600 230" role="img" aria-label={chartTitle} preserveAspectRatio="none">
    {[0, 1, 2, 3].map((line) => <line key={line} x1="38" x2="590" y1={24 + line * 48} y2={24 + line * 48} className="dashboard-chart__gridline" />)}
    {data.map((item, index) => {
      const x = 58 + index * 90
      const height = item[field] ? Math.max(3, item[field] / maximum * 138) : 0
      const valueLabel = type === 'bookings' ? `${item.bookings} ${item.bookings === 1 ? 'booking' : 'bookings'}` : formatAmount(item.spending)
      return <g key={item.key}><rect className={`dashboard-chart__bar dashboard-chart__bar--${type}`} x={x} y={174 - height} width="42" height={height} rx="8"><title>{`${item.label}: ${valueLabel}`}</title></rect><text className="dashboard-chart__label" x={x + 21} y="203" textAnchor="middle">{item.label}</text></g>
    })}
  </svg><div className="dashboard-chart__legend"><span><i className={`dashboard-chart__swatch dashboard-chart__swatch--${type}`} />{type === 'bookings' ? 'Bookings placed' : 'Total spend'}</span><span>Past 6 months</span></div></div>
}

function AnalyticsPanel({ title, description, data, field, type }) {
  const hasRecords = data.some((item) => item[field] > 0)
  return <section className="dashboard-panel" aria-label={title}><div className="dashboard-panel__heading"><div><h3>{title}</h3><p>{description}</p></div></div>{hasRecords ? <MonthlyChart data={data} field={field} type={type} /> : <div className="dashboard-chart-empty">Monthly {type === 'bookings' ? 'activity' : 'spending'} will appear here after bookings are saved.</div>}</section>
}

export default function Dashboard() {
  const { bookings, events, favoriteIds } = useEventStore()
  const data = useMemo(() => buildDashboardData(bookings, events, favoriteIds), [bookings, events, favoriteIds])
  const mostBooked = data.categories[0]

  return <div id="top" className="dashboard-page"><Navbar/><main className="dashboard-main page-container">
    <header className="dashboard-header"><div><p className="eyebrow eyebrow--dark">Your EventEase</p><h1>Your dashboard<span>.</span></h1><p>Keep track of your plans, bookings, and saved events in one place.</p></div><Link className="button button--primary" to="/#events">Explore Events <span aria-hidden="true">↗</span></Link></header>
    <div className="dashboard-local-note" role="note"><span aria-hidden="true">◈</span> Your dashboard uses booking and wishlist data saved locally in this browser.</div>

    <section className="dashboard-stats" aria-label="Booking summary">
      <SummaryCard label="Total Bookings" value={data.validBookings.length} detail="Saved booking records" icon="▤" tone="violet"/>
      <SummaryCard label="Upcoming Events" value={data.upcoming.length} detail="From your bookings" icon="◷" tone="blue"/>
      <SummaryCard label="Total Spending" value={formatAmount(data.totalSpending)} detail="Across saved bookings" icon="₹" tone="amber"/>
      <SummaryCard label="Saved Events" value={data.savedCount} detail="In your wishlist" icon="♡" tone="rose"/>
    </section>

    <div className="dashboard-section-heading"><div><p className="eyebrow eyebrow--dark">The plans ahead</p><h2>Upcoming from your bookings</h2></div><span>{data.upcoming.length} {data.upcoming.length === 1 ? 'event' : 'events'}</span></div>
    {data.upcoming.length ? <section className="dashboard-upcoming" aria-label="Upcoming booked events">{data.upcoming.map((booking) => <article className="dashboard-upcoming-card" key={booking.bookingId}><EventImage src={booking.event.image} alt={booking.event.imageAlt} position={booking.event.imagePosition}/><div className="dashboard-upcoming-card__body"><span className="dashboard-category-pill">{booking.event.category}</span><h3>{booking.event.title}</h3><p><time dateTime={booking.event.date}>{formatEventDate(booking.event.date)}</time><span aria-hidden="true"> · </span>{booking.event.time}</p><p>{booking.event.venue}<span aria-hidden="true"> · </span>{booking.quantity} {booking.quantity === 1 ? 'ticket' : 'tickets'}</p><Link to={`/events/${booking.event.id}`}>View Details <span aria-hidden="true">↗</span></Link></div></article>)}</section> : <div className="dashboard-empty"><span aria-hidden="true">✦</span><div><h3>No upcoming bookings yet</h3><p>When you reserve a place at an event, it will appear here.</p></div><Link to="/#events">Explore events</Link></div>}

    <section className="dashboard-ticket-section" aria-labelledby="my-tickets-heading"><div className="dashboard-section-heading"><div><p className="eyebrow eyebrow--dark">Your sample passes</p><h2 id="my-tickets-heading">My Tickets</h2></div><span>{data.allBookings.length} {data.allBookings.length === 1 ? 'ticket' : 'tickets'}</span></div>{data.allBookings.length ? <div className="dashboard-ticket-list">{data.allBookings.map((booking) => { const upcomingTicket = booking.event.date >= `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`; return <article className="dashboard-ticket-row" key={booking.bookingId}><div className="dashboard-ticket-row__date"><strong>{new Intl.DateTimeFormat('en-IN', { day: '2-digit' }).format(new Date(`${booking.event.date}T12:00:00Z`))}</strong><span>{new Intl.DateTimeFormat('en-IN', { month: 'short' }).format(new Date(`${booking.event.date}T12:00:00Z`))}</span></div><div className="dashboard-ticket-row__info"><span className="dashboard-category-pill">{booking.event.category}</span><h3>{booking.event.title}</h3><p>{booking.bookingId}<span aria-hidden="true"> · </span>{booking.quantity} {booking.quantity === 1 ? 'ticket' : 'tickets'}</p></div><span className={`dashboard-ticket-status${upcomingTicket ? ' dashboard-ticket-status--upcoming' : ' dashboard-ticket-status--past'}`}>{upcomingTicket ? 'Upcoming' : 'Past'}</span><Link className="dashboard-ticket-open" to={`/tickets/${booking.bookingId}`}>Open ticket <span aria-hidden="true">↗</span></Link></article> })}</div> : <div className="dashboard-empty dashboard-empty--tickets"><span aria-hidden="true">▤</span><div><h3>No tickets yet</h3><p>Confirmed sample bookings will appear here with a digital ticket and QR reference.</p></div><Link to="/#events">Explore events</Link></div>}</section>
    <div className="dashboard-section-heading dashboard-section-heading--analytics"><div><p className="eyebrow eyebrow--dark">A look at your activity</p><h2>Booking analytics</h2></div></div>
    <div className="dashboard-analytics"><AnalyticsPanel title="Monthly booking activity" description="Bookings by the month they were created" data={data.months} field="bookings" type="bookings"/><AnalyticsPanel title="Spending trends" description="Recorded totals by booking month" data={data.months} field="spending" type="spending"/></div>

    <div className="dashboard-insights">
      <section className="dashboard-panel dashboard-category-panel"><div className="dashboard-panel__heading"><div><h3>Bookings by category</h3><p>Ticket quantities from your saved bookings</p></div></div>{data.categories.length ? <div className="dashboard-category-list">{data.categories.map((item) => <div className="dashboard-category-row" key={item.category}><div><span>{item.category}</span><strong>{item.tickets}</strong></div><span className="dashboard-category-track"><i style={{ width: `${item.tickets / data.categories[0].tickets * 100}%` }}/></span></div>)}</div> : <div className="dashboard-chart-empty">Category insights will appear after your first booking.</div>}</section>
      <section className="dashboard-panel dashboard-favorite-category"><p className="eyebrow eyebrow--dark">Your top category</p><span className="dashboard-favorite-category__icon" aria-hidden="true">✳</span><h3>{mostBooked?.category ?? 'Waiting for your first booking'}</h3><p>{mostBooked ? `${mostBooked.tickets} ${mostBooked.tickets === 1 ? 'ticket' : 'tickets'} booked in this category.` : 'Your most frequently booked category will show here.'}</p></section>
    </div>

    <section className="dashboard-history" id="booking-history" aria-labelledby="booking-history-heading"><div className="dashboard-section-heading"><div><p className="eyebrow eyebrow--dark">Your reservations</p><h2 id="booking-history-heading">Recent bookings</h2></div><span>Latest 6</span></div>{data.recent.length ? <div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th scope="col">Booking</th><th scope="col">Event</th><th scope="col">Event date</th><th scope="col">Tickets</th><th scope="col">Total</th></tr></thead><tbody>{data.recent.map((booking) => <tr key={booking.bookingId}><td><span className="dashboard-booking-id">{booking.bookingId}</span></td><td><Link to={`/events/${booking.event.id}`}>{booking.event.title}</Link></td><td><time dateTime={booking.event.date}>{formatEventDate(booking.event.date)}</time></td><td>{booking.quantity}</td><td>{formatAmount(Number.isFinite(Number(booking.totalAmount)) ? Number(booking.totalAmount) : booking.event.price * booking.quantity)}</td></tr>)}</tbody></table></div> : <div className="dashboard-empty dashboard-empty--history"><span aria-hidden="true">▤</span><div><h3>No booking records yet</h3><p>Your confirmed local bookings will appear here.</p></div></div>}</section>

    <section className="dashboard-quick-actions" aria-labelledby="dashboard-actions-heading"><div><p className="eyebrow eyebrow--dark">Make your next move</p><h2 id="dashboard-actions-heading">Quick actions</h2></div><div className="dashboard-action-list"><Link to="/#events"><span aria-hidden="true">✳</span><span><strong>Explore Events</strong><small>Find your next outing</small></span><b aria-hidden="true">↗</b></Link><Link to="/wishlist"><span aria-hidden="true">♡</span><span><strong>View Wishlist</strong><small>Revisit saved events</small></span><b aria-hidden="true">↗</b></Link><a href="#booking-history"><span aria-hidden="true">▤</span><span><strong>Booking History</strong><small>Review your reservations</small></span><b aria-hidden="true">↓</b></a></div></section>
  </main><Footer/></div>
}
