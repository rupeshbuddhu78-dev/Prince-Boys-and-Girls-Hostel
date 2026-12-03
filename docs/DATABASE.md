# MongoDB design and branch isolation

The server uses Mongoose and the caller-provided `MONGODB_URI`. Mongo must be configured by the operator outside source control. Use a replica set for multi-document transactions and bed allocation. All real business records are branch-owned unless explicitly global. Every branch-owned read/write must derive `branchId` from authenticated user membership server-side; branch selector values from a browser are filters, not authority.

## Current collections

`branches` (active branch, boys/girls type, locality, contact and rates); `users` (Argon2 hash, role, state and branch memberships); `beds` (room number, category, bed label, rent, occupant); `bookings` (non-binding enquiry, branch, preference, joining date and review status); `students` (user, branch, unique ID slot, guardian, education, admission state and staff-set fees); `expenses` (branch, category, amount, bill, approver state); `payments` (append-only payment record with idempotency key); `auditlogs` (actor, branch, action, entity and timestamp).

Indexes: user email; phone; branch/active; branch/room/bed label unique; branch/status/creation date for bookings; branch/timestamp for audit; idempotency key for payments. Add indexes only for observed query patterns and review write cost.

## Planned collections before full rollout

Guardians, private studentDocuments, roles, permissions, feeStructures, invoices, paymentRefunds, financialAdjustments, securityDeposits, expenseCategories, utilityBills, staff, staffAttendance, salaries, messMenus, groceryPurchases, inventory, inventoryTransactions, maintenanceRequests, attendance, leaveApplications, visitorLogs, complaints, notices, notifications, documents, websitePages, seoMetadata, settings, refreshTokens and loginEvents.

## Data rules

Admission status is not Active until staff approves and allocates an available bed, chooses applicable fees and records the decision. Students cannot choose approved fees. Occupancy changes must be atomic and have allocation history. Payments and audit history must be append-only; corrections use adjustment/refund entries. Refundable deposits are kept as liabilities, not ordinary income. Mask PII in staff screens and collect identity proof only if necessary. Use private encrypted storage for sensitive identity media and maintain access logs, retention and deletion handling.
