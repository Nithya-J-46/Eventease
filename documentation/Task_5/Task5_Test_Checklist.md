# Task 5 Test Checklist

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