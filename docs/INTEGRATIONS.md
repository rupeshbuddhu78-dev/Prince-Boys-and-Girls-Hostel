# Provider integrations (owner configuration required)

Provider environment names live in `.env.example` only; no values are present in the ZIP. Add production secrets to the deployment's secret manager, never to frontend variables or tracked files.

- **MongoDB:** configure `MONGODB_URI` in a managed secret store and create a least-privilege database user. Verify `GET /api/v1/health` returns `connected`; configure backup/restore and network allowlists.
- **Razorpay:** backend-only key ID/secret and webhook secret. Implement signature verification, event idempotency, duplicate delivery handling and reconciliation before accepting payments. Do not equate client success with settlement.
- **WhatsApp Cloud API:** provider app, approved templates, branch-specific sender IDs, consent and opt-out management. Keep access token server-side; log message result, provider ID and retry state.
- **SMS OTP / email:** choose a local-compliant provider; set rate limits, expiry, anti-enumeration behavior and delivery logs. Do not claim verified mobile/email until a provider callback succeeds.
- **Cloudinary:** use only for public/ordinary media after server-signed upload authorization; remove credentials from client and restrict transformations/allowed media. Do not put identity docs in public Cloudinary.
- **Private identity documents:** choose a separate access-controlled encrypted object store, private signed download flow, malware inspection, role review logs, consent, data retention and deletion before introducing uploads.
- **Redis/queues:** optional future horizontal scale for background messages and caching. Ensure durable writes remain in MongoDB; define idempotent retries and dead-letter handling.

SEO must target only real verified Patna branches/localities. Do not fabricate Google Business Profile links, addresses, phone numbers or branch opening dates. Set the public canonical origin and analytics/search-console IDs only after the brand's domain is configured.
