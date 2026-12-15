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

Global and editorial styling is in `src/styles/global.css` and `src/styles/editorial.css`. The design uses event photography, editorial typography, card treatments, theme-aware colors, subtle decorative backgrounds, scroll reveals, and interaction transitions. The event grid is intended to display one column on mobile, two on tablet, and three on wider screens. The older Task 5 evidence contains homepage captures at 375px, 768px, and 1280px; see `../Task_5/Screenshots/`. Those files document the checked build at the time, not newly captured screenshots of every later addition.

## Accessibility details

The implementation uses page landmarks, heading relationships, associated form labels, accessible names for icon buttons, visible focus styling, meaningful alternative text, status/error messaging, keyboard-operable controls, and reduced-motion-aware effects/scrolling. The calendar adds grid roles and keyboard navigation. These are source observations; see Task 5 for dated manual/Lighthouse evidence and coverage limits.

## Screenshot evidence

`Task_2/Screenshots/` now contains live browser captures of the homepage, personalized recommendations, and calendar at 375px, 768px, and 1280px. Task 5 contains current home and theme captures at the same widths. These are browser evidence; the Task 1 wireframe remains planning material, not a screenshot of the running application.
