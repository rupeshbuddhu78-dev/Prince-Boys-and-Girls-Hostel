# Patna Hostel ERP — Architecture & Design Plan

## Scope and delivery boundary

First release: polished public accommodation website, live branch/room search, booking enquiry workflow, account-based student area, and owner/branch operations console covering branches, rooms/beds, admissions, fees, payments, expenses, staff, mess, notices, complaints, leave/outpass and reports. Provide an API-first modular monolith with OpenAPI docs, database schema, migrations/seeds, environment template, tests and deployment notes. This source package is a strong first release, not a claim of complete commercial production readiness, security certification, backup/restore completion or a tested 10,000-concurrent-user target.

### Material platform constraint

The managed project database is MySQL-compatible (not MongoDB), and is already enabled. Use MySQL with normalized tables, foreign keys, scoped queries and migrations to make this initialized project genuinely runnable. Document a future Mongoose adapter/migration route rather than falsely labelling MySQL storage as MongoDB. Payment gateway, WhatsApp, SMS, email provider, Cloudinary and private identity-document vault remain disabled until their providers, keys, legal requirements and production policies are configured. No test branch is represented as a real operating Patna location; seed data is explicitly sample/demo.

## Architecture

- **Web client:** React + Vite + TypeScript, Tailwind, React Router, TanStack Query, React Hook Form and Zod. Public pages are distinct from authenticated role workspaces. APIs live under `/api/v1`; all client navigation uses relative routes.
- **API server:** Express + TypeScript modular monolith. Feature modules own routes, input schemas, services and data access. JWT access sessions use short lifetimes; passwords are Argon2id; rate limiting, helmet, strict CORS, validation, audit events and server-side RBAC/branch membership are enforced. Never trust client-supplied branch/role fields.
- **Database:** managed MySQL over `DATABASE_URL`, short-idle pooled connection, versioned SQL migration and explicit optional seed. All branch records carry `branch_id`; finance entries use immutable transaction history and adjustments, and refundable deposits are liabilities, not revenue. Booking allocation uses transactions plus row locks/unique constraints to prevent a bed being allocated twice.
- **Integrations:** provider adapters with disabled-by-default configuration; secrets stay server-side. Sensitive identity documents must use separately configured private access-controlled storage, not public media URLs.
- **Operations:** container-ready deployment configuration, health endpoint, structured logging and OpenAPI document. External Redis/jobs, SMS, payment, email and Cloudinary are integration points requiring configuration.

## Data architecture (initial relational schema)

`users` (identity, Argon2 hash, status, role), `branches` (type, locality, address, contact, active), `user_branch_roles` (user/branch/role/permissions), `rooms` (branch, floor, label, category, capacity, rent, facilities), `beds` (room, label, state), `students` (user, branch, student number, structured admission/profile state), `guardians`, `student_documents` (private storage key, type, masked metadata, consent/retention), `bookings` (branch/room preference/date/status/expiry), `admissions` (branch/student/status/approved charges), `invoices`, `payments` (append-only provider/offline references and idempotency), `financial_adjustments`, `security_deposits` (liability ledger), `expenses` (branch/category/vendor/proof/approval), `staff`, `staff_attendance`, `salaries`, `mess_menus`, `grocery_purchases`, `inventory`, `attendance`, `leave_applications`, `visitor_logs`, `complaints`, `notices`, `notifications`, `audit_logs`, `website_pages`, `seo_metadata`, `settings`, `sessions`, and `refresh_tokens`. IDs and timestamps are explicit; useful unique and composite indexes include branch/status/date, branch/student, branch room/bed label, student invoice period, payment idempotency key, and active bed allocation.

## Security and boundary design

Every protected service resolves the authenticated user and permitted branch IDs from server-side records. Branch filters are mandatory at query boundaries and enforced again in services; owner-level consolidated access is explicit. Student endpoints constrain data to the session student. Admission fees are chosen by authorized staff, never self-approved by a student. Document endpoints deny public access and log reads. Webhook signatures and idempotency are required before enabling payment providers. Avoid storing Aadhaar/PAN by default.

## Design system

Three rare-tail alternatives considered: (1) forest-and-sand hospitality editorial (0.08); (2) indigo campus utility (0.06); (3) monochrome brutalist operations (0.04). Selected: **forest-and-sand hospitality editorial**.

- **Design movement:** contemporary Indian hospitality editorial with calm, residential warmth.
- **Core principles:** human and reassuring; operational clarity; high contrast and legible hierarchy; mobile-first task completion.
- **Color philosophy:** deep pine green conveys trust and home; warm ivory and sand reduce institutional harshness; restrained saffron/coral signals action and status.
- **Layout paradigm:** expansive asymmetric public storytelling, followed by compact card/data workspaces; mobile controls collapse into a drawer or bottom tabs.
- **Signature elements:** softly rounded forest-green call-to-action; thin amber rules; image-led branch cards with locality chips.
- **Interaction philosophy:** direct, calm, status-forward feedback; confirm destructive or financial actions; make next steps visible.
- **Animation:** short 160–240 ms easing on navigation/cards; subtle hero reveal; respect reduced-motion; never animate operational metrics excessively.
- **Typography:** Manrope for headings and Inter/system sans for data/body; large editorial hero display, compact label and tabular-number conventions for finance.
- **Brand essence:** a dependable Patna residence network helping students and families find a suitable bed; warm, clear, dependable.
- **Brand voice:** reassuring and specific. “A place to settle in, close to where your next chapter begins.” “Choose your branch and room preference; our team will confirm availability.”
- **Wordmark/logo:** custom simple doorway monogram with two offset vertical strokes and a small leaf/roof accent beside a clean wordmark.
- **Signature color:** deep pine `#174B3A`.

## Project structure

```text
hostelerp/
  src/                 React app, route layouts, feature views, reusable UI
    components/        Navigation, forms, status chips, tables, cards
    data/              Sample-only presentation fixtures
    lib/               API client, validation and session helpers
    pages/             Public, admin and student routes
  server/              Express API, auth, middleware and feature services
  db/                  SQL migrations, indexes and optional demo seed
  docs/                API, security, deployment and provider integration notes
  public/              Route manifest, robots/sitemap and public imagery
  plan.md               Architecture and design decisions
  TODO.md               Full-scope outcome/acceptance tracking
  README.md             Setup, run, configuration and known gaps
  .env.example          Non-secret configuration template
```

## Roadmap

1. Architecture/schema/API plan and directory layout.
2. Security foundation, branch scoping, health endpoint and database migration.
3. Public content, branch search, room/rate display, booking request and registration flow.
4. Role-aware student workspace and owner operations console.
5. Fees/payments ledger, expenses, utility bills, deposits, staff and mess workflows.
6. CMS/SEO, integration adapters, API documentation and deployment packaging.
7. Typecheck/build, migrations and API checks, review requirements coverage, ZIP source.

The sequence establishes shared foundations before feature screens. Provider activation, live identity-document capture, real booking confirmations, and performance claims remain explicitly gated on credentials and independent testing.
