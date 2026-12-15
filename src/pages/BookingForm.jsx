import { useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { useEventStore } from '../context/EventStoreContext.jsx'
import { formatAmount, formatEventDate, formatPrice } from '../utils/formatters.js'

const initialValues = { fullName: '', email: '', phone: '', quantity: '' }

function validate(values, event) {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = 'Enter your full name.'
  if (!values.email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!values.phone) errors.phone = 'Enter your phone number.'
  else if (!/^\d{10}$/.test(values.phone)) errors.phone = 'Enter exactly 10 digits, using numbers only.'
  const quantity = Number(values.quantity)
  if (!values.quantity) errors.quantity = 'Choose at least 1 ticket.'
  else if (!Number.isInteger(quantity) || quantity < 1) errors.quantity = 'Ticket quantity must be at least 1.'
  else if (quantity > 6) errors.quantity = 'You can book up to 6 tickets.'
  else if (quantity > event.availableSeats) {
    const seatNoun = event.availableSeats === 1 ? 'seat is' : 'seats are'
    errors.quantity = `Only ${event.availableSeats} ${seatNoun} currently available.`
  }
  return errors
}

function MissingEvent() {
  return <div className="wishlist-page"><Navbar/><main className="wishlist-content"><section className="wishlist-panel"><h1>Event not found</h1><p className="wishlist-message">This event may no longer be available.</p><Link className="button button--primary" to="/#events">Back to Events</Link></section></main><Footer/></div>
}

export default function BookingForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { events, createBooking } = useEventStore()
  const event = events.find((item) => item.id === id)
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const inputRefs = useRef({})
  if (!event) return <MissingEvent />

  const quantity = Number(values.quantity)
  const total = Number.isInteger(quantity) && quantity > 0 ? event.price * quantity : 0

  function handleChange(eventChange) {
    const { name, value } = eventChange.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitError('')
  }

  function handleSubmit(eventSubmit) {
    eventSubmit.preventDefault()
    setSubmitError('')
    const nextErrors = validate(values, event)
    setErrors(nextErrors)
    const firstInvalidField = Object.keys(nextErrors)[0]
    if (firstInvalidField) {
      inputRefs.current[firstInvalidField]?.focus()
      return
    }

    const result = createBooking({
      eventId: event.id,
      customerName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone,
      quantity: Number(values.quantity),
    })
    if (result.error === 'seats') {
      const seatNoun = result.availableSeats === 1 ? 'seat is' : 'seats are'
      setErrors((current) => ({ ...current, quantity: `Only ${result.availableSeats} ${seatNoun} currently available.` }))
      return
    }
    if (result.error) {
      setSubmitError('We could not save this booking. Please check the event and try again.')
      return
    }
    navigate(`/booking-confirmation/${result.booking.bookingId}`)
  }

  return (
    <div id="top" className="booking-page">
      <Navbar />
      <main className="page-container booking-main">
        <Link className="back-link" to={`/events/${event.id}`}><span aria-hidden="true">←</span> Back to event details</Link>
        <div className="booking-heading"><p className="eyebrow eyebrow--dark">One step from a great day</p><h1>Book your tickets</h1><p>Enter your details to reserve your place.</p></div>
        <div className="booking-layout">
          <section className="booking-card" aria-labelledby="booking-form-heading">
            <h2 id="booking-form-heading">Your details</h2>
            <form noValidate onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="booking-name">Full Name</label>
                <input id="booking-name" ref={(element) => { inputRefs.current.fullName = element }} name="fullName" type="text" autoComplete="name" value={values.fullName} onChange={handleChange} aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? 'booking-name-error' : undefined}/>
                {errors.fullName && <p className="field-error" id="booking-name-error" role="alert">{errors.fullName}</p>}
              </div>
              <div className="form-field">
                <label htmlFor="booking-email">Email Address</label>
                <input id="booking-email" ref={(element) => { inputRefs.current.email = element }} name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'booking-email-error' : undefined}/>
                {errors.email && <p className="field-error" id="booking-email-error" role="alert">{errors.email}</p>}
              </div>
              <div className="form-field">
                <label htmlFor="booking-phone">Phone Number</label>
                <input id="booking-phone" ref={(element) => { inputRefs.current.phone = element }} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={values.phone} onChange={handleChange} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'booking-phone-error' : 'booking-phone-hint'}/>
                {errors.phone ? <p className="field-error" id="booking-phone-error" role="alert">{errors.phone}</p> : <p className="field-hint" id="booking-phone-hint">Enter 10 digits without spaces or symbols.</p>}
              </div>
              <div className="form-field">
                <label htmlFor="booking-quantity">Ticket Quantity</label>
                <input id="booking-quantity" ref={(element) => { inputRefs.current.quantity = element }} name="quantity" type="number" inputMode="numeric" min="1" max="6" step="1" value={values.quantity} onChange={handleChange} aria-invalid={Boolean(errors.quantity)} aria-describedby={errors.quantity ? 'booking-quantity-error' : 'booking-quantity-hint'}/>
                {errors.quantity ? <p className="field-error" id="booking-quantity-error" role="alert">{errors.quantity}</p> : <p className="field-hint" id="booking-quantity-hint">Up to 6 tickets. {event.availableSeats} currently available.</p>}
              </div>
              {event.availableSeats === 0 && <p className="booking-unavailable" role="status">No seats remain for this event, so booking is unavailable.</p>}
              {submitError && <p className="field-error booking-submit-error" role="alert">{submitError}</p>}
              <button className="button button--primary booking-submit" type="submit" disabled={event.availableSeats === 0}>Confirm sample booking <span aria-hidden="true">↗</span></button>
              <p className="booking-disclaimer">This is a sample booking for assessment purposes. No payment will be collected.</p>
            </form>
          </section>

          <aside className="booking-summary" aria-labelledby="booking-summary-heading">
            <p className="eyebrow eyebrow--dark">Your selection</p>
            <h2 id="booking-summary-heading">{event.title}</h2>
            <p className="booking-summary__meta">{formatEventDate(event.date)} <span aria-hidden="true">·</span> {event.city}</p>
            <div className="booking-summary__line"><span>Ticket price</span><strong>{formatPrice(event.price)}</strong></div>
            <div className="booking-summary__line"><span>Quantity</span><strong>{Number.isInteger(quantity) && quantity > 0 ? quantity : 0}</strong></div>
            <div className="booking-summary__total"><span>Total amount</span><strong>{formatAmount(total)}</strong></div>
            <p className="booking-summary__note">Total = ticket price × ticket quantity</p>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  )
}