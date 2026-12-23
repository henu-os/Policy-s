# HENU OS Corporate Hub — Relational Database Design

## 1. Database Engine & Migration Strategy
- **ORM**: Prisma ORM (`prisma/schema.prisma`)
- **Development**: SQLite (`file:./dev.db`) for zero-friction local setup and testing.
- **Production**: PostgreSQL (`postgresql://...`) via `DATABASE_URL` environment variable.
- **Migrations**: Managed via `npx prisma migrate dev` / `npx prisma migrate deploy`.

## 2. Core Entity Groups

### A. Identity, RBAC & Sessions
- `User`: `id`, `email` (unique), `passwordHash`, `fullName`, `phone`, `status` (`ACTIVE` | `SUSPENDED` | `EXITED`), `roleId`, `departmentId`, `createdAt`, `updatedAt`.
- `Role`: `id`, `key` (unique, 14 roles), `name`, `description`, `isSystem`.
- `Permission`: `id`, `module` (e.g. `payroll`, `crm`), `action` (`read`, `create`, `update`, `delete`, `approve`, `manage`), `description`.
- `RolePermission`: Join table (`roleId`, `permissionId`).
- `Session`: `id`, `userId`, `tokenHash` (unique), `ipAddress`, `userAgent`, `expiresAt`, `revokedAt`.

### B. Organization & Workforce (Modules 02–12)
- `Department`: `id`, `code` (unique), `name`, `headUserId`.
- `WorkerProfile`: `id`, `userId` (unique), `employeeCode` (unique), `employmentType` (`FULL_TIME` | `PART_TIME` | `INTERN` | `FREELANCER` | `INDEPENDENT_CONTRACTOR`), `designation`, `workLocation` (`AHMEDABAD` | `PALI` | `REMOTE` | `HYBRID`), `joiningDate`, `probationEndDate`, `reportingManagerId`, `baseMonthlyRate`, `bankAccountLast4`, `panNumber`.
- `JobRequisition` & `Candidate`: Recruitment pipeline tracking.
- `AttendanceRecord`: `id`, `userId`, `date`, `checkIn`, `checkOut`, `status` (`PRESENT` | `HALF_DAY` | `ABSENT` | `LEAVE` | `WFH` | `HOLIDAY`), `notes`.
- `LeaveRequest`: `id`, `userId`, `leaveType` (`CASUAL` | `SICK` | `EARNED` | `UNPAID`), `startDate`, `endDate`, `reason`, `status` (`PENDING` | `APPROVED` | `REJECTED`), `approvedById`.
- `PayrollRun` & `Payslip`: Monthly payroll batch, gross/deductions/net pay, status (`DRAFT` | `APPROVED` | `PAID`).
- `IncentiveRecord`: Sales/performance/project incentives tied to `userId` and `approvedById`.
- `PerformanceReview`: Review cycle, ratings, KPIs, reviewer.

### C. Legal, Contracts, Policies & Document Library (Modules 13–19, 25)
- `Contract`: `id`, `contractCode` (unique), `title`, `category` (`EMPLOYEE_AGREEMENT` | `CLIENT_AGREEMENT` | `NDA` | `IP_ASSIGNMENT` | `SERVICE_AGREEMENT` | `MSA` | `SOW`), `partyName`, `userId` (optional), `clientId` (optional), `status` (`DRAFT` | `LEGAL_REVIEW` | `SENT` | `SIGNED` | `EXPIRED` | `TERMINATED`), `effectiveDate`, `expiryDate`, `valueAmount`, `documentId`.
- `PolicyDocument`: `id`, `docCode` (e.g. `HENU-01`), `title`, `category` (`HR_POLICY` | `GOVERNANCE` | `TERMS_AND_CONDITIONS` | `IT_SECURITY` | `SOP`), `version`, `status` (`DRAFT` | `REVIEW` | `APPROVED` | `ARCHIVED`), `effectiveDate`, `nextReviewDate`, `contentMarkdown`.
- `PolicyAcknowledgement`: `id`, `policyId`, `userId`, `acknowledgedAt`, `ipAddress`.
- `Document`: `id`, `title`, `storageKey`, `mimeType`, `sizeBytes`, `sha256`, `classification` (`PUBLIC` | `INTERNAL` | `CONFIDENTIAL` | `RESTRICTED`), `uploadedById`.

### D. Commercial & Operations (Modules 20–24)
- `ClientAccount`: `id`, `companyName`, `contactName`, `contactEmail`, `gstin`, `status`, `portalUserId`.
- `Lead`: `id`, `name`, `company`, `email`, `source`, `stage` (`NEW` | `QUALIFIED` | `PROPOSAL` | `NEGOTIATION` | `WON` | `LOST`), `estimatedValue`, `ownerId`.
- `Project`: `id`, `code`, `name`, `serviceLine` (`DIGITAL_MARKETING` | `SOFTWARE_DEV` | `AI_AUTOMATION`), `clientId`, `managerId`, `status` (`PLANNED` | `ACTIVE` | `ON_HOLD` | `COMPLETED`), `budget`, `startDate`, `dueDate`.

### E. Finance, Governance, Compliance & System (Modules 26–32)
- `Invoice`: `id`, `invoiceNumber` (unique), `clientId`, `amount`, `taxAmount`, `totalAmount`, `status` (`DRAFT` | `ISSUED` | `PAID` | `OVERDUE`), `dueDate`.
- `ExpenseClaim`: `id`, `userId`, `category`, `amount`, `description`, `receiptDocId`, `status` (`PENDING` | `APPROVED` | `REJECTED` | `REIMBURSED`).
- `GovernanceResolution`: `id`, `resolutionCode`, `title`, `category`, `status` (`PROPOSED` | `PASSED` | `REJECTED`), `meetingDate`, `notes`.
- `ComplianceItem`: `id`, `title`, `authority` (`GST` | `EPF` | `ESI` | `PT` | `SHOPS_ACT` | `ROC` | `POSH`), `jurisdiction` (`GUJARAT` | `RAJASTHAN` | `CENTRAL`), `status` (`ACTIVE` | `PENDING` | `NOT_APPLICABLE`), `dueDate`.
- `Notification`: `id`, `userId`, `title`, `body`, `isRead`, `link`, `createdAt`.
- `AuditLog`: `id`, `actorId`, `actorEmail`, `actorRole`, `action`, `resource`, `resourceId`, `detailsJson`, `ipAddress`, `createdAt`.
- `SystemSetting`: `key` (PK), `value`, `updatedAt`.
