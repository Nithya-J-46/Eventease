import { Link, useParams } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { useEventStore } from '../context/EventStoreContext.jsx'
import { formatAmount, formatEventDate } from '../utils/formatters.js'

function MissingConfirmation() {
  return <div id="top" className="wishlist-page"><Navbar/><main className="wishlist-content"><section className="wishlist-panel"><h1>Booking details unavailable</h1><p className="wishlist-message">We could not find a saved sample booking for this link.</p><Link className="button button--primary" to="/#events">View Events</Link></section></main><Footer/></div>
}

export default function BookingConfirmation() {
  const { bookingId } = useParams()
  const { bookings, events } = useEventStore()
  const booking = (Array.isArray(bookings) ? bookings : []).find((item) => item && item.bookingId === bookingId)
  const event = booking ? events.find((item) => item.id === booking.eventId) : null
  if (!booking || !event) return <MissingConfirmation />

  return (
    <div id="top" className="confirmation-page">
      <Navbar />
      <main className="page-container confirmation-main">
        <section className="confirmation-card" aria-labelledby="confirmation-heading">
          <span className="confirmation-icon" aria-hidden="true"><svg viewBox="0 0 48 48" focusable="false"><path d="m12 24 8 8 17-18" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
          <p className="eyebrow eyebrow--dark">Your plan is in place</p>
          <h1 id="confirmation-heading">Booking confirmed!</h1>
          <p className="confirmation-message">Your sample booking is confirmed. No payment has been processed.</p>
          <div className="confirmation-reference"><span>Booking ID</span><strong>{booking.bookingId}</strong></div>

          <div className="confirmation-details">
            <h2>Booking summary</h2>
            <dl>
              <div><dt>Customer</dt><dd>{booking.customerName}</dd></div>
              <div><dt>Email</dt><dd>{booking.email}</dd></div>
              <div><dt>Phone</dt><dd>{booking.phone}</dd></div>
              <div><dt>Event</dt><dd>{event.title}</dd></div>
              <div><dt>Event date</dt><dd><time dateTime={event.date}>{formatEventDate(event.date)}</time></dd></div>
              <div><dt>Tickets</dt><dd>{booking.quantity}</dd></div>
              <div className="confirmation-details__total"><dt>Total amount</dt><dd>{formatAmount(booking.totalAmount)}</dd></div>
            </dl>
          </div>

          <div className="confirmation-actions"><Link className="button button--secondary" to="/">Back to Home</Link><Link className="button button--primary" to={`/tickets/${booking.bookingId}`}>Open Digital Ticket <span aria-hidden="true">↗</span></Link></div>
        </section>
      </main>
      <Footer />
    </div>
  )
}