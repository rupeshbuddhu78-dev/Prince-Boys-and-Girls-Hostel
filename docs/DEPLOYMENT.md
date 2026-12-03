# Deployment notes

## Container/reverse proxy

The Express process serves API at `PORT` (default 3001). The Vite production client builds into `dist/`; configure the reverse proxy to serve `dist` for public SPA routes and direct `/api/*` to Express. Set the public client origin explicitly. Serve only over HTTPS and terminate TLS at a maintained proxy/load balancer. Health probe is `/api/v1/health` and includes dependency status.

## Startup checklist

1. Store secrets in the deployment secret manager; do not bake them into container layers.
2. Confirm MongoDB replica-set, authentication, TLS and network restrictions.
3. Validate schema/index initialization in staging before any production changes.
4. Use minimal OS image, non-root user, health check and dependency audit.
5. Configure backups and test a restore; centralize logs, traces and error alerts; minimize PII in logs.
6. Set security headers/CSP, CORS origins, cookie/session and CSRF policy for actual public domain.
7. Have actual branches, addresses, fees, house rules, privacy/refund notices and permission mappings approved before public launch.
8. Run API security, concurrent booking, backup/restore, device responsiveness and accessibility checks.
9. Run k6 load tests with a separate staging database. This package does not establish the 10,000 concurrent-user target.

A `Dockerfile` in the root is a basic container starting point; validate it against the intended host and proxy before production. Uploaded assets and durable data belong in persistent storage, never an ephemeral container filesystem.
