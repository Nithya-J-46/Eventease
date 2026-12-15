# Task 5 Test Checklist

## Final QA round — 15 December 2026

**Environment:** live local Vite app (`http://127.0.0.1:5173/`), Chrome 158.0.8127.109 controlled with Chrome DevTools. Booking data used for checks was stored in the isolated test-browser profile; the prior profile values were restored after the test run.

| Requested command | Result |
|---|---|
| `npm run build` | Exit 0; Vite 8.4.2 built 66 modules. |
| `node --test` | Exit 0; 9 passed, 0 failed. |
| `npm run lint` | Exit 0; 5 `react(only-export-components)` warnings, 0 lint errors. |

| Area | Actual result | Status/limit |
|---|---|---|
| Empty booking fields | All four required-field messages appeared; focus moved to `booking-name`. The accessibility tree exposed the error nodes as `alert`. | Observed. |
| Invalid email and phone | Invalid email and a five-digit phone number were blocked with the expected field messages. | Observed. |
| Ticket quantities | `0`, `1.5`, and `7` were rejected with the quantity validation message. | Observed. |
| Seat limits | With one locally available seat, a request for two was blocked with “Only 1 seat is currently available.” With zero seats, the event detail page disabled Book Now and showed its sold-out notice. | Observed using temporary local seat overrides; original test-profile values were restored. This is client-side sample inventory only. |
| Booking confirmation | A valid one-ticket sample booking reached confirmation, showed its booking ID and stated that no payment was processed. | Observed. |
| Recent searches | Enter saved “Marina”; the item remained after reload. Selecting it restored the query, and its remove control cleared the recent-search entry. | Observed. |
| Keyboard and focus | Tab navigation produced a visible 3px focus outline. Arrow Down activated a suggestion and Enter selected it. | Observed for these controls; not a full keyboard-only audit. |
| Labels, ARIA, accessibility tree | All four booking inputs had associated labels. Invalid fields referenced their error messages; the errors appeared as `role="alert"` in the Chrome accessibility tree. Search combobox/suggestion relationships and the calendar grid label were present. | DOM/AX-tree checked. Actual spoken screen-reader output was not tested. |
| Reduced motion | Chrome DevTools emulated `prefers-reduced-motion: reduce`; hero animation computed to `none`, scrolling to `auto`, and scroll-reveal classes were not initialized. | Emulated media-query result observed; the operating-system setting itself was not changed. |
| localStorage unavailable | A pre-document script made the `localStorage` getter throw. The home page still rendered and the theme could be toggled for the session. | Observed. |
| Invalid stored data | Malformed favorites, bookings, interests, recent views/searches, theme, and wrong-shaped seat data did not prevent the page from rendering. | Observed; original test-profile values were restored. |
| Digital ticket QR | A valid ticket rendered an SVG QR with a non-empty graphic, an accessible name containing the booking ID, and the sample-ticket warning. | Observed. The QR is not an admission validator. |
| Ticket download | Downloaded HTML contained the booking ID and the QR SVG markup. | Observed; temporary download file was removed after inspection. |
| Chrome native print preview | The ticket page's Print Ticket control was invoked, but no native Chrome preview window was available in the browser session, so the dialog could not be inspected or captured. | **Not verified.** `Page.printToPDF` did render a one-page ticket PDF containing the ticket/QR layout; that is not a native-preview test. Physical printing was not tested. |

No application-flow failure was observed in the completed checks. Native Chrome print preview, actual screen-reader speech, physical printing, and the operating-system reduced-motion setting remain unverified.

## Final screenshot refresh - 15 December 2026

A later documentation capture run added 72 genuine screenshots from the current running application at 375px, 768px, and 1280px: Task 2 (9), Task 3 (9), Task 4 (15), Task 5 (9), and Task 6 (30). Their `Final_` filenames and state descriptions are listed in each task's `Screenshots/README.md`. The screenshots show the rendered states; this refresh did not repeat or extend the manual test results above. Existing captures were retained.

## Browser verification and screenshot capture — 15 December 2026

**Environment:** the local Vite app at `http://127.0.0.1:5173/`, Chrome 158.0.8127.109, headless Chromium controlled through DevTools. Screenshots use device viewports of 375×900, 768×900, and 1280×900 at device scale factor 1. All captures came from the running application. The new files are distributed among Task 2–6 `Screenshots/` folders; task indexes identify the files.

| Feature/check | Observed result | Evidence and scope |
|---|---|---|
| Responsive homepage and requested viewports | Captured at 375, 768, and 1280 px. The document width did not exceed the viewport in each of the 45 Task 2–5 captures. | `Task5_ResponsiveHomepage_*.png`; feature-state captures also exist at all three widths. This checks document overflow, not every keyboard/touch interaction. |
| Advanced filters | Set Chennai, Music, Paid, 1–31 Jan 2027, ₹1,000–₹2,000, and lowest-price sorting. The matching Marina Lights event remained visible. | `Task3_AdvancedFilters_*.png`. |
| Search suggestions | Entered “Marina”; the Marina Lights suggestion appeared. | `Task3_SearchSuggestions_*.png`. |
| Search empty state | Entered a non-matching query; “No events found” appeared. | `Task3_SearchEmptyState_*.png`. |
| Recommendations | Loaded the saved Music interest preference; the rendered collection included “Because you like Music”. | `Task2_Recommendations_*.png`. The preference was set in the test browser’s localStorage; this capture does not verify the interest-chip click path. |
| Calendar | Selected 24 January 2027; the agenda showed Marina Lights Music Festival. | `Task6_Calendar_SelectedEvent_*.png`. |
| Wishlist | Added Marina Lights with the event-card favorite button; the event remained saved after a page reload. | `Task4_Wishlist_*.png`. |
| Event details | Opened Marina Lights; the event title and details page rendered. | `Task4_EventDetails_*.png`. |
| Booking validation | Submitted the empty form; all four required-field messages appeared and focus moved to `booking-name`. | `Task4_BookingValidation_*.png`. The screenshot view shows the first focused error; malformed email/phone, quantity boundaries, and seat-limit paths remain untested. |
| Booking confirmation | Submitted three valid local sample bookings (two tickets each); each navigated to a confirmation with the sample/no-payment message. | `Task4_BookingConfirmation_*.png`. These records remain only in the test browser’s localStorage. |
| Dashboard | The dashboard displayed the saved bookings and derived totals. | `Task6_Dashboard_*.png`; the screenshots include the three local sample bookings created above. |
| QR digital ticket | The ticket rendered an SVG QR with the booking-reference accessible name and its sample-admission notice. | `Task4_QRDigitalTicket_*.png`. No venue scanner or admission validation was tested. |
| Ticket print view | Captured the ticket in browser print-media emulation; the ticket and QR remained visible in the print layout. | `Task4_TicketPrintMedia_*.png`. The native Chrome print-preview dialog and physical printing were not captured or tested. |
| Light/dark theme | Used the theme toggle and confirmed the root theme changed to the requested value before capture. | `Task5_Theme_light_*.png` and `Task5_Theme_dark_*.png`. |

This browser session does not verify reduced-motion behavior, keyboard-only navigation, screen-reader output, blocked/full localStorage, cross-browser behavior, or ticket download/physical printing. The screenshot captures are evidence of the rendered states listed above, not a full accessibility or acceptance audit.

## Verification performed during documentation update — 15 December 2026

| Check | Result | Evidence |
|---|---|---|
| Production build (`npm.cmd run build`) | Pass | Vite 8.4.2 transformed 66 modules and completed the production build. |
| Automated tests (`node.exe --test`) | Pass | 9 tests passed, 0 failed across calendar dates, dashboard analytics, and ticket reference tests. |
| Lint (`npm.cmd run lint`) | Completed with warnings | Oxlint reported five `react(only-export-components)` warnings in `EventList.jsx`, `PersonalizationContext.jsx` (two), `ThemeContext.jsx`, and `EventStoreContext.jsx`; no lint errors were reported. |

The command results above verify build, utility tests, and lint. Browser checks and captures are recorded separately at the top of this checklist. The older manual matrix below remains historical evidence from 11 December 2026 and was not repeated in full.

## Current feature coverage status

The current browser coverage is summarized below; see the dated results at the start of this file for precise scope.

| Area | Current documentation status |
|---|---|
| Responsive layouts | New captures and document-width checks at 375px, 768px, and 1280px; no overflow detected in the 45 Task 2–5 feature captures. |
| Search, suggestions, advanced filters, empty state | Combined filter state, matching suggestion, and no-match message exercised and captured; recent-search behavior and each filter edge case remain untested. |
| Wishlist | Added one event, observed it at all three widths, and confirmed it remained saved after a page reload; removal was not tested. |
| Booking validation | Empty form displayed all four required-field errors and focused the first input; malformed email/phone, quantity boundaries, and seat-race paths not tested in this session. |
| Theme toggle | Light and dark theme selections observed and captured at all three widths. |
| Calendar | Selected 24 January 2027 and observed the Marina Lights agenda at all three widths. |
| Dashboard | Dashboard showed local sample booking entries and derived totals at all three widths. |
| QR ticket and print layout | QR SVG rendered with its booking reference and sample warning; print-media layout captured. Native print preview and download remain untested. |
| Error handling, keyboard accessibility, reduced motion | No fresh comprehensive keyboard, screen-reader, reduced-motion, storage-failure, or route-error audit. |

The checklist below records prior manual results as they were originally documented. Keep their historical date and environment attached when citing them.

Project: EventEase  
Test date: 11 December 2026  
Test environment: Local production build preview (`http://127.0.0.1:4173/`), Chrome 158.0.8127.109 and Edge 158.0.4370.61. Browser viewport sizes were set to 375px, 768px, and 1280px. The browser checks used an isolated test profile and sample booking details.

| Test Case ID | Feature | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| RSP-01 | Home and cards | Open homepage at 375px | One event card per row; no horizontal overflow | 8 cards displayed in one column; document width matched the 375px viewport | Pass |
| RSP-02 | Home and cards | Open homepage at 768px | Two event cards per row; no horizontal overflow | 8 cards displayed in two columns; no overflow | Pass |
| RSP-03 | Home and cards | Open homepage at 1280px | Three event cards per row; no horizontal overflow | 8 cards displayed in three columns; no overflow | Pass |
| RSP-04 | Search and filters | Check controls at 375px, 768px, 1280px | Controls fit the viewport and remain usable | Controls fit within their content area at all three widths; no document overflow | Pass |
| RSP-05 | Event details | Open an event at all three widths | Details and actions remain visible without horizontal overflow | Event details rendered at 375px, 768px, and 1280px; no overflow | Pass |
| RSP-06 | Wishlist | Check empty and populated Wishlist at all widths | Page and saved cards fit each viewport | Both states rendered without overflow; populated card grid used one, two, and three columns | Pass |
| RSP-07 | Booking form | Open booking form at all three widths | Form and summary fit without horizontal overflow | Form and summary rendered without overflow at all widths | Pass |
| RSP-08 | Confirmation | Open a saved confirmation at all three widths | Confirmation details fit without horizontal overflow | Confirmation rendered without overflow at all widths | Pass |
| SRCH-01 | Search | Search for “Marina Lights” | Matching event appears immediately | One matching card appeared | Pass |
| SRCH-02 | Search | Search for a nonexistent title | Empty state appears | “No events found” empty state appeared | Pass |
| SRCH-03 | Search | Clear the search and filters | All events return | All 8 events returned | Pass |
| FIL-01 | City filter | Select Chennai | Only Chennai events appear | 2 events appeared | Pass |
| FIL-02 | Category filter | Select Technology with all cities selected | Only Technology events appear | 1 event appeared | Pass |
| FIL-03 | Price filter | Select Free Events | Only zero-price events appear | 2 events appeared | Pass |
| FIL-04 | Price filter | Select Paid Events | Only events with price above zero appear | 6 events appeared | Pass |
| FIL-05 | Combined filters | Combine Chennai, Music, and “Marina” title search | Only the event matching every criterion appears | 1 event appeared | Pass |
| SORT-01 | Sorting | Sort by earliest date | Earliest event appears first | Marina Lights Music Festival appeared first | Pass |
| SORT-02 | Sorting | Sort by latest date | Latest event appears first | Stargazing at Ananthagiri Hills appeared first | Pass |
| SORT-03 | Sorting | Sort by lowest price | Lowest-priced event appears first | Calm Mornings: Garden Yoga (Free) appeared first | Pass |
| SORT-04 | Sorting | Sort by highest price | Highest-priced event appears first | Future Founders Summit appeared first | Pass |
| WISH-01 | Wishlist | Add an event from its card | Event is saved and count updates | Event appeared in Wishlist and navbar count showed 1 | Pass |
| WISH-02 | Wishlist | Refresh after saving | Saved event remains | Saved event remained after refresh | Pass |
| WISH-03 | Wishlist | Remove saved event | Event is removed; empty state appears | Event disappeared and empty state appeared | Pass |
| BOOK-01 | Booking | Submit the empty form | Required-field errors appear and submission is prevented | Four field errors appeared; focus moved to Full Name | Pass |
| BOOK-02 | Booking | Enter an invalid email | Email format error appears | “Enter a valid email address.” appeared | Pass |
| BOOK-03 | Booking | Enter a phone number shorter than 10 digits | Phone error appears | “Enter exactly 10 digits, using numbers only.” appeared | Pass |
| BOOK-04 | Booking | Enter ticket quantity 0 | Minimum quantity error appears | “Ticket quantity must be at least 1.” appeared | Pass |
| BOOK-05 | Booking | Enter ticket quantity 7 | Maximum quantity error appears | “You can book up to 6 tickets.” appeared | Pass |
| BOOK-06 | Booking | Request 2 tickets when 1 seat is available | Seat limit blocks submission with a clear message | Submission was blocked; message read “Only 1 seat is currently available.” | Pass |
| BOOK-07 | Booking | Submit valid details and 2 tickets | Confirmation and unique sample booking ID appear | Confirmation page opened with an `EE-…` booking ID | Pass |
| BOOK-08 | Booking | Refresh the confirmation page | Confirmation details remain available | Confirmation and booking ID remained after refresh | Pass |
| BOOK-09 | Booking | Check seats after a successful reservation | Stored seat count decreases by booked quantity | In Edge production preview, one ticket changed the stored Chennai count from 240 to 239 | Pass |
| NAV-01 | Mobile navigation | Open the menu at 375px and follow Wishlist | Menu opens, navigation works, menu closes | `aria-expanded` changed to true, Wishlist opened, then state returned to false | Pass |
| XBR-01 | Chrome | Run search, filters, sorting, Wishlist, booking, and responsive checks | Core flows work in Chrome | Requested functional cases passed in Chrome 158.0.8127.109 | Pass |
| XBR-02 | Edge | Run search, city filter, Wishlist persistence, booking, and responsive checks | Core flows work in Edge | Search, Chennai filter, favourite refresh/removal, booking focus, confirmation refresh, and 375/768/1280px layouts passed in Edge 158.0.4370.61 | Pass |
| XBR-03 | Firefox | Check browser availability | Record whether Firefox can be tested | Firefox was not installed; Chrome and Edge were tested | Not available |
| BUILD-01 | Production build | Run `npm run build` after source fixes | Vite production build succeeds | Vite transformed 48 modules and completed successfully | Pass |

## Screenshot evidence

The `Screenshots/` folder contains actual Chrome captures from the local production preview:

- `Homepage_375px.png`, `Homepage_768px.png`, and `Homepage_1280px.png` are viewport captures.
- `Homepage_375px_FullPage.png`, `Homepage_768px_FullPage.png`, and `Homepage_1280px_FullPage.png` show the full page and event cards.
- `EventDetails_1280px.png`, `Wishlist_Empty_1280px.png`, and `BookingForm_1280px.png` show the corresponding pages.

No screenshot was simulated or edited.
