# HENU OS — Removed Modules & Cleanup Register

To refocus the application into a **Simple Policy and Terms Reading Website**, the following modules, routes, APIs, components, and obsolete database tables were removed after creating database backup `backups/henuos_hub_20261223_222432.db`:

## Removed UI Routes & Components
- **Enterprise Management Dashboards**: `/hub`, `/hub/hr`, `/hub/sales`, `/hub/client`, `/hub/finance`, `/hub/reports`, `EnterpriseShell.tsx`, `EnterpriseKit.tsx`
- **HRMS, Payroll, Attendance, Leave & Recruitment**: `/workforce`, `/payroll`, `/admin/payroll`, `PayrollAdminClient.tsx`
- **CRM, Sales, Services & Client Management**: `/commercial`, `/sales`, `/admin/services`, `ServiceCommercialClient.tsx`
- **Agreements, CLM & Document Library**: `/legal`, `/admin/library`, `AgreementBuilderClient.tsx`, `DocumentLibraryClient.tsx`
- **Operations, Finance, Governance & Super Admin Dashboards**: `/operations`, `/finance`, `/governance`, `/reports`, `/system`, `/admin/governance`, `/super-admin`, `GovernanceControlsClient.tsx`, `SuperAdminClient.tsx`

## Removed API Endpoints
- `/api/employees`, `/api/attendance`, `/api/payroll`, `/api/payroll/runs`, `/api/payroll/payslips/[id]/export`, `/api/salary-templates`
- `/api/crm`, `/api/clients-crm`, `/api/projects`, `/api/finance`, `/api/commissions`
- `/api/services`, `/api/services/generate-agreement`, `/api/commercial-clauses`
- `/api/contracts`, `/api/contracts/[id]`, `/api/contracts/[id]/lifecycle`, `/api/contracts/[id]/export`
- `/api/documents`, `/api/documents/[id]/download`, `/api/doc-library`, `/api/doc-library/[id]`, `/api/doc-library/[id]/export`
- `/api/approvals`, `/api/governance`, `/api/compliance`, `/api/notifications`, `/api/dashboard`, `/api/templates`, `/api/template-variables`, `/api/clauses`, `/api/super-admin`, `/api/super-admin/users`, `/api/audit-logs`

## Removed Database Tables (Prisma Schema Cleanup)
- `Department`, `WorkerProfile`, `JobRequisition`, `Candidate`, `AttendanceRecord`, `LeaveRequest`, `PayrollRun`, `Payslip`, `IncentiveRecord`, `PerformanceReview`
- `Document`, `Contract`, `ContractVersion`, `DocumentTemplate`, `Clause`, `TemplateVariable`, `DocumentRegister`, `DocumentRegisterVersion`, `DocumentAcknowledgement`
- `ClientAccount`, `Lead`, `Project`, `Invoice`, `ExpenseClaim`, `GovernanceResolution`, `ComplianceItem`, `Notification`, `SystemSetting`
- `ApprovalWorkflowRule`, `ApprovalRequest`, `ApprovalStepLog`, `AuthorizedSignatory`, `ConflictOfInterest`, `RiskItem`, `InternalAuditRecord`
- `ServiceOffering`, `CommercialClause`, `ProposalQuotation`, `ClientPayment`, `ClientComplaint`, `ContractRenewal`
- `SalaryTemplate`, `CommissionRule`, `CommissionRecord`

## Preserved Core Tables & Data
- `User`, `Role`, `Permission`, `RolePermission`, `Session`, `LoginHistory`, `PasswordResetToken`
- `PolicyDocument` (all 77 policies preserved!), `PolicyVersion`, `PolicyAcknowledgement`, `AuditLog`
