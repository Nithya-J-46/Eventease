# Task 1 — Website purpose, audience, and planning

## Project purpose

EventEase is a client-side event discovery and sample booking website. It gathers a small local catalogue into one place so a visitor can compare events, save possibilities, inspect event details, and follow a booking demonstration through to a sample ticket.

## Problem and objectives

People planning an outing need to compare location, date, category, venue, and price. EventEase presents these details together and gives visitors ways to narrow a catalogue. The project objectives are to:

1. Make event discovery clear through browsing, search, filters, and calendar views.
2. Present event facts and sample seat availability before the booking form.
3. Support saved events and simple interest-based discovery.
4. Demonstrate validation, confirmation, dashboard, and ticket interfaces without representing a real transaction.
5. Build a reusable, responsive, keyboard-accessible React interface.

## Intended audience and user activities

The intended audience is people exploring local leisure, food, culture, wellness, music, and technology events, as well as a faculty reviewer assessing the frontend workflow. The supplied events are fictional examples for four Indian cities.

Typical activities:

1. Browse upcoming, trending, recommended, or recently viewed events.
2. Search by event information; combine city, category, price, date, and price-range filters; sort results.
3. Open an event, save it, and compare details.
4. Submit sample attendee details and quantity, then review the confirmation, dashboard, or sample QR ticket.

## Current page plan

- `/`: hero, interest selector, recommendations, trending and recently viewed collections, interactive calendar, search/filter controls, and full event listing.
- `/events/:id`: event information, availability, similar events, wishlist, and booking link.
- `/events/:id/book`: validated sample booking form.
- `/booking-confirmation/:bookingId`: locally stored booking summary.
- `/tickets/:bookingId`: sample digital ticket and QR reference with print/download actions.
- `/wishlist`: saved events and empty state.
- `/dashboard`: local booking history, upcoming tickets, and computed analytics.
- Unknown paths: not-found page.

## Planning evidence

`Task1_Wireframe.svg`, `Task1_Wireframe.png`, and the supplied PDF show the original low-fidelity desktop/mobile homepage plan. The current homepage has grown beyond that initial plan; the wireframe remains planning evidence, not a complete representation of all current pages and features. The accompanying PDF is an export of this updated purpose document.

## Technology summary

React, React DOM, React Router DOM, Vite, JavaScript/JSX, CSS, and `qrcode.react`. Declared version ranges and project setup are listed in the root README and `package.json`.
