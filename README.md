# EventEase – Event Discovery and Booking Website

EventEase is a responsive event discovery and booking website built using React and Vite. It helps users explore events, search and filter listings, save favourite events, view event details, and complete sample bookings.

## Features

- **Event Discovery:** Browse events with reusable event cards.
- **Search:** Find events by title.
- **Filters:** Filter events by city, category, and price.
- **Sorting:** Sort events by date and ticket price.
- **Event Details:** View event descriptions, venues, dates, prices, and available seats.
- **Wishlist:** Save and remove favourite events.
- **Booking:** Book tickets using a validated booking form.
- **Booking Confirmation:** View booking details and confirmation ID.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript (JSX) | Application logic |
| CSS | Styling and responsive design |
| React Router | Page navigation |
| Browser localStorage | Wishlist and sample booking persistence |

## Project Structure

```text
EventEase/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── documentation/
│   ├── Task_1/
│   ├── Task_2/
│   ├── Task_5/
│   └── Task_6/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Nithya-J-46/Eventease.git
```

### 2. Navigate to the project

```bash
cd Eventease
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Production Build

To generate the production build:

```bash
npm run build
```

The production-ready files are generated inside the `dist/` directory.

## Testing

The application was checked for:

- Search, filtering, and sorting functionality.
- Wishlist persistence.
- Booking form validation.
- Ticket quantity and seat availability.
- Booking confirmation persistence.
- Responsive layouts at 375px, 768px, and 1280px.
- Production build verification.

### Lighthouse Results

| Category | Score |
|---|---:|
| Performance | 96 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

## Project Limitations

- Event information is fictional sample data.
- Bookings are stored locally in the browser.
- No backend or user authentication is implemented.
- No real payment gateway is integrated.
- Booking information is not synchronized across devices.

## Documentation

The `documentation/` directory contains project planning, wireframes, implementation notes, testing reports, screenshots, and the final walkthrough.

## Author

**Nithya J.**

GitHub: [Nithya-J-46](https://github.com/Nithya-J-46)

---

*EventEase – Discover Events. Save Favourites. Book Experiences.*
