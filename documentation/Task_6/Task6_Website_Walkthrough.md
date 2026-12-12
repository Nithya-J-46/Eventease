# EventEase Website Walkthrough

This guide helps a faculty reviewer follow the main EventEase user journey. The screenshots are actual browser captures from Task 5 checks and the current local application. Event information is fictional; bookings are samples and do not take payment.

## Start the website

1. Open a terminal in the project root.
2. Run `npm ci` once to install the locked dependencies.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Use the desktop first, then resize the viewport to 768px and 375px.

## 1. Homepage and navigation

The homepage starts with the EventEase header, hero banner, and an Events link. On mobile, open the hamburger button to reveal Events and Wishlist navigation. Full-page images show the layout through the event cards and footer.

![Desktop homepage at 1280px](Screenshots/Homepage_1280px.png)

![Full desktop homepage with event cards](Screenshots/Homepage_1280px_FullPage.png)

![Mobile homepage at 375px](Screenshots/Homepage_375px.png)

![Mobile navigation menu open](Screenshots/Mobile_Menu_Open_375px.png)

![Full mobile homepage with event cards](Screenshots/Homepage_375px_FullPage.png)

## 2. Event cards

Scroll to “Events worth stepping out for.” Each reusable card shows the event image, title, category, date, city, venue, and price or Free label. Select a card to open its details. Use the heart button to save it to Wishlist.

The grid displays one column on mobile, two on tablet, and three on desktop. The Task 1 wireframe shows the original low-fidelity desktop and mobile plan.

![Task 1 desktop and mobile wireframe](Screenshots/Task1_Wireframe.png)

## 3. Search, filters, and sorting

Type an event title into Search events to filter immediately. Use City, Category, and Price to narrow the list; combine controls to refine further. Select a Sort by option to order by date or price. The result count updates with the matching events. If no events match, the page shows “No events found” and a Clear All Filters button.

The screenshot shows the actual Chennai filter result with two event cards.

![Homepage with Chennai filter selected](Screenshots/Search_Chennai_Filter_1280px.png)

## 4. Event details

Open an event card to review its image, description, category, date, time, city, venue, ticket price, and available seats. Add or remove the event from Wishlist, or choose Book Now. Back to Events returns to the event list.

![Event details page](Screenshots/EventDetails_1280px.png)

## 5. Wishlist

Select Wishlist in the header to see saved event cards. Use the heart button to remove an event. When no events are saved, the page displays an empty message and an Explore events button.

![Populated Wishlist page](Screenshots/Wishlist_Populated_1280px.png)

![Empty Wishlist page](Screenshots/Wishlist_Empty_1280px.png)

## 6. Booking form

Choose Book Now for an event with seats available. Enter a name, valid email, 10-digit phone number, and whole ticket quantity from 1 to 6. The form checks seat availability and updates the total as quantity changes. Free events have a zero total. No payment details are requested.

![Booking form and event summary](Screenshots/BookingForm_1280px.png)

## 7. Booking confirmation

Submit valid sample details to see the confirmation ID, customer and event summary, ticket quantity, and total. Refreshing the confirmation route retains the sample booking in localStorage. The page states that no payment was processed.

![Actual sample booking confirmation](Screenshots/BookingConfirmation_1280px.png)

## 8. Mobile responsiveness

Resize the browser to 375px, 768px, and 1280px. The card grid uses one, two, and three columns respectively, and the navigation becomes a hamburger menu on mobile. Task 5 checks found no horizontal overflow on the homepage, event details, Wishlist, booking form, or confirmation at those widths.

## Implementation notes

- Routes: `/`, `/events/:id`, `/events/:id/book`, `/wishlist`, and `/booking-confirmation/:bookingId`.
- Event records live in `src/data/events.json`; local SVGs are resolved by Vite.
- Favourites, sample bookings, and seat overrides use browser localStorage, so they are not shared across devices.
- The app has no backend, account system, real inventory, payment gateway, or deployed URL.