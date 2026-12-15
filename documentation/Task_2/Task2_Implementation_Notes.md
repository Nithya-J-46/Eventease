# Task 2 — Homepage implementation notes

## Current homepage

The home route composes `Navbar`, `Hero`, `InterestSelector`, `RecommendedEvents`, `TrendingEvents`, `RecentlyViewedEvents`, `EventCalendar`, `EventList`, and `Footer`. This is a richer implementation than the initial Task 1 wireframe.

## Navigation and reusable components

- `Navbar.jsx` links to discovery, dashboard, and wishlist; on narrow screens its native button opens the navigation and reports `aria-expanded`/`aria-controls`. It also renders the theme toggle and saved-event count.
- `Hero.jsx` introduces the service and directs visitors to event discovery.
- `EventList.jsx` composes the discovery controls and result grid; `SearchFilter.jsx`, `CategoryFilter.jsx`, and `ActiveFilterChips.jsx` provide reusable controls.
- `EventCard.jsx` presents each event and composes `EventImage.jsx` and `FavoriteButton.jsx`.
- Collections, recommendations, calendar, interest selection, recent views, and trending events are separate components. `Footer.jsx` is reused across pages.

## Content and photography

The eight fictional event records are in `src/data/events.json`; `src/data/events.js` resolves their public image URLs. The homepage uses `public/images/*.webp` event photos, editorial artwork, and local SVG assets. Image fallback handling and descriptive `imageAlt` values are implemented. Credits with known source links are recorded in `../Event_Image_Credits.md`; assets without a verified source are called out there.

## Visual and responsive behavior

Global and editorial styling is in `src/styles/global.css` and `src/styles/editorial.css`. The design uses editorial typography, premium event photography, layered hero cards, theme-aware colors, subtle ambient backgrounds, scroll reveals, and interaction transitions. The event grid uses one column on mobile, two on tablet, and three on wider screens. The current responsive screenshot evidence is indexed in `Screenshots/README.md`; it includes final homepage, recommendations, and calendar captures at 375px, 768px, and 1280px.

## Accessibility details

The implementation uses page landmarks, heading relationships, associated form labels, accessible names for icon buttons, visible focus styling, meaningful alternative text, status/error messaging, keyboard-operable controls, and reduced-motion-aware effects/scrolling. The calendar adds grid roles and keyboard navigation. These are source observations; see Task 5 for dated manual/Lighthouse evidence and coverage limits.

## Screenshot evidence

`Screenshots/README.md` indexes the fresh `Final_Task2_*.png` browser captures for homepage, personalized recommendations, and selected-date calendar at 375px, 768px, and 1280px. Earlier `Task2_*.png` captures remain as historical evidence. The Task 1 final wireframe is a structural design artifact, not a screenshot of the running app.
