# Final System Architecture — HENU OS Corporate Policies & Terms

## 1. Scope & Boundaries

The application is strictly scoped to **creating, publishing, organizing, and reading company policies, terms, and conditions**. All unrelated operational modules (CRM, HRMS, Payroll, Attendance, Leave Applications, Invoices, Payments, Project Management, Support Tickets, and Agreement Generators) have been removed from routes, navigation, and UI.

---

## 2. Route & File Map

### App Pages (`src/app/`)
- `/` (`src/app/page.tsx`) — Landing / Portal entry
- `/public` (`src/app/public/page.tsx`) — Public Policy Reading Portal (no login required)
- `/employee` (`src/app/employee/page.tsx`) — Employee Policy Reading Portal (authenticated employee/contractor roles)
- `/client` (`src/app/client/page.tsx`) — Client Policy Reading Portal (authenticated `CLIENT` / `ADMIN` roles)
- `/admin` (`src/app/admin/page.tsx`) — Simple Admin Content Editor (`ADMIN` / `SUPER_ADMIN` only)
- `/policies/[id]` (`src/app/policies/[id]/page.tsx`) — Standalone readable/printable policy document view
- `/dashboard` (`src/app/dashboard/page.tsx`) — Role-based portal redirector

### API Endpoints (`src/app/api/`)
- `GET /api/health` — Database & service health check
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` — Session authentication (`scrypt` + HMAC-signed `HttpOnly` cookie)
- `POST /api/auth/forgot-password`, `POST /api/auth/confirm-reset`, `POST /api/auth/reset-password`, `POST /api/auth/mfa` — Password reset & MFA support
- `GET /api/search` — Portal-scoped full-text search respecting visibility and employment category restrictions
- `GET /api/policies`, `POST /api/policies` — Policy listing & draft creation
- `GET /api/policies/[id]`, `PATCH /api/policies/[id]`, `DELETE /api/policies/[id]` — Policy detail, versioned edit, and deletion
- `PATCH /api/policies/[id]/status` — Publish, Unpublish (`DRAFT`), Archive (`ARCHIVED`), and Restore (`DRAFT`)
- `GET /api/policies/[id]/export?format=pdf` — Authorized PDF export
- `POST /api/policies/acknowledge` — Employee policy acknowledgement recording

---

## 3. Data Model (`prisma/schema.prisma`)

- `User`, `Role`, `Permission`, `RolePermission`, `UserSession` — Authentication & server-side RBAC
- `PolicyDocument` — Policy content, metadata, `status` (`DRAFT` / `PUBLISHED` / `ARCHIVED`), `visibility` (`PUBLIC` / `PRIVATE`), `legalClassification` (`M` / `C` / `R`), `legalReviewStatus` (`NOT_REVIEWED` default), and `legalReviewerName`
- `PolicyVersion` — Immutable snapshot preserved on every edit/status transition
- `PolicyAcknowledgement` — Timestamped employee acknowledgement records
- `AuditLog` — Security and content change trail

---

## 4. Security Architecture

- **Server-Side RBAC:** Enforced via `requirePermission` (`src/lib/rbac.ts`) and `requirePageUser` (`src/lib/page-auth.ts`) on every protected page and API route.
- **Zero Draft Leakage:** Public visitors and non-admin portals can only query `status = "PUBLISHED"` documents within their authorized portal scope.
- **Protected Downloads:** `GET /api/policies/[id]/export` validates visibility, publication status, and caller role before streaming PDF bytes.
