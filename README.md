# EventEase

EventEase is a responsive React event discovery and sample booking application. It helps visitors explore a curated local event catalogue, refine it with search and filters, save events, and follow a booking through to a locally stored confirmation and sample digital ticket.

> Event records are sample content. The application has no server, accounts, real inventory, payment processing, or real-world ticket validation.

## Overview

The project is a client-side final-year frontend assessment built around a fictional event catalogue in Chennai, Coimbatore, Bengaluru, and Hyderabad. Visitors can browse eight events, discover recommendations based on selected interests, and use a calendar, wishlist, dashboard, booking flow, and QR ticket view.

### Problem and objectives

Event information can be difficult to compare when discovery, dates, location, and ticket details are scattered. EventEase brings those details into one browseable interface. Its objectives are to provide a clear discovery path, practical search and filtering, reusable responsive UI, accessible interactions, and a complete sample booking journey without implying a real transaction.

## Features

- Home page with editorial hero, event catalogue, trending and personalized collections.
- Search event title, description, category, city, and venue, with keyboard accessible suggestions and up to five recent searches.
- Filter by city, category, free/paid, date range, and minimum/maximum ticket price; sort by featured order, date, or price.
- Removable active filter chips, combined filters, result counts, invalid range messages, and a no-results state with reset action.
- Event detail pages with description, venue, date, time, price, available seat count, similar events, wishlist control, and booking link.
- Wishlist saved in browser localStorage.
- Interest preferences and recommendations, plus a recently viewed collection, saved in localStorage.
- Interactive month calendar with event markers, selected-day agenda, Today/next event shortcuts, and keyboard date navigation.
- Booking form with required name, email format, exactly 10 numeric phone digits, integer quantity from 1–6, current local seat availability, and calculated total.
- Confirmation page, booking ID, dashboard booking history, upcoming tickets, local booking analytics, category summaries, and spending summaries.
- Digital ticket with a QR code containing the booking reference only, plus print and HTML download actions. The QR is a visual sample reference and does not validate admission.
- Dark/light theme toggle. Initial theme follows the saved preference or system preference; an explicit selection is saved locally.
- Responsive layouts, lazy loaded route pages, loading and error states, image fallback, focus styles, semantic labels, and reduced-motion handling.

## Technology stack

Versions below are the declared package ranges in `package.json` (not a claim about the exact installed patch version).

| Technology | Declared version | Role |
|---|---:|---|
| React / React DOM | `^19.3.1` | UI and component rendering |
| React Router DOM | `^7.18.7` | Client-side routes |
| Vite | `^8.4.0` | Development server and production bundling |
| `@vitejs/plugin-react` | `^6.3.0` | Vite React integration |
| `qrcode.react` | `^4.2.0` | SVG QR code on sample tickets |
| Oxlint | `^1.94.0` | Lint command |
| JavaScript / JSX and CSS | — | Application and styling |
| Node.js built-in test runner | Runtime provided | Utility unit tests in `tests/` |

## Architecture

`src/main.jsx` mounts the application and global styles. `src/App.jsx` configures providers, React Router routes, lazy page loading, scroll-to-hash behavior, and route-level error/loading states. Shared state is split across `EventStoreContext` (events, favorites, seat overrides, bookings), `PersonalizationContext` (interests and recently viewed IDs), and `ThemeContext` (display theme). Page components compose reusable UI from `src/components/`; pure helpers live in `src/utils/`; the eight sample records live in `src/data/events.json` and are normalized by `events.js`.

### Main routes

| Route | Page |
|---|---|
| `/` | Home, discovery, search, calendar, and event collections |
| `/events/:id` | Event details |
| `/events/:id/book` | Sample booking form |
| `/booking-confirmation/:bookingId` | Stored sample booking confirmation |
| `/tickets/:bookingId` | Sample digital ticket and QR reference |
| `/wishlist` | Saved events |
| `/dashboard` | Local booking dashboard and analytics |
| `*` | Not found page |

### Search, filtering, and sorting

Search matches title, description, category, city, or venue without case sensitivity. Suggestions show matching events and can be navigated with arrow keys, Enter, and Escape. Selected searches are remembered locally (up to five). City/category and other controls combine; filters cover free/paid, inclusive date ranges, and price bounds. Invalid reversed ranges are reported. Sort options are featured order, earliest/latest date, and low/high price. Each active filter can be removed as a chip, or all can be cleared. A no-match result provides a clear-all action.

### Saved and personalized data

Favorites, seat overrides, bookings, theme preference, interest preferences, recent searches, and recently viewed IDs use browser `localStorage` under `eventease-*` keys. These values belong to the current browser profile and are not synced or backed up. Storage access failures are caught so the current session can continue, but persistence then cannot be guaranteed. Recommendations match selected interests to event categories and show upcoming catalogue entries; with no interest selected, the page offers upcoming items as a starting point. Recently viewed events are capped at five.

### Booking, tickets, calendar, and dashboard

The booking flow validates user-entered fields and quantity (1–6), checks the current locally stored seat count, then creates a sample booking ID and stores the booking and decremented seat override. This is client-side demonstration state, not authoritative inventory; clearing browser storage resets it. No payment is collected. The confirmation links to a ticket whose QR encodes `EVENTEASE:TICKET:1:<bookingId>` only. Print uses the browser print dialog; Download Ticket generates a standalone HTML file.

The calendar groups catalogue events by local date and displays a selected-day agenda. The dashboard derives upcoming tickets, latest six bookings, six-month booking/spending summaries, category ticket counts, and saved-event count from the same browser-local data. These analytics are personal to that browser profile and are not server records.

### Responsive design and accessibility

The event grid is designed for one column on narrow screens, two on tablet, and three on desktop. The mobile navigation is a button-controlled menu. UI includes semantic page landmarks, associated labels, visible focus treatment, accessible status/error text, image alt text/fallbacks, calendar grid keyboard support, and reduced-motion-aware scrolling/reveal effects.

## Project structure

```text
src/
  assets/              Editorial and category imagery
  components/          Navigation, event cards, filters, calendar, ticket UI
  context/             Event store, personalization, and theme providers
  data/                Local event records
  pages/               Home, details, booking, ticket, wishlist, dashboard
  styles/              Global and editorial styles
  utils/               Formatting, calendar, analytics, ticket helpers
tests/                 Node built-in utility tests
public/                Public images, icons, favicon, robots.txt
documentation/         Six COTPOT tasks, evidence, and assessment notes
```

## Screenshots

The repository includes browser captures under `documentation/Task_5/Screenshots/` and `documentation/Task_6/Screenshots/`. These are the existing evidence files; capture fresh screenshots for newer interface states before submission if those states need visual evidence. No screenshot paths are placeholders in this section.

![EventEase homepage at 1280px](documentation/Task_5/Screenshots/Homepage_1280px.png)

![EventEase homepage at 375px](documentation/Task_5/Screenshots/Homepage_375px.png)

## Run locally

Prerequisites: Node.js and npm.

```bash
git clone https://github.com/Nithya-J-46/Eventease.git
cd Eventease
npm ci
npm run dev
```

Open the local URL printed by Vite. Useful commands:

```bash
npm run build       # production bundle in dist/
npm run preview     # serve the production bundle locally
npm run lint        # Oxlint
node --test         # Node built-in utility tests
```

## Final testing summary

The latest QA results are recorded in the [Task 5 checklist](documentation/Task_5/Task5_Test_Checklist.md). On 15 December 2026, `npm run build` succeeded with Vite 8.4.2 (66 modules), `node --test` passed 9 tests with no failures, and `npm run lint` exited successfully with five warnings and no lint errors.

The five Oxlint warnings are all `react(only-export-components)` Fast Refresh warnings: one in `src/components/EventList.jsx`, two in `src/context/PersonalizationContext.jsx`, one in `src/context/ThemeContext.jsx`, and one in `src/context/EventStoreContext.jsx`.

Browser QA exercised booking validation and seat limits, recent-search persistence/selection/removal, keyboard focus and suggestions, labels/ARIA error alerts, reduced-motion emulation, storage failure/corrupt data, QR generation, ticket download, and print-to-PDF output. Native Chrome print preview, physical printing, and actual spoken screen-reader output remain unverified. Reduced motion was emulated in Chrome; the operating-system preference was not changed. Lighthouse measurements are documented separately in the [Task 5 Lighthouse report](documentation/Task_5/Task5_Lighthouse_Report.md).

## Limitations and future work

- Catalogue content and venue/seat data are fictional, static sample data.
- Favorites, preferences, bookings, and seat counts exist only in local browser storage; no authentication, backend, cross-device sync, or authoritative inventory exists.
- There is no payment gateway, actual admission validation, or secure personal-data handling. Do not enter sensitive real information.
- Recommendations are simple category matches against the small local catalogue; some selectable categories currently have no corresponding event.
- The repository does not specify a verified deployed website URL. The Git remote is [Nithya-J-46/Eventease](https://github.com/Nithya-J-46/Eventease).

Possible next steps include a backend with authenticated accounts and inventory transactions, a real payment and ticket validation provider, and a larger verified event catalogue with robust recommendation ranking.

## Assessment documentation

`documentation/` retains the six COTPOT assessment tasks: Task 1 purpose/wireframe, Task 2 homepage implementation, Task 3 search/filtering, Task 4 details and booking, Task 5 testing/change log, and Task 6 report/walkthrough. Task-specific notes and screenshot evidence status are documented in each folder.
