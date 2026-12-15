# Task 4 — Event details, wishlist, booking, and sample tickets

## Event details and wishlist

`EventDetails.jsx` shows the event description, date/time, city, venue, locally available seats, price, and similar events. `FavoriteButton.jsx` toggles an event. `EventStoreContext.jsx` persists favorite IDs under `eventease-favorite-ids`; the wishlist page derives saved event records from the catalogue and offers populated and empty states. Favorites are local to the browser profile.

## Booking and validation

`BookingForm.jsx` requires a non-empty name, a basic valid email format, exactly ten numeric phone digits, and an integer quantity from one through six. It checks the currently displayed locally stored seat count, computes the total, associates field errors with inputs, and moves focus to the first invalid field. `createBooking` repeats quantity and seat checks before saving, creates a sample booking ID, decrements the local seat override, and records the booking. A changed seat count returns an availability error.

Bookings, seat overrides, and favorites are stored in localStorage (`eventease-bookings`, `eventease-available-seats`, and `eventease-favorite-ids`). They are not sent to a server and do not represent real inventory. No payment details are requested and no payment is processed. Clearing browser storage removes this sample state.

## Confirmation, dashboard, and ticket

The confirmation route looks up the booking by ID in local browser state and shows the summary. `/dashboard` derives booking history and analytics from that same state. `/tickets/:bookingId` renders a sample ticket and SVG QR whose value is only `EVENTEASE:TICKET:1:<bookingId>`. The code is not checked at an entrance. Print invokes the browser print dialog; Download Ticket creates a standalone HTML ticket file. Missing/invalid local booking records lead to an unavailable state.

## Screenshot evidence

`Screenshots/README.md` indexes the fresh `Final_Task4_*.png` captures at 375px, 768px, and 1280px for wishlist, event details, empty-form validation, confirmation, and the QR ticket. Earlier `Task4_*.png` and unprefixed captures remain unchanged. Print-media captures show the print stylesheet, not Chrome's native print-preview dialog. Actual booking-validation and ticket QA scope, including unverified limits, is recorded in `../Task_5/Task5_Test_Checklist.md`.

## Manual verification checklist

- [ ] Open details, toggle favorite, refresh, and check wishlist persistence/removal.
- [ ] Submit empty and malformed values; check associated errors and first-invalid focus.
- [ ] Check quantity limits, zero seats, and last-moment availability handling.
- [ ] Submit valid sample details, confirm stored summary/seat reduction after refresh.
- [ ] Open dashboard and QR ticket; verify QR contains only booking reference.
- [ ] Exercise print and HTML download; check error messaging when unavailable.

This list describes checks to perform; it does not claim new manual checks were performed during documentation work.
