# Prince Boys and Girls Hostel — Multi-Branch Hostel ERP

A responsive starter for a private boys/girls student-residence operator: public branch discovery and booking enquiries, branch-scoped operations, student admission portal, finance/expense workflows and API-first Express service.

> **Production status:** this is a functional first release scaffold, not a certified/commercially complete ERP. Demo branch names/rates and dashboard snapshots are illustrative only. Remove them and enter real business data before publication. External providers and sensitive document collection are disabled. Do not use this for real payment processing or identity-document uploads until the security and provider steps in `docs/SECURITY.md` are completed.

## Stack

React 19, Vite, TypeScript, Tailwind CSS v4, React Router, TanStack Query, React Hook Form and Zod. API: Node 22+, Express 5, TypeScript, Mongoose 8, MongoDB, Argon2id, JOSE JWT, Helmet and rate limiting. The host-provided managed database is MySQL, but this project follows the owner-confirmed MongoDB/Mongoose stack and therefore does not use that managed database. Configure your own MongoDB URI when ready.

## Local setup

1. Install Node.js 22+, pnpm 11+ and MongoDB (local service or Atlas).
2. `cp .env.example .env`; set `MONGODB_URI`, replace both JWT secrets with independent random values of at least 32 characters, and optionally set `OWNER_EMAIL`, `OWNER_PASSWORD` (16+ characters), `OWNER_NAME` and `OWNER_PHONE` for a one-time owner bootstrap. Never commit `.env`.
3. `pnpm install`
4. `pnpm dev` starts Vite at port 3000 and Express at port 3001. Vite proxies `/api` to the API.
5. Check `GET http://localhost:3001/api/v1/health` (database field should be `connected` once Mongo is configured).
6. To add the five demo branches, room beds, five students and the seven-day menu to MongoDB, run `pnpm seed:demo` once while `MONGODB_URI` points at the target database. Login will not work until MongoDB is connected and an owner or seeded student exists.
7. `pnpm typecheck`, `pnpm test`, `pnpm build`.

No demo owner/password is seeded. Create a privileged owner through an audited, one-time operational bootstrap process before using admin endpoints; do not expose a public self-service owner registration route. Student registration requires an existing active branch and is saved as `Submitted`; authorized staff must approve it and set fees.

The demo seed creates five student records with IDs `PBH-DEMO-001` through `PBH-DEMO-005`. Their email addresses are `aarav.demo@princehostel.test`, `riya.demo@princehostel.test`, `aditya.demo@princehostel.test`, `ananya.demo@princehostel.test` and `rahul.demo@princehostel.test`; the seed prints the temporary demo password after completion. Change or remove these records before production use. The public branch API reads room availability from the `beds` collection, while the admin Website CMS stores the editable seven-day menu inside the MongoDB `sitecontents` record.

## Routes

Public: `/`, `/branches`, `/boys-hostels`, `/girls-hostels`, `/rooms`, `/booking`, `/about`, `/contact`, `/faq`, `/privacy`, `/terms`.
Portals: `/login`, `/registration`, `/student`, `/admin`, `/booking-status`. The client uses relative API path `/api/v1`.

## API overview

The documented endpoints are in `docs/openapi.yaml`. Current service includes health, public branches, student account/admission submission, password login, vacant bed categories, booking requests and authorized summary/branch/expense/booking review operations. A missing `MONGODB_URI` does not seed data or claim persisted writes: database-dependent actions fail and health reports `not-configured`.

## Database model

Initial Mongoose models are in `server/index.ts`; data architecture, tenant/branch boundaries and planned modules are in `plan.md`. All branch-scoped queries must derive membership server-side. Booking requests do not reserve or allocate beds. Actual allocation must use a MongoDB transaction with a conditional vacancy update/unique active assignment and retry-safe idempotency; the UI deliberately avoids claiming an enquiry is a reservation. Extend models/migrations carefully before live use. MongoDB transactions require a replica set (Atlas provides this).

## Security and operations

Read `docs/SECURITY.md` before launch. API uses Argon2id, Zod validation, short-lived signed access tokens, RBAC middleware, rate limits and security headers. Browser login now exchanges credentials for a bearer token and stores the short-lived session locally for the portal; refresh-token rotation, MFA, secure cookie sessions, login OTP, retention/deletion policy enforcement, provider webhooks, private upload vault, full module-permission UI, and independent penetration testing are still not included. Admin API routes enforce auth and branch membership. Do not call the UI a production security boundary.

For production configure HTTPS, strict origin allowlists, secure session-cookie policy, managed secret store, MongoDB least-privilege network rules, backups/restore rehearsals, audit-log retention, monitoring, error redaction, CSP review, privacy/legal disclosures, provider webhooks and load tests. `k6/` contains a starting test plan only. No 10k-concurrent-user performance claim is made.

## Integrations

`MONGODB_URI` is an environment variable owner-configured later. Cloudinary, Razorpay, WhatsApp Business Cloud, SMS and email variables are placeholders only; integration code/provider webhooks still require implementation and provider verification. Do not put secrets in React/Vite variables, Git, ZIP files, logs or screenshots. Public photos may use public CDN; Aadhaar/PAN and other identity documents must not use public Cloudinary URLs. Set a private, encrypted, access-controlled document vault and explicit consent/retention policy first.

## Hosting

Build static client with `pnpm build`; output is `dist/`. Run server using `pnpm start` with `PORT`, `MONGODB_URI`, JWT keys and `CLIENT_ORIGIN`. Use a reverse proxy to route `/api/*` to Express and SPA paths to the static build. `Dockerfile` is a deployment starting point, not a verified production image. Add TLS termination, health probing at `/api/v1/health`, backups, external log aggregation and upload storage before launch.

## Honest known gaps

This release does not claim the full final scope in the original brief. Current code includes a designed public site, booking enquiry API, registration/login primitives, simple branch-scoped operations API, Mongo schemas for core branch/student/bed/booking/payment/expense/audit records and owner/student dashboard UI. It does not include the full collections/modules, complete persistent CRUD for every dashboard item, real OAuth/MFA/refresh rotation, immutable accounting reconciliation and reports, PDF receipts/export, complete CMS/SEO administration, configured Cloudinary/WhatsApp/Razorpay/SMS/email, private document vault, or independent load/security tests. See `TODO.md` for acceptance status.
