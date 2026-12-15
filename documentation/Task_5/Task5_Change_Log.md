# Task 5 Change Log

## Live browser evidence — 15 December 2026

- Captured 45 feature-state screenshots from the running Vite app in Chrome 158.0.8127.109 at 375px, 768px, and 1280px; added six additional selected-calendar/dashboard captures and organized five same-session copies for the Task 6 walkthrough.
- Captured homepage, advanced filters, matching suggestions, empty results, recommendations, calendar, wishlist, event details, empty-form validation, sample booking confirmation, QR ticket, print-media layout, and light/dark themes.
- Browser assertions and untested areas are listed in `Task5_Test_Checklist.md`. Print-media capture is not evidence of the native Chrome print-preview dialog or a physical print.
- No application source code or runtime behavior was changed. Three local sample bookings were created in the temporary Chrome test profile for confirmation, ticket, and dashboard evidence.

## Documentation refresh — 15 December 2026

- Audited current routes, components, contexts, utilities, event data, dependencies, tests, existing evidence, and repository remote.
- Updated the README and Task 1/2/5/6 Markdown records; added Task 3 and Task 4 implementation notes and screenshot evidence folders; added a 2–3-page-length Markdown final report and refreshed the walkthrough, AI usage log, and image credit status.
- No application source files were modified.
- Verification for this refresh: production build succeeded; all 9 Node utility tests passed; Oxlint completed with five React Fast Refresh export warnings. See the dated current verification section in `Task5_Test_Checklist.md`.
- Existing `Task6_Final_Report.docx` and `Task6_Final_Report.pdf` are older exports and were not regenerated; the updated report source is `Task6_Final_Report.md`. Export fresh Word/PDF copies before submitting those formats.

## Bug 1: Singular seat availability message used the plural form

- **Problem:** When only one seat remained, the booking form displayed “Only 1 seats are currently available.”
- **Root cause:** The validation message always used the plural noun “seats.”
- **Fix:** Added singular/plural wording for both client-side quantity validation and the last-moment seat availability check.
- **Verification:** In Chrome, requesting 2 seats when 1 remained was blocked and displayed “Only 1 seat is currently available.” The booking page remained usable.

## Bug 2: Invalid form submission did not move keyboard focus to an error

- **Problem:** After submitting an empty booking form, focus stayed on the submit button. Keyboard users had to search the form to find the first missing value.
- **Root cause:** Validation showed field errors but did not direct focus to an invalid input.
- **Fix:** Added input refs and focus the first invalid field after validation fails.
- **Verification:** Empty submission focused `booking-name` in both Chrome and Edge; the four field errors remained associated with their inputs.

## Improvement: Accessibility and search-result metadata

- Lighthouse identified low-contrast secondary event text and card links whose custom accessible name replaced their visible text. The event card link no longer overrides its name, and secondary text colors were darkened slightly while keeping the existing color palette and layout.
- Added a concise homepage meta description and a valid `public/robots.txt`.
- **Verification:** Production Lighthouse checks for color contrast, label/name matching, meta description, and robots.txt all passed. Final Accessibility and SEO scores were 100.

## Files changed for Task 5

- Modified `src/pages/BookingForm.jsx` — seat grammar and first-invalid-field focus.
- Modified `src/components/EventCard.jsx` — preserve visible text in the link’s accessible name.
- Modified `src/styles/global.css` — improve contrast of secondary event text.
- Modified `index.html` — descriptive page title and meta description.
- Added `public/robots.txt` — valid crawler rules.
- Added the three Task 5 documentation files and actual screenshots under `documentation/Task_5/`.

No event records, React Router configuration, package dependencies, or existing Task 1–4 features were removed.
