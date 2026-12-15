# Task 3 — Search, filters, and sorting

## Implementation

`SearchFilter.jsx` supplies the search field, suggestions, recent-search list, city and category selection, and expandable date/price/sort controls. `EventList.jsx` owns the current query and filter state, computes the visible event collection, and presents result counts and the empty state. `ActiveFilterChips.jsx` exposes removable filters. Search matches event title, description, category, city, and venue case-insensitively.

Implemented controls:

- Search-as-you-type suggestions (up to six catalogue matches), with Arrow Up/Down, Enter, and Escape handling.
- Up to five recent search terms in localStorage; each can be selected or removed.
- City and category filters, free/paid entry type, inclusive from/to event dates, and minimum/maximum INR ticket prices.
- Featured, earliest/latest date, and lowest/highest price ordering.
- Combined controls, active filter chips, clear-all, result count, invalid range feedback, and no-results feedback.

## State and edge cases

Recent search strings use the `eventease-recent-searches` localStorage key. They are browser-profile data and are not synchronized. Reversed date ranges and invalid price ranges are surfaced to the user. A search with no matches yields a no-results panel and a way to reset filters. Storage failure is caught, but recent-search persistence may then be unavailable.

## Screenshot evidence

`Screenshots/README.md` indexes the fresh `Final_Task3_*.png` captures at 375px, 768px, and 1280px: advanced controls expanded, a matching Marina suggestion, and a no-results query. The earlier `Task3_AdvancedFilters_*.png` set documents the combined active-filter state and remains preserved as previous evidence. The Task 5 QA checklist records the separately performed recent-search persistence, selection, and clear checks. Individual active-filter-chip removal was not separately recorded as tested.

## Manual verification checklist

- [ ] Search title and a term in description/venue; choose a suggestion with keyboard and pointer.
- [ ] Add, select, remove, and refresh recent searches.
- [ ] Combine city/category/free-paid/date/price filters and check result counts.
- [ ] Check invalid date and price ranges, each chip, and clear-all.
- [ ] Check each sort order and the no-results state.
- [ ] Repeat key controls at narrow and wide viewport widths.

The checklist above is a suggested evidence plan, not a claim that these checks were performed during this update.
