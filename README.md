# EventEase

EventEase is a responsive React website for discovering fictional local events, saving favourites, and completing a sample booking flow. It was built for the COTPOT Frontend Developer Assessment Tasks 1–6.

## Features

- Eight fictional events across Chennai, Coimbatore, Bengaluru, and Hyderabad.
- Responsive homepage with event cards and mobile navigation.
- Live event-title search, city/category/free-or-paid filters, sorting, result count, and empty state.
- Event details with description, venue, date, time, price, and available seats.
- Persistent Wishlist with add/remove controls.
- Booking form with validation, seat checks, and live total.
- Sample booking confirmation with a generated ID.
- Responsive layouts checked at 375px, 768px, and 1280px.

## Technology stack

- React and React DOM
- Vite
- React Router
- JavaScript and JSX
- CSS
- Local JSON event data and local SVG images
- Browser localStorage for favourites, sample bookings, and seat overrides

## Run locally

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── assets/              # Hero asset and local event illustrations
├── components/          # Navbar, Hero, cards, filters, and Footer
├── context/             # Shared favourites, seat, and booking state
├── data/                # events.json and Vite image URL resolver
├── pages/               # Home, details, Wishlist, booking, confirmation
├── styles/              # Global styles and responsive rules
├── utils/               # Date, time, and price formatting
├── App.jsx               # Router routes and shared provider
└── main.jsx              # React entry point

documentation/
├── Task_1/               # Website purpose and wireframe exports
├── Task_2/               # Implementation notes and screenshot folder
├── Task_5/               # Checklist, change log, Lighthouse report, evidence
└── Task_6/               # Final report, walkthrough, AI log, evidence
```

## Important implementation details

- Routes: `/`, `/events/:id`, `/events/:id/book`, `/wishlist`, and `/booking-confirmation/:bookingId`.
- Event records are maintained in `src/data/events.json`; `src/data/events.js` resolves local SVG paths for Vite.
- Search, filtering, and sorting run locally; sorting uses a copy of the original array.
- Favourite IDs, sample bookings, and seat overrides are stored in localStorage.
- The booking flow is for assessment demonstration only; it does not process payment or call a booking service.

## Current limitations

- Events and descriptions are fictional local data.
- There is no backend, account system, real inventory synchronization, or cross-device persistence.
- Sample bookings exist only in the current browser's localStorage and are not real reservations.
- No deployment URL is listed because the project has not been deployed.

## Documentation

- [Task 1 purpose](documentation/Task_1/Task1_Website_Purpose.md)
- [Task 2 implementation notes](documentation/Task_2/Task2_Implementation_Notes.md)
- [Task 5 test checklist](documentation/Task_5/Task5_Test_Checklist.md)
- [Task 5 change log](documentation/Task_5/Task5_Change_Log.md)
- [Task 5 Lighthouse report](documentation/Task_5/Task5_Lighthouse_Report.md)
- [Task 6 final report](documentation/Task_6/Task6_Final_Report.pdf)
- [Task 6 walkthrough](documentation/Task_6/Task6_Website_Walkthrough.md)
- [AI usage log](documentation/Task_6/AI_USAGE_LOG.md)