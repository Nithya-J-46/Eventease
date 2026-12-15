# EventEase — Website walkthrough

This walkthrough follows the main visitor journey. The catalogue is fictional; bookings, seats, and QR tickets are browser-local samples. The app does not take payment or validate venue entry.

## Start the application

From the project root, run `npm ci`, then `npm run dev`. Open the local address printed by Vite. Resize the browser to 375px, 768px, and 1280px to compare layouts. Earlier screenshots are shown below; they are genuine prior captures, not captures from this documentation update.

## 1. Home and navigation

The header links to Discover, Dashboard, and Wishlist and includes the dark/light theme control. On mobile, use the menu button to expand the navigation. The home page continues from the hero to interest selection, recommended/trending/recent event collections, a calendar, and the full event list.

![Homepage at 1280px](Screenshots/Homepage_1280px.png)

![Full homepage at desktop width](Screenshots/Homepage_1280px_FullPage.png)

![Homepage at 375px](Screenshots/Homepage_375px.png)

![Mobile menu open](Screenshots/Mobile_Menu_Open_375px.png)

## 2. Personalization and calendar

Choose interest chips to tailor recommendations. Open event details to add that event to recently viewed. Both preferences and recent views persist in this browser when storage is available. In the calendar, use month arrows or Today, select a marked date to see its agenda, and use the keyboard date controls to move through days. These newer states have not yet been captured in this walkthrough; capture browser screenshots before submission if evidence is required.

## 3. Search and filters

Scroll to the event listing. Search by title or other event content and choose an optional suggestion. The search field remembers up to five recent terms. Combine City, Category, Free/Paid, event date bounds, and ticket price bounds; choose a sort order. Remove an individual active filter or choose Clear all. If no event matches, use the empty-state reset action. An existing screenshot shows the Chennai city filter.

![Chennai city filter screenshot](Screenshots/Search_Chennai_Filter_1280px.png)

## 4. Event details and wishlist

Open an event card to see description, venue, date/time, price, available sample seats, and similar events. Use the heart control to save it, then open Wishlist from the header. Remove saved events with the same control. The saved state is local to this browser profile.

![Event details](Screenshots/EventDetails_1280px.png)

![Populated wishlist](Screenshots/Wishlist_Populated_1280px.png)

![Empty wishlist](Screenshots/Wishlist_Empty_1280px.png)

## 5. Sample booking and ticket

Choose Book Now when local seats remain. Enter a name, valid email, exactly ten numeric phone digits, and a whole ticket quantity from one through six. The total updates with quantity. Submit to view a confirmation and booking reference; no payment occurs. Open the digital ticket from confirmation or Dashboard. Its QR contains only the booking reference, is not an admission credential, and can be printed or downloaded as HTML. Dashboard shows local bookings and derived summaries. Existing captures include the form and confirmation; the digital ticket/dashboard/QR and print/download states still need genuine screenshots.

![Booking form](Screenshots/BookingForm_1280px.png)

![Booking confirmation](Screenshots/BookingConfirmation_1280px.png)

## Routes and local data

- `/` — discovery and event listing
- `/events/:id` — details
- `/events/:id/book` — sample booking form
- `/booking-confirmation/:bookingId` — sample confirmation
- `/tickets/:bookingId` — sample digital ticket
- `/wishlist` — saved events
- `/dashboard` — booking history and derived analytics

The catalogue is in `src/data/events.json`. Favorites, bookings, seat overrides, interests, recent searches, recently viewed IDs, and chosen theme are stored in browser localStorage where available. They are not synchronized to a server or another device.

## Current browser screenshots

The new dated captures are organized by assessment task. The feature-state triplets show 375px, 768px, and 1280px widths. Ticket print screenshots use browser print-media emulation; they do not show Chrome's native print-preview dialog.

![Live homepage at 1280px](Screenshots/Task6_Homepage_1280px.png)

![Advanced event filters at 1280px](Screenshots/Task6_Search_AdvancedFilters_1280px.png)

![Dashboard with local sample bookings at 1280px](Screenshots/Task6_Dashboard_1280px.png)

![Sample QR ticket at 1280px](Screenshots/Task6_QRDigitalTicket_1280px.png)
