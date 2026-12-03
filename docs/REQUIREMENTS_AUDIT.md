# Requirements audit — 3 December 2026

This review compares the uploaded implementation brief with the current source after commit `bc77c9a`. The app is a functional starter, not yet a complete hostel ERP or a complete match for the uploaded scope.

## Current foundation

The application has a responsive React/Vite public site, homepage content API and owner CMS, branch editor, separate boys/girls listings, booking enquiry and registration/login routes, MongoDB/Mongoose models for branches, users, beds, bookings, students, payments, expenses and audit logs, and selected protected API operations. The homepage blank-screen bug from the invalid Open Graph selector is fixed in `bc77c9a`.

## Main gaps found

- **Public pages:** Distinct pages are still missing for the director's message, hostel details, facilities, gallery, testimonials, feedback, rules and online payments. Food, FAQ and booking-status routes are still placeholders or previews. Many header/footer actions are absent or inert. The user-provided reference shows navigation categories for About, Director Desk, branches, Gallery, Booking, Food Menu, Contact, Feedback and Pay Now; this is used only as a structural reference, not as branding or a design to copy. [1]
- **Booking and data:** Booking requests are enquiries, not reservations. They currently lack a reference-code status lookup and guardian fields. Approval does not allocate a bed; there is no transactional capacity check or integration/concurrency test. Keep availability informational until a safe allocation workflow is built.
- **Dashboards and access:** The CMS and branch forms have persisted paths. Most admin tabs and the student dashboard are illustrative placeholders. The API has real role checks on selected endpoints, but the browser dashboard gate is only a display check and there is no logout/revocation workflow. Newly registered pending accounts should not be able to sign in before approval.
- **Content and seed data:** The CMS currently covers brand/navigation, hero/about copy and images, short menu lines, gallery URLs and contact data. It does not provide structured weekly menu, facility, testimonial, feedback or contact-enquiry management. There is no `seed.js`; keep any future seeding development-only, idempotent and blocked in production. Do not deploy fixed demo passwords.
- **SEO and tests:** `robots.txt` exists, but the sitemap is empty and route-specific metadata/canonical/structured data are absent. Four unit tests exist; there is no browser end-to-end coverage. Verify mobile navigation, focus states, all links/buttons, image loading and backend authorization.

## Safe implementation order

1. Add missing public information routes and functional enquiry/status flows without asserting unverified business facts.
2. Expand persistent content types and owner/admin CRUD, then add branch-scoped room and bed records.
3. Implement booking review and atomic allocation with tests before describing a bed as reserved.
4. Complete authentication/session lifecycle and replace dashboard placeholders with persisted views/actions.
5. Add production-safe SEO, responsive/accessibility checks, and end-to-end tests. Only enable payment processing after verified merchant-provider credentials and webhooks are configured.

## Reference

[1]: https://vinayhostel.com/ "Vinay Hostel public website"
