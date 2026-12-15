import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { useEventStore } from '../context/EventStoreContext.jsx'
import { formatAmount, formatEventDate, formatEventTime } from '../utils/formatters.js'
import { createTicketReference } from '../utils/ticketReference.js'

function isUpcoming(event) {
  const now = new Date()
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  return event.date >= today
}

function MissingTicket() {
  return <div className="wishlist-page"><Navbar/><main className="wishlist-content"><section className="wishlist-panel"><h1>Ticket unavailable</h1><p className="wishlist-message">We could not find a saved booking for this ticket.</p><Link className="button button--primary" to="/dashboard">Go to dashboard</Link></section></main><Footer/></div>
}

export default function DigitalTicket() {
  const { bookingId } = useParams()
  const { bookings, events } = useEventStore()
  const [message, setMessage] = useState('')
  const ticketRef = useRef(null)
  const booking = (Array.isArray(bookings) ? bookings : []).find((item) => item && item.bookingId === bookingId)
  const event = booking ? events.find((item) => item.id === booking.eventId) : null
  if (!booking || !event) return <MissingTicket />
  const upcoming = isUpcoming(event)
  const qrReference = createTicketReference(booking.bookingId)

  function downloadTicket() {
    try {
      const ticketMarkup = ticketRef.current?.outerHTML
      const qrMarkup = ticketRef.current?.querySelector('svg')?.outerHTML
      if (!ticketMarkup || !qrMarkup) throw new Error('Ticket content is not ready.')
      const standaloneQr = qrMarkup.includes('xmlns=') ? qrMarkup : qrMarkup.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
      const standaloneMarkup = ticketMarkup.replace(qrMarkup, standaloneQr)
      const documentMarkup = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EventEase ticket ${booking.bookingId}</title><style>body{margin:0;padding:32px;background:#f3f0f8;font-family:Arial,sans-serif;color:#211b2a}.ticket-card{display:grid;grid-template-columns:1fr 220px;max-width:760px;margin:24px auto;background:#fff;border:1px solid #ded6eb;border-radius:22px;overflow:hidden;box-shadow:0 18px 50px #211b2a1c}.ticket-card__main{padding:34px}.ticket-card__qr{display:grid;align-content:center;justify-items:center;gap:12px;padding:24px;background:#f4f0fb;border-left:1px dashed #b9a9d5}.ticket-card__qr svg{width:176px;height:176px}.ticket-card__eyebrow{color:#6542c2;font-size:11px;font-weight:bold;letter-spacing:.12em;text-transform:uppercase}.ticket-card h2{margin:10px 0 20px;font-size:28px}.ticket-card__booking{display:grid;gap:5px;margin-bottom:22px}.ticket-card__booking span,.ticket-card dt{color:#777084;font-size:10px;text-transform:uppercase}.ticket-card__booking strong,.ticket-card dd{font-size:13px;font-weight:bold}.ticket-card dl{display:grid;grid-template-columns:1fr 1fr;gap:16px}.ticket-card dd{margin:5px 0 0}.ticket-status{display:inline-block;margin-top:22px;padding:8px 11px;color:#5637a4;background:#eee8fa;border-radius:99px;font-size:11px;font-weight:bold}.ticket-card__notice{margin-top:20px;color:#655d70;font-size:11px;line-height:1.5}.ticket-card__qr small{color:#655d70;font-size:10px;text-align:center}@media(max-width:620px){body{padding:12px}.ticket-card{grid-template-columns:1fr}.ticket-card__qr{border-top:1px dashed #b9a9d5;border-left:0}.ticket-card__main{padding:24px}}@media print{body{padding:0;background:#fff}.ticket-card{max-width:none;margin:0;box-shadow:none;break-inside:avoid}}</style></head><body>${standaloneMarkup}</body></html>`
      const blob = new Blob([documentMarkup], { type: 'text/html;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `eventease-ticket-${booking.bookingId}.html`
      document.body.append(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      setMessage('Ticket download started.')
    } catch {
      setMessage('The ticket could not be downloaded. Please try again.')
    }
  }

  function printTicket() {
    try {
      if (!ticketRef.current) throw new Error('Ticket content is not ready.')
      window.print()
    } catch {
      setMessage('Printing is unavailable in this browser. You can download the ticket instead.')
    }
  }

  return <div id="top" className="ticket-page"><Navbar/><main className="page-container ticket-main">
    <div className="ticket-page-heading"><div><p className="eyebrow eyebrow--dark">Your EventEase pass</p><h1>Digital ticket<span>.</span></h1><p>Keep this sample ticket handy for your plans.</p></div><Link className="ticket-back-link" to="/dashboard">← Back to dashboard</Link></div>
    <article className="ticket-card" ref={ticketRef} aria-label={`Sample ticket for ${event.title}`}>
      <div className="ticket-card__main"><span className="ticket-card__eyebrow">EventEase · Sample ticket</span><h2>{event.title}</h2><div className="ticket-card__booking"><span>Booking reference</span><strong>{booking.bookingId}</strong></div>
        <dl className="ticket-card__facts"><div><dt>Date</dt><dd><time dateTime={event.date}>{formatEventDate(event.date)}</time></dd></div><div><dt>Time</dt><dd>{formatEventTime(event.time)}</dd></div><div><dt>Venue</dt><dd>{event.venue}</dd></div><div><dt>City</dt><dd>{event.city}</dd></div><div><dt>Tickets</dt><dd>{booking.quantity} {booking.quantity === 1 ? 'ticket' : 'tickets'}</dd></div><div><dt>Total</dt><dd>{formatAmount(booking.totalAmount)}</dd></div></dl>
        <span className={`ticket-status${upcoming ? ' ticket-status--upcoming' : ' ticket-status--past'}`}>{upcoming ? 'Upcoming sample ticket' : 'Past event sample ticket'}</span><p className="ticket-card__notice">Sample ticket only. This QR code is not connected to entry validation and is not valid for real-world admission.</p>
      </div>
      <div className="ticket-card__qr"><div className="ticket-qr-frame"><QRCodeSVG value={qrReference} size={196} level="Q" marginSize={4} bgColor="#ffffff" fgColor="#171225" role="img" aria-label={`QR code for booking ${booking.bookingId}`} /></div><strong>Scan reference</strong><small>Contains the booking reference only.<br/>No contact details are encoded.</small></div>
    </article>
    <div className="ticket-actions"><button className="button button--primary" type="button" onClick={downloadTicket}>Download Ticket <span aria-hidden="true">↓</span></button><button className="button button--secondary" type="button" onClick={printTicket}>Print Ticket <span aria-hidden="true">⌑</span></button></div>
    <p className="ticket-action-message" role="status" aria-live="polite">{message}</p>
  </main><Footer/></div>
}
