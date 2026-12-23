# HENU OS Corporate Policies & Terms — Implementation Plan

## 1. Objective
Simplify and rebuild the existing repository into a clean, focused **Policy & Terms Reading Website** for **HENU OS PRIVATE LIMITED** (`https://www.henuos.in/`), with **only four components**:
1. **Public Policy Reading Portal** (`/public`)
2. **Employee Policy Reading Portal** (`/employee`)
3. **Client Policy Reading Portal** (`/client`)
4. **Simple Admin Content Editor** (`/admin`)

## 2. Cleanup & Preservation Safeguards
- **Database Backup Created**: `backups/henuos_hub_20261223_222432.db` (`SHA256: 688E4A17EC3B6ADE14919723610E92358E9E18188475770CCDC9724E76C0D898`).
- **Preserved**:
  - Git history, `.env`, `question.md`, authentication & session security (`src/lib/auth.ts`, `src/lib/rbac.ts`, `src/lib/security.ts`), Light/Dark/System theme system (`src/components/ThemeProvider.tsx`, `src/app/globals.css`), `PolicyReaderView.tsx`, and all 77 seeded `PolicyDocument` records.
- **Removed**:
  - All HRMS, Employee Management, Client CRM, Leads, Payroll, Salary, Attendance, Leave, Recruitment, Projects, Invoices, Payments, Support Tickets, Performance Reviews, Agreement Generator, CLM, Sales, Commissions, Finance, Approval Workflow Engine, and Enterprise Dashboards.

## 3. Execution Phases
1. **Backup & Documentation** (`implementation_plan.md`, `docs/FINAL_PRODUCT_SCOPE.md`, `docs/REMOVED_MODULES.md`, `docs/NEW_ARCHITECTURE.md`).
2. **Codebase & Schema Cleanup**: Remove unwanted UI pages, API routes, components, and obsolete Prisma tables via a clean migration while preserving `User`, `Role`, `Permission`, `RolePermission`, `Session`, `LoginHistory`, `PasswordResetToken`, `PolicyDocument`, `PolicyVersion`, `PolicyAcknowledgement`, `AuditLog`.
3. **Four-Component Implementation**:
   - Clean Sign-In & Landing (`/`, `/dashboard` router)
   - Public Policy Reading Portal (`/public`, `/policies/[id]`)
   - Employee Policy Reading Portal (`/employee`, `/policies/[id]`)
   - Client Policy Reading Portal (`/client`, `/policies/[id]`)
   - Simple Admin Content Editor (`/admin` — write, edit, organize, preview Light/Dark, version, publish/archive)
4. **Verification**: `npx tsc --noEmit`, `npm run build`, and live verification of all 4 components and removal of obsolete routes.
