import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { QRCodeSVG } from 'qrcode.react'
import { createTicketReference } from '../src/utils/ticketReference.js'

test('ticket QR references are unique and contain only the booking reference', () => {
  const first = createTicketReference('EE-BOOKING-001')
  const second = createTicketReference('EE-BOOKING-002')
  assert.notEqual(first, second)
  assert.equal(first, 'EVENTEASE:TICKET:1:EE-BOOKING-001')
  assert.doesNotMatch(first, /@|\+?\d{10,}/)
})

test('QR renderer produces a scalable SVG from the compact reference', () => {
  const reference = createTicketReference('EE-BOOKING-001')
  const svg = renderToStaticMarkup(createElement(QRCodeSVG, {
    value: reference,
    size: 196,
    level: 'Q',
    marginSize: 4,
    role: 'img',
    'aria-label': 'QR code for booking EE-BOOKING-001',
  }))
  assert.match(svg, /^<svg/)
  assert.match(svg, /viewBox=/)
  assert.match(svg, /<path/)
  assert.match(svg, /aria-label="QR code for booking EE-BOOKING-001"/)
})
