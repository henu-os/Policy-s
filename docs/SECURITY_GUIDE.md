# HENU OS Corporate Hub — Security Architecture Guide

## 1. Authentication & Session Security
- Passwords hashed with Node.js `crypto.scryptSync` + 16-byte random salt and verified with `crypto.timingSafeEqual`.
- Sessions are stored in the `Session` table with HMAC-SHA256 token hashes (`HttpOnly`, `SameSite=Lax` cookies).
- Suspended users (`status === "SUSPENDED"`) have all active sessions revoked immediately and are blocked from signing in (`403`).

## 2. Server-Side RBAC & Direct-URL Protection
- Every API route enforces `requireAuth()` / `requirePermission(module, action)`.
- `/api/policies/[id]/export` blocks unpublished policies (`403`), blocks `CLIENT` from non-client policies (`403`), and blocks `EMPLOYEE`/`INTERN`/`FREELANCER`/`INDEPENDENT_CONTRACTOR` from `SALES` policies (`403`).
- `/api/documents/[id]/download` enforces ownership, `PUBLIC` classification, or admin privilege before streaming files.
- `/api/super-admin` and `/api/super-admin/users` strictly require `roleKey === "SUPER_ADMIN"` (`ADMIN` receives `403`).

## 3. Immutable Audit Logging
All logins, logouts, password resets, user creations/suspensions, policy creations/edits/approvals/publications/acknowledgements, contract lifecycle transitions, signed-copy modifications blocked, and document downloads are recorded in `AuditLog`.
