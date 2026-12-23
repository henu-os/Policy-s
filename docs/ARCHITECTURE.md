# HENU OS Corporate Hub — System Architecture

## 1. Architectural Overview
The **HENU OS Corporate Hub** is a multi-tenant-ready, single-company enterprise operating platform for **HENU OS PRIVATE LIMITED** (`https://www.henuos.in/`). It unifies HR, Payroll, Workforce Classification, Contract Lifecycle Management (CLM), Legal & Policy Governance, Delivery Operations (Digital Marketing, Software Development, AI Automation), Sales & CRM, Finance, Compliance, and Security Auditing into a single modular monolith.

```
+-------------------------------------------------------------------------+
|                        CLIENT LAYER (Next.js App Router)                |
|  Desktop Sidebar | Tablet Adaptive | Mobile Drawer | Client Portal UI   |
+------------------------------------+------------------------------------+
                                     | HTTPS / JSON
+------------------------------------v------------------------------------+
|                     API & SECURITY GATEWAY (Route Handlers)             |
|  Zod Input Validation -> Session Auth -> Server-Side RBAC -> Audit Hook |
+------------------------------------+------------------------------------+
                                     |
+------------------------------------v------------------------------------+
|                        DOMAIN SERVICES LAYER                            |
|  Workforce | Payroll | CLM & Legal | Ops (DM/Dev/AI) | CRM | Finance    |
+------------------+-----------------------------------+------------------+
                   |                                   |
+------------------v---------------+ +-----------------v------------------+
|   RELATIONAL DB (Prisma ORM)     | |  STORAGE ABSTRACTION               |
|   SQLite (Dev) / PostgreSQL (Prod| |  LocalFS (Dev) / S3-Compat (Prod)  |
+----------------------------------+ +------------------------------------+
```

## 2. Branding & Design System
- **Primary Purple**: `#6D4AFF` (Primary actions, active nav indicators, focus rings)
- **Ink Purple**: `#171329` (Primary headings, high-contrast typography, dark badges)
- **Soft Surface**: `#F7F7FB` (App canvas background, secondary panels, table headers)
- **Pure White**: `#FFFFFF` (Cards, modals, sidebar, elevated surfaces)
- **Typography**: Clean geometric sans-serif (`Inter` / system UI stack) with tabular numerals for payroll, invoices, and metrics.

## 3. Navigation Architecture
The navigation is organized into **7 Domain Pillars** housing all **32 Modules**, dynamically filtered on both client and server by the authenticated user's RBAC permissions:

1. **Executive & Overview**
   - Company Dashboard (`/dashboard`)
   - Reports & Analytics (`/reports`)
2. **Workforce & HR**
   - Employee Management (`/workforce/employees`) — Unified directory + tabs/views for Full-Time, Part-Time, Interns, Freelancers, Independent Contractors
   - HR & Recruitment (`/workforce/recruitment`)
   - Attendance & Leave (`/workforce/attendance`)
   - Salary & Payroll (`/workforce/payroll`)
   - Incentives & Commissions (`/workforce/incentives`)
   - Performance Management (`/workforce/performance`)
3. **Legal, Contracts & Policies**
   - Employee Agreements (`/legal/employee-agreements`)
   - Client Agreements (`/legal/client-agreements`)
   - NDA Management (`/legal/ndas`)
   - IP Assignment Management (`/legal/ip-assignments`)
   - Policy Management (`/legal/policies`)
   - Terms & Conditions Management (`/legal/terms`)
   - Service Agreements (`/legal/service-agreements`)
   - Document Library (`/legal/library`)
4. **Operations & Delivery**
   - Digital Marketing Management (`/operations/digital-marketing`)
   - Software Development Management (`/operations/software-dev`)
   - AI Automation Service Management (`/operations/ai-automation`)
5. **Commercial & Client Portal**
   - Sales & CRM (`/commercial/crm`)
   - Client Portal (`/portal`)
6. **Governance, Finance & Compliance**
   - Company Governance (`/governance/board`)
   - Finance & Accounts (`/finance/accounts`)
   - Compliance Management (`/governance/compliance`)
7. **System & Security**
   - Notifications (`/system/notifications`)
   - Audit Logs (`/system/audit-logs`)
   - Admin Settings (`/system/settings`)

## 4. API Structure & Standards
All backend endpoints live under `/api/v1/*` (or `/api/*` with consistent envelope):
- **Standard Response Envelope**:
  ```json
  { "ok": true, "data": { ... }, "meta": { "page": 1, "total": 42 } }
  ```
- **Standard Error Envelope**:
  ```json
  { "ok": false, "error": { "code": "FORBIDDEN", "message": "Missing permission: payroll:approve" } }
  ```
- **Error Handling**: Centralized `handleApiError(err)` wrapper catching `ZodError` (400), `AuthError` (401), `ForbiddenError` (403), `NotFoundError` (404), and unexpected exceptions (500, logged without leaking stack traces).

## 5. Document Storage Abstraction
Implemented via `src/lib/storage.ts`:
- Interface `StorageProvider`: `putObject(key, buffer, contentType)`, `getObject(key)`, `deleteObject(key)`, `getSignedUrl(key)`.
- Computes SHA-256 hash on upload to detect tampering and deduplicate files.
- Stores metadata (`Document` table) in the relational DB with classification (`PUBLIC`, `INTERNAL`, `CONFIDENTIAL`, `RESTRICTED`).

## 6. Automated Backups & Disaster Recovery
- **Database Backups**: Scheduled daily snapshots (`scripts/backup-db.ps1` / cron) with 30-day retention and checksum verification; in PostgreSQL production, automated WAL archiving + point-in-time recovery (PITR).
- **Document Backups**: Versioned object storage bucket with cross-region replication.
- **Health Endpoint**: `/api/health` checks database connectivity and returns uptime/version metadata without exposing secrets.
