# EventEase — Final Project Report

## Introduction and objectives

EventEase is a responsive, client-side event discovery and sample booking website built for the COTPOT frontend assessment. Its fictional catalogue covers eight events in Chennai, Coimbatore, Bengaluru, and Hyderabad. The project brings event search, comparison, saved events, and a booking demonstration into one interface. Its objectives were to create a clear discovery journey, provide useful filtering and event details, reuse React components, support responsive and keyboard-accessible interaction, and demonstrate booking confirmation and ticket interfaces without claiming a real transaction.

## Technologies and architecture

The application uses React and React DOM (`^19.3.1`), React Router DOM (`^7.18.7`), Vite (`^8.4.0`), JavaScript/JSX, CSS, `qrcode.react` (`^4.2.0`), and Oxlint (`^1.94.0`); see `package.json` for the declared ranges. `src/main.jsx` mounts the app. `src/App.jsx` sets up routes, shared providers, lazy route loading, and route-level loading/error handling. `EventStoreContext` manages event data, favorites, seat overrides, and bookings; `PersonalizationContext` stores interests and recent views; `ThemeContext` stores the display theme. Pages are composed from reusable components; event data and pure helpers are separated into `src/data/` and `src/utils/`.

## Main features

The home page contains event collections, an interest selector, an interactive calendar, and the complete listing. Search covers event title, description, category, city, and venue; suggestions and recent searches accompany city/category, free/paid, date-range, and price-range filters. Visitors can sort by date or price and remove active filters individually. Event detail pages present venue, time, event description, price, and local seat count. Favorites, interests, and up to five recently viewed events support return visits. A theme toggle offers dark and light display modes.

The booking form validates name, email, ten-digit phone, ticket quantity (one to six), and available sample seats. A successful submission creates a local booking ID, decreases the locally stored seat override, and opens a confirmation summary. The dashboard derives booking history, upcoming tickets, category counts, and monthly booking/spending summaries from browser-local records. A digital ticket displays a QR reference containing only the booking ID, with browser print and standalone HTML download actions.

## Search and booking explanation

Search and filter criteria combine against the static local event catalogue. Invalid ranges and empty results have feedback and reset controls. The booking form checks user input and local seat availability before writing a sample booking. Favorites, bookings, seat overrides, interests, recent searches, recent views, and explicit theme preference use browser `localStorage`. No server transaction, account, real inventory lock, payment, or door-entry validation exists. Clearing local storage or changing browsers removes or isolates this state.

## Testing results

The final QA round on 15 December 2026 used the running local app in Chrome 158.0.8127.109. Empty and malformed booking input, quantity boundaries, seat availability, confirmation, recent-search persistence/selection/removal, keyboard suggestion selection, visible focus, associated labels, ARIA error alerts, reduced-motion emulation, unavailable/corrupt localStorage, QR generation, and ticket HTML download were exercised. The results and limits are recorded in the [Task 5 checklist](../Task_5/Task5_Test_Checklist.md).

`npm run build` succeeded (Vite 8.4.2, 66 modules); `node --test` passed all 9 tests; `npm run lint` exited successfully with five React Fast Refresh warnings and no lint errors. The warnings are in `EventList.jsx` (one), `PersonalizationContext.jsx` (two), `ThemeContext.jsx` (one), and `EventStoreContext.jsx` (one). Native Chrome print preview, physical printing, and actual spoken screen-reader output remain unverified. Print-to-PDF produced a valid one-page ticket output, but this does not verify the native preview. Reduced motion was checked by emulating the browser media preference; the OS setting was not changed.

## Screenshots and final wireframe

The final screenshot refresh added 72 genuine browser captures from the current running app at 375px, 768px, and 1280px. They cover homepage, discovery controls, suggestions and empty results, recommendations, calendar, dashboard and analytics, wishlist, event details, booking states, QR tickets, and both themes. The task screenshot indexes list filenames and retained older evidence. Browser screenshots show the running application; the Task 1 wireframes are separate low-fidelity design documents.

![Final EventEase homepage at 1280px](Screenshots/Final_Task6_Homepage_1280px.png)

![Final dashboard with local sample bookings at 1280px](Screenshots/Final_Task6_Dashboard_1280px.png)

The updated structural design is available as the [Task 1 final wireframe PNG](../Task_1/Task1_Final_Wireframe.png), [SVG](../Task_1/Task1_Final_Wireframe.svg), and [PDF](../Task_1/Task1_Final_Wireframe.pdf). The original wireframe files remain preserved as historical evidence.

## Learning and future improvements

Three important learning outcomes were separating shared state into focused contexts, coordinating route/page/component boundaries in a React application, and building validation and persistence flows that account for unavailable browser storage and changing local seat counts. The project also provided practice with accessible keyboard patterns and automated tests for pure utility behavior.

Future improvements include a backend with user accounts and transactional inventory, real payment and ticket validation integrations, and a larger verified catalogue with stronger recommendation ranking and filters driven by live data.

## Limitations and conclusion

Event records are fictional and static. Browser-local persistence is neither secure storage nor cross-device synchronization; sample seat counts are not authoritative. The QR code is not valid admission, and no payment is processed. The project demonstrates a broad frontend journey from discovery through sample ticket presentation, while keeping those boundaries explicit. Automated build, utility tests, and lint results are recorded above. The final responsive browser evidence is now organized in the task screenshot folders; native Chrome print preview, physical printing, and actual screen-reader speech remain unverified.
