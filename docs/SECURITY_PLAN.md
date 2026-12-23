# HENU OS Corporate Hub — Security & RBAC Plan

## 1. Security Architecture Principles
1. **Deny-by-Default RBAC**: Every API route and Server Component checks `requirePermission(user, resource, action)` before reading or mutating data.
2. **Server-Side Session Management**: Sessions are stored in the `Session` table with a cryptographically random token hash (`SHA-256`), expiration timestamp, IP, and User-Agent. Cookies are `HttpOnly`, `SameSite=Lax`, and `Secure` in production.
3. **Password Security**: Passwords hashed with Node `crypto.scrypt` + 16-byte random salt, compared with `crypto.timingSafeEqual`.
4. **Input Validation**: All request bodies and query parameters validated with `Zod` schemas before touching the database.
5. **Immutable Audit Logging**: All authentication events, permission changes, payroll runs, contract approvals, policy publications, and financial transactions emit an `AuditLog` record.
6. **Data Isolation**: Clients can only view their own `ClientAccount`, `Project`, `Invoice`, and `Contract` records. Employees/Interns/Freelancers/Contractors only see their own payslips, attendance, and assigned tasks unless granted elevated permissions.

## 2. Role-Based Access Control (14 Roles)

Permissions follow the `<module>:<action>` convention (`read`, `create`, `update`, `delete`, `approve`, `export`, `manage`).

| # | Role Key | Display Name | Scope & Access Summary |
| :- | :--- | :--- | :--- |
| 1 | `PUBLIC_VIEWER` | Public Viewer | Public company info, published Terms & Conditions, Privacy Policy, public careers. No internal data. |
| 2 | `CLIENT` | Client | Client Portal: own projects, deliverables, invoices, signed client/service agreements, NDAs. |
| 3 | `EMPLOYEE` | Employee | Self-service: own profile, attendance/leave, payslips, performance, assigned ops tasks, policy acknowledgements. |
| 4 | `INTERN` | Intern | Restricted self-service: own attendance/leave, stipend slips, assigned learning/project tasks, NDA/IP acknowledgement. |
| 5 | `FREELANCER` | Freelancer | Scoped contractor portal: assigned project milestones, own invoices/payouts, NDA & IP agreements. |
| 6 | `INDEPENDENT_CONTRACTOR` | Independent Contractor | Scoped SOW portal: contracted deliverables, milestone billing, NDA/IP/Service agreements. |
| 7 | `SALES_EXECUTIVE` | Sales Executive | Sales & CRM (leads, deals, client onboarding), client proposals, incentive tracking, read-only service catalog. |
| 8 | `HR_EXECUTIVE` | HR Executive | Workforce directory (all 5 types), recruitment, attendance/leave approval, employee agreements, HR policies, compliance registers. |
| 9 | `ACCOUNTS_EXECUTIVE` | Accounts Executive | Salary & Payroll processing, incentives, invoices, expense approvals, ledger transactions, statutory tax compliance. |
| 10 | `DEPARTMENT_HEAD` | Department Head | Full operational control over assigned department (Digital Marketing / Software Dev / AI Automation), team leave/performance approval. |
| 11 | `MANAGER` | Manager | Project & team management, milestone tracking, attendance/leave review, performance reviews for direct reports. |
| 12 | `ADMIN` | Admin | Cross-module operational administration, user provisioning, document library management, settings (excluding Super Admin/Board overrides). |
| 13 | `SUPER_ADMIN` | Super Admin | Unrestricted system access across all 32 modules, RBAC role/permission management, audit log inspection, security settings. |
| 14 | `BOARD_GOVERNANCE` | Board / Authorized Governance User | Company Governance (resolutions, shareholding/cap-table oversight), audit logs, financial/compliance sign-off, policy final approval. |

## 3. Security Controls Checklist
- [x] Server-side RBAC enforcement on all API endpoints
- [x] HttpOnly signed session cookies + DB session revocation
- [x] Zod schema validation on all inputs
- [x] Append-only AuditLog for sensitive mutations
- [x] Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`)
- [x] File upload checksums & classification enforcement
