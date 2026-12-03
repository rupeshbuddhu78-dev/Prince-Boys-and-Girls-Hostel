# Security and privacy notes

## Implemented in this starter

- Argon2id password hashes for student registration; no plaintext storage.
- Short-lived HMAC-signed JWT access token generation and verification.
- Zod schema validation for user registration, bookings, branches, expenses and review actions.
- Role authorization for API groups; server-side branch membership checks before staff branch operations.
- Mongoose schema constraints, unique email/bed labels, amount checks, branch indexes and audit events for selected writes.
- Helmet defaults, explicit frontend CORS origin and rate limits on login/booking intake.
- No public link or public Cloudinary upload for identity documents.

## Required before production

1. Implement secure refresh-token rotation/reuse detection, revocation and session-management. Prefer `httpOnly; Secure; SameSite=None` cookies for an HTTPS embedded Preview and production if cookie-based; use CSRF defenses for state-changing requests. Review browser third-party-cookie constraints.
2. Add owner/admin MFA, login anomaly tracking, account recovery and email/mobile verification. Complete onboarding and privileged bootstrap with a single-use, audited procedure.
3. Complete RBAC and verify branch ID scope for every query/aggregate, including exports, uploads, user search, report filters and audit access. Students must be hard-scoped to their own `userId` and branch.
4. Booking-to-bed admission must use a MongoDB replica-set transaction and atomic compare-and-set or unique occupancy constraints. A booking enquiry is not a bed reservation.
5. Payment provider integration requires server-held secrets, verified provider webhook signatures, idempotency, reconciliation, duplicate/replay tests and append-only financial entries. Record corrections as adjustments; security deposits are liabilities and not revenue.
6. Identity docs are optional. Do not request Aadhaar/PAN by default. Before any uploads, use encrypted private object storage, short-lived authorized downloads, role/branch checks, masked metadata, encryption at rest and in transit, access logs, consent, purpose limitation and deletion/retention automation.
7. Configure real privacy, terms, refunds/cancellation and safeguarding notices with appropriate professional review. Do not enable forms collecting real data until notices are published.
8. Protect secrets in a secret manager, rotate compromised values, enforce network ACLs and least-privilege Mongo users. Review error messages/logs for PII leakage.
9. Add CSP and a formal security header review, upload content/size/MIME inspection, malware scanning for documents, anti-CSRF, NoSQL injection tests, output escaping, dependency audit and independent penetration test.
10. Configure backups and rehearse restores; audit immutability/retention; alerting, tracing, incident response and data breach procedures.
11. Test the app against concurrency with k6; do not claim 10,000 concurrent users without controlled load tests and capacity evidence.

The current dashboard UI is not authenticated by a real browser session yet; never expose it as a private production dashboard until login flow, server-enforced identity and browser session handling are completed. API role middleware is the security boundary, not hidden UI controls.
