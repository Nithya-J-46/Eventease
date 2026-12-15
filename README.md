# EventEase

**A responsive event discovery and sample-booking experience built with React.** EventEase brings a small fictional event catalogue into one interface for browsing, searching, saving, and following a booking demonstration through to a locally generated QR ticket.

> **Assessment project, not a production ticketing service.** Event data and bookings are samples. There is no backend, user authentication, payment processing, authoritative inventory, or server-side ticket validation.

[Project repository](https://github.com/Nithya-J-46/Eventease) · [COTPOT documentation](documentation/) · [Image credits](documentation/Event_Image_Credits.md)

## Project overview

EventEase was developed as a six-task COTPOT frontend assessment. It uses eight sample events across Chennai, Coimbatore, Bengaluru, and Hyderabad. A visitor can discover events, personalize suggestions, use an interactive calendar, save favorites, submit a validated sample booking, and inspect the resulting dashboard and digital ticket.

## Problem statement

Event details are harder to compare when dates, locations, categories, venues, prices, and availability are spread across separate listings. EventEase demonstrates a single responsive interface that brings those details together and supports a clear discovery-to-ticket journey.

## Project objectives

- Make event discovery easy to browse and refine.
- Present relevant event facts before a sample booking.
- Demonstrate reusable React components and responsive layouts.
- Support interest-based discovery, saved events, and a date-based agenda.
- Show validation, confirmation, dashboard, and QR-ticket states without implying a real transaction.
- Include keyboard-operable controls, visible focus, and reduced-motion handling.

## Key features

- Editorial homepage with layered event photography and responsive navigation.
- Search suggestions, recent searches, city/category filters, free/paid selection, date and price ranges, sorting, removable filter chips, and an empty state.
- Interest-based recommendations and a recently viewed collection.
- Interactive event calendar with month navigation, event markers, selected-day agenda, and keyboard date navigation.
- Event detail pages, local wishlist, and a validated sample booking flow.
- Browser-local booking confirmation, dashboard summaries, booking history, and monthly analytics.
- Locally generated SVG QR digital tickets, HTML ticket download, and print styling.
- Light and dark themes, responsive layouts, accessible labels/focus states, and reduced-motion-aware effects.

## Technology stack

Versions are the declared ranges from `package.json`.

| Technology | Role |
|---|---|
| React and React DOM (`^19.3.1`) | Component-based interface |
| React Router DOM (`^7.18.7`) | Client-side routing and lazy-loaded pages |
| Vite (`^8.4.0`) | Development server and production bundling |
| JavaScript / JSX and CSS | Application logic, components, and styling |
| `qrcode.react` (`^4.2.0`) | SVG QR code for sample ticket references |
| Oxlint (`^1.94.0`) | Static linting |
| Node.js built-in test runner | Utility tests via `node --test` |

## Application architecture

`src/main.jsx` mounts the app and global styles. `src/App.jsx` composes the theme, event-store, and personalization providers; configures React Router; lazy-loads route pages; and handles loading, errors, and hash navigation. Page components assemble shared controls and event cards from `src/components/`.

```mermaid
flowchart TD
    Browser[Browser] --> Router[React Router in App.jsx]
    Router --> Pages[Home and route pages]
    Pages --> Components[Reusable components]
    Components --> State[Event, personalization, and theme contexts]
    State --> Storage[Browser localStorage]
    Pages --> Catalog[src/data/events.json]
    Pages --> Helpers[src/utils]
    Pages --> QR[Local SVG QR ticket]
```

The event catalogue is static sample data. Favorites, bookings, local seat overrides, interests, recent searches, recently viewed IDs, and the explicit theme preference are stored in the current browser's `localStorage` profile. They are not synchronized to a server.

## Project folder structure

```text
src/
  assets/               Editorial artwork and local illustrations
  components/           Navigation, event cards, filters, calendar, ticket UI
  context/               Event store, personalization, and theme providers
  data/                  Eight sample event records
  pages/                 Home, event, booking, ticket, wishlist, dashboard routes
  styles/                Global and editorial styles
  utils/                 Calendar, analytics, formatting, and ticket helpers
tests/                    Node built-in utility tests
public/                   Event photography, icons, fallback image, site files
documentation/
  Task_1/                 Purpose and original/final low-fidelity wireframes
  Task_2/                 Homepage implementation and evidence
  Task_3/                 Search/filter implementation and evidence
  Task_4/                 Event details, wishlist, booking and ticket evidence
  Task_5/                 QA checklist, change log, Lighthouse report and evidence
  Task_6/                 Final report, walkthrough, AI log and evidence
```

## Main application routes

| Route | Purpose |
|---|---|
| `/` | Homepage, event discovery, recommendations, calendar, and event listing |
| `/events/:id` | Event details and booking entry point |
| `/events/:id/book` | Validated sample booking form |
| `/booking-confirmation/:bookingId` | Locally stored sample booking confirmation |
| `/tickets/:bookingId` | Digital sample ticket and QR reference |
| `/wishlist` | Saved events from this browser profile |
| `/dashboard` | Local booking summary, tickets, and derived analytics |
| `*` | Not-found page |

## Homepage preview

The homepage combines a responsive header, editorial hero, layered event-card imagery, interests, recommendations, event collections, an interactive calendar, and the event listing. Search appears in the discovery section; it is not duplicated in the hero.

| Desktop · 1280px | Mobile · 375px |
|---|---|
| ![EventEase desktop homepage](documentation/Task_2/Screenshots/Final_Task2_Homepage_1280px.png) | ![EventEase mobile homepage](documentation/Task_2/Screenshots/Final_Task2_Homepage_375px.png) |

## Event discovery and advanced search

Search matches event titles, descriptions, categories, cities, and venues. Suggestions support arrow-key navigation, Enter, and Escape. City, category, entry type, date range, minimum/maximum price, and sort controls can be combined. Active filters can be removed individually or cleared together; invalid ranges and no-results states have feedback.

![Advanced event discovery controls](documentation/Task_3/Screenshots/Final_Task3_AdvancedFilters_1280px.png)

## Personalized recommendations

Interest selections are saved locally and matched to event categories. When there are no selected interests, the app offers upcoming events as a starting point. Recommendations are simple matches against the small local catalogue, not a machine-learning ranking service.

![Personalized event recommendations](documentation/Task_2/Screenshots/Final_Task2_Recommendations_1280px.png)

## Interactive event calendar

The calendar groups sample events by local date. Visitors can navigate months, return to Today, jump to the next event date, and select a marked date to see its event agenda. Keyboard date navigation is implemented.

![Interactive event calendar and selected-day agenda](documentation/Task_2/Screenshots/Final_Task2_Calendar_1280px.png)

## Wishlist functionality

Event cards and detail pages can toggle favorites. The wishlist is derived from saved event IDs in localStorage, so it is limited to the current browser profile and has no account sync.

![Populated EventEase wishlist](documentation/Task_4/Screenshots/Final_Task4_Wishlist_1280px.png)

## Event details and booking workflow

Event detail pages show the event description, date, time, city, venue, sample availability, and price. The booking form validates name, email format, exactly ten numeric phone digits, integer ticket quantity from one to six, and locally stored seat limits. A valid submission creates a local booking ID and confirmation; no payment is taken.

![Event details page](documentation/Task_4/Screenshots/Final_Task4_EventDetails_1280px.png)

![Sample booking confirmation](documentation/Task_4/Screenshots/Final_Task4_BookingConfirmation_1280px.png)

## Dashboard and analytics

The dashboard derives totals, upcoming bookings, tickets, recent booking history, category summaries, and six-month booking/spending charts from locally saved sample records. Dashboard figures are personal to the browser profile and are not server records.

![Dashboard with sample bookings and analytics](documentation/Task_6/Screenshots/Final_Task6_Dashboard_1280px.png)

## QR digital tickets

The ticket route generates a QR code locally. Its value contains the booking reference only; it is not connected to a venue scanner and does not validate admission. Ticket downloads produce standalone HTML, and print styling is available through the browser.

![Sample digital ticket with locally generated QR code](documentation/Task_4/Screenshots/Final_Task4_QRDigitalTicket_1280px.png)

## Dark and light themes

The theme toggle switches between light and dark display modes. An explicit choice is stored in localStorage; otherwise the app uses the current saved or system preference.

| Light theme | Dark theme |
|---|---|
| ![Light theme at 1280px](documentation/Task_5/Screenshots/Final_Task5_Theme_light_1280px.png) | ![Dark theme at 1280px](documentation/Task_5/Screenshots/Final_Task5_Theme_dark_1280px.png) |

## Responsive design

The layout adapts to mobile, tablet, and desktop widths. Navigation collapses to a menu on narrow screens, filter controls wrap or stack, and event cards change from one column on mobile to two on tablet and three on wider screens. The final evidence set includes 72 fresh screenshots at 375px, 768px, and 1280px across the Task_2 through Task_6 screenshot folders. The task screenshot README files enumerate the captures and note retained historical evidence.

## Animations and visual enhancements

The interface uses editorial typography, event photography, layered hero cards, ambient background details, card treatments, hover/focus transitions, and scroll-reveal effects. CSS and JavaScript check `prefers-reduced-motion` and disable or reduce motion-sensitive effects when requested. The QA checklist records Chrome media-query emulation; the operating-system preference itself was not changed.

## Installation instructions

Prerequisites: Node.js and npm.

```bash
git clone https://github.com/Nithya-J-46/Eventease.git
cd Eventease
npm ci
```

## Run locally

Start the Vite development server and open the local URL it prints:

```bash
npm run dev
```

## Automated testing instructions

The project uses Node's built-in test runner; there is no `npm test` script.

```bash
node --test
```

## Production build instructions

Create a production bundle in `dist/`, then optionally serve it locally with Vite Preview:

```bash
npm run build
npm run preview
```

## Final verification results

The commands were rerun during this README/documentation update. `npm run build` succeeded, `node --test` passed all 9 tests, and `git diff --check` passed. `npm run lint` exited successfully with 5 warnings and 0 lint errors.

All five lint warnings are Oxlint `react(only-export-components)` React Fast Refresh warnings:

- `src/components/EventList.jsx` — 1 warning.
- `src/context/PersonalizationContext.jsx` — 2 warnings.
- `src/context/ThemeContext.jsx` — 1 warning.
- `src/context/EventStoreContext.jsx` — 1 warning.

The detailed dated manual QA results and their scope are in the [Task 5 checklist](documentation/Task_5/Task5_Test_Checklist.md). Native Chrome print preview, physical printing, and actual screen-reader speech remain unverified. The operating-system reduced-motion setting was not changed; only browser media-query emulation was checked.

## Project limitations

- The eight event records, event descriptions, and seat counts are sample data.
- Bookings, favorites, seat overrides, interests, recent searches, recent views, and theme preferences use browser localStorage. They are not backed up or shared across devices.
- There is no backend authentication, server-side booking/inventory authority, real payment gateway, or server-side ticket validation.
- QR tickets are generated locally and are sample references, not admission credentials.
- Recommendations are category matches over a small catalogue; some selectable interests have no matching sample event.
- The native Chrome print-preview dialog and physical printer output have not been verified. Actual screen-reader speech has not been tested.
- Some local artwork has no verified source metadata; see the [image credits and source status](documentation/Event_Image_Credits.md).

## COTPOT assessment documentation

| Task | Documentation |
|---|---|
| Task 1 — Website purpose and design | [Purpose](documentation/Task_1/Task1_Website_Purpose.md) · [Final implemented wireframe PNG](documentation/Task_1/Task1_Final_Wireframe.png) · [SVG](documentation/Task_1/Task1_Final_Wireframe.svg) · [PDF](documentation/Task_1/Task1_Final_Wireframe.pdf) · [Original concept wireframes](documentation/Task_1/Original_Wireframes/) |
| Task 2 — Website layout and event cards | [Implementation notes](documentation/Task_2/Task2_Implementation_Notes.md) · [Screenshot index](documentation/Task_2/Screenshots/README.md) |
| Task 3 — Search, filters, and sorting | [Implementation notes](documentation/Task_3/Task3_Search_Filter_Implementation_Notes.md) · [Screenshot index](documentation/Task_3/Screenshots/README.md) |
| Task 4 — Event details, wishlist, and booking | [Implementation notes](documentation/Task_4/Task4_Event_Booking_Implementation_Notes.md) · [Screenshot index](documentation/Task_4/Screenshots/README.md) |
| Task 5 — Testing and improvements | [Test checklist](documentation/Task_5/Task5_Test_Checklist.md) · [Change log](documentation/Task_5/Task5_Change_Log.md) · [Lighthouse report](documentation/Task_5/Task5_Lighthouse_Report.md) · [Screenshot index](documentation/Task_5/Screenshots/README.md) |
| Task 6 — Final report and project record | [Final report (Markdown)](documentation/Task_6/Task6_Final_Report.md) · [PDF](documentation/Task_6/Task6_Final_Report.pdf) · [DOCX](documentation/Task_6/Task6_Final_Report.docx) · [Website walkthrough](documentation/Task_6/Task6_Website_Walkthrough.md) · [AI usage log](documentation/Task_6/AI_USAGE_LOG.md) · [Screenshot index](documentation/Task_6/Screenshots/README.md) |

See [all assessment documentation](documentation/) and the [event image credits](documentation/Event_Image_Credits.md). Original screenshots and earlier evidence files are retained alongside the fresh `Final_` captures.

## Future improvements

Potential next steps include a backend with authenticated accounts, transactional seat inventory, secure booking records, a payment provider, and a real ticket-validation flow. A larger verified catalogue, event-provider integration, and richer recommendation ranking could extend discovery once those services exist.

## Author information

**Nithya J.** · [GitHub profile](https://github.com/Nithya-J-46) · [EventEase repository](https://github.com/Nithya-J-46/Eventease)
