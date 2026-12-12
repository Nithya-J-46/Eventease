# Task 5 Change Log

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