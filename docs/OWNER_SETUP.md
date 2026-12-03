# First owner account

There is deliberately no default owner login and no public owner sign-up.

1. Configure `MONGODB_URI` in a secure environment and start the API once to check database connectivity.
2. In an isolated administrative shell, provide temporary environment variables `OWNER_EMAIL`, `OWNER_PASSWORD` (16+ chars), `OWNER_NAME`, and `OWNER_PHONE` along with `MONGODB_URI`.
3. Run `pnpm owner:bootstrap` once. It hashes the password with Argon2id, creates an active owner, rejects duplicate emails, and disconnects from the database.
4. Remove the temporary values from shell history or environment injection; do not put them in `.env`, Git or logs.
5. Sign in at `/login`. Add verified branch records, staff memberships, rates and user-approved public copy before opening booking/admission to real applicants.

The script creates an owner account only. It does not create branches, student records, sample addresses, prices or beds. Owner-level cross-branch reporting remains restricted to API role checks; test this with separate staging accounts before deployment.
