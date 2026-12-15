# Task 1 — Website purpose, audience, and design evolution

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
2. Search by event information; combine city, category, entry type, date, and price-range filters; sort results.
3. Open an event, save it, and compare details.
4. Submit sample attendee details and quantity, then review the confirmation, dashboard, or sample QR ticket.

## Original design concept

The original concept files are stored in [`Original_Wireframes/`](Original_Wireframes/): [PNG](Original_Wireframes/Task1_Wireframe.png), [SVG](Original_Wireframes/Task1_Wireframe.svg), and [PDF](Original_Wireframes/Task1_Wireframe.pdf). They document the first low-fidelity homepage concept: a basic desktop/mobile header, generic hero banner, one search bar, category filters, event cards, and a footer. They do not show the later editorial layered hero, interest selection, recommendations, expanded filtering, interactive calendar, or dashboard analytics. These originals remain unchanged as historical planning evidence.

## Final implemented website

The current React implementation has expanded beyond the original concept. The new low-fidelity design maps the structure found in the application components and routes:

- **Homepage (`/`)**: responsive navigation; an editorial hero with layered event imagery/cards; interest selection; personalized recommendations; trending and recently viewed collections; an interactive monthly calendar with a selected-date agenda; search and advanced filters; and responsive event cards. Search is presented in the discovery section rather than duplicated in the hero.
- **Event discovery**: a homepage section with event search, city, category, entry type, date range, minimum/maximum price, sorting, active filters, and filtered event results. It is not a separate route.
- **Mobile homepage**: compact menu navigation and a vertically stacked content flow, with wrapped controls, single-column cards, and a responsive calendar/agenda.
- **Dashboard (`/dashboard`)**: booking summary cards, upcoming bookings and tickets, monthly booking/spending charts, category insights, recent booking activity, and quick actions. These values come from browser-local sample records.
- Other implemented routes cover event details, sample booking and validation, confirmation, QR digital ticket, and wishlist.

The wireframes are structural, grayscale planning diagrams. They intentionally use placeholders for photography and cards rather than reproducing the finished visual design or claiming to be screenshots.

## Design artifacts and historical evidence

- Final implemented website wireframe: [PNG](Task1_Final_Wireframe.png), [SVG](Task1_Final_Wireframe.svg), and [PDF](Task1_Final_Wireframe.pdf) (desktop homepage, mobile homepage, discovery controls/results, and dashboard). These are the current design references for the implemented website.
- Original concept, retained separately: [Original_Wireframes/PNG](Original_Wireframes/Task1_Wireframe.png), [SVG](Original_Wireframes/Task1_Wireframe.svg), and [PDF](Original_Wireframes/Task1_Wireframe.pdf).
- The accompanying `Task1_Website_Purpose.pdf` is the formatted export of this document.

## Technology summary

React, React DOM, React Router DOM, Vite, JavaScript/JSX, CSS, and `qrcode.react`. Declared version ranges and project setup are listed in the root README and `package.json`.
