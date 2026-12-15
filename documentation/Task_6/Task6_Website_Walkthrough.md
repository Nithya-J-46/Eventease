# EventEase - Website walkthrough

This walkthrough follows the implemented visitor journey. The catalogue, bookings, seats, and QR tickets are local samples; the app does not take payment or validate venue entry.

## Start the application

From the project root, run `npm ci`, then `npm run dev`. Open the local address printed by Vite. The final screenshot set includes captures at 375px, 768px, and 1280px. See the [Task 6 screenshot index](Screenshots/README.md) for all states and the retained earlier evidence.

## 1. Home and navigation

The header links to Discover, Dashboard, and Wishlist and includes the theme control. On mobile, use the menu button to expand navigation. The homepage continues from the editorial hero through interest selection, recommendation/trending/recent-event collections, the calendar, and event discovery.

![Final homepage at 1280px](Screenshots/Final_Task6_Homepage_1280px.png)

![Final homepage at 375px](Screenshots/Final_Task6_Homepage_375px.png)

## 2. Personalization and calendar

Choose interest chips to tailor recommendations. Opening event details records a recently viewed item. Interest preferences and recent views use browser localStorage when available. In the calendar, use month arrows or Today, select a marked date to see its agenda, and use keyboard controls to move through dates.

![Personalized recommendations](Screenshots/Final_Task6_Recommendations_1280px.png)

![Selected-date calendar agenda](Screenshots/Final_Task6_Calendar_1280px.png)

## 3. Search and filters

Scroll to event discovery. Search event information and choose a suggestion. Recent search terms can be selected or cleared. Combine city, category, entry type, date bounds, and ticket-price bounds; choose a sort order. Remove active filters or clear all. A no-match query displays an empty state.

![Advanced event discovery controls](Screenshots/Final_Task6_AdvancedFilters_1280px.png)

The Task 3 screenshot folder also contains separate suggestion and empty-state captures at all three viewports.

## 4. Event details and wishlist

Open an event card to review its description, venue, date/time, price, locally available seats, and similar events. Use the heart control to save it, then open Wishlist. Favorite state is local to the current browser profile.

![Event details](Screenshots/Final_Task6_EventDetails_1280px.png)

![Populated wishlist](Screenshots/Final_Task6_Wishlist_1280px.png)

## 5. Sample booking and ticket

Choose the booking action while local sample seats remain. The form checks name, email, ten numeric phone digits, and a whole quantity from one through six. A successful submission opens a confirmation and local booking reference. No payment occurs. Open the digital ticket from the confirmation or Dashboard. The QR contains the booking reference only and is not an admission credential. Ticket HTML download and print styling are provided; native Chrome print preview and physical printing remain unverified.

![Booking confirmation](Screenshots/Final_Task6_BookingConfirmation_1280px.png)

![Sample QR ticket](Screenshots/Final_Task6_QRDigitalTicket_1280px.png)

## 6. Dashboard

Dashboard summaries and charts derive from local bookings and saved events. The page also presents upcoming bookings, ticket links, category insights, recent booking activity, and quick actions.

![Dashboard with sample local bookings](Screenshots/Final_Task6_Dashboard_1280px.png)

## Routes and local data

- `/` - discovery and event listing
- `/events/:id` - event details
- `/events/:id/book` - sample booking form
- `/booking-confirmation/:bookingId` - sample confirmation
- `/tickets/:bookingId` - sample digital ticket
- `/wishlist` - saved events
- `/dashboard` - booking history and derived analytics

The catalogue is in `src/data/events.json`. Favorites, bookings, seat overrides, interests, recent searches, recently viewed IDs, and the selected theme are stored in browser localStorage where available. They are not synchronized to a server or another device.

## Design and assessment evidence

The [Task 1 final wireframe](../Task_1/Task1_Final_Wireframe.png) documents the implemented desktop homepage, mobile homepage, event discovery controls/results, and dashboard in low-fidelity form. The original concept files are retained in [Task_1/Original_Wireframes](../Task_1/Original_Wireframes/). The final screenshot indexes are in [Tasks 2](../Task_2/Screenshots/README.md), [3](../Task_3/Screenshots/README.md), [4](../Task_4/Screenshots/README.md), [5](../Task_5/Screenshots/README.md), and [6](Screenshots/README.md).
