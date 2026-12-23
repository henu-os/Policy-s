# HENU OS Corporate Hub — Master Module Register (32 Modules)

Every module has a unique ID (`MOD-01` to `MOD-32`), owning domain, primary database entities, API namespace, and primary route.

| ID | Module Name | Domain | Primary Route | Primary Entities |
| :--- | :--- | :--- | :--- | :--- |
| MOD-01 | Company Dashboard | Executive | `/dashboard` | Aggregated KPIs across Workforce, Finance, Projects, Compliance |
| MOD-02 | Employee Management | Workforce & HR | `/workforce/employees` | `User`, `WorkerProfile`, `Department` |
| MOD-03 | Full-Time Employee Management | Workforce & HR | `/workforce/employees?type=FULL_TIME` | `WorkerProfile` (`employmentType=FULL_TIME`), `CompensationPackage` |
| MOD-04 | Part-Time Employee Management | Workforce & HR | `/workforce/employees?type=PART_TIME` | `WorkerProfile` (`employmentType=PART_TIME`) |
| MOD-05 | Intern Management | Workforce & HR | `/workforce/employees?type=INTERN` | `WorkerProfile` (`employmentType=INTERN`), Stipend & Mentorship fields |
| MOD-06 | Freelancer Management | Workforce & HR | `/workforce/employees?type=FREELANCER` | `WorkerProfile` (`employmentType=FREELANCER`), Milestone rates |
| MOD-07 | Independent Contractor Management | Workforce & HR | `/workforce/employees?type=CONTRACTOR` | `WorkerProfile` (`employmentType=CONTRACTOR`), SOW/Retainer |
| MOD-08 | HR & Recruitment | Workforce & HR | `/workforce/recruitment` | `JobRequisition`, `Candidate` |
| MOD-09 | Attendance & Leave | Workforce & HR | `/workforce/attendance` | `AttendanceRecord`, `LeaveRequest`, `Holiday` |
| MOD-10 | Salary & Payroll | Workforce & HR | `/workforce/payroll` | `PayrollRun`, `Payslip`, `CompensationPackage` |
| MOD-11 | Incentives & Commissions | Workforce & HR | `/workforce/incentives` | `IncentiveRecord` |
| MOD-12 | Performance Management | Workforce & HR | `/workforce/performance` | `PerformanceReview` |
| MOD-13 | Employee Agreements | Legal & CLM | `/legal/employee-agreements` | `Contract` (`category=EMPLOYEE_AGREEMENT`) |
| MOD-14 | Client Agreements | Legal & CLM | `/legal/client-agreements` | `Contract` (`category=CLIENT_AGREEMENT`) |
| MOD-15 | NDA Management | Legal & CLM | `/legal/ndas` | `Contract` (`category=NDA`) |
| MOD-16 | IP Assignment Management | Legal & CLM | `/legal/ip-assignments` | `Contract` (`category=IP_ASSIGNMENT`) |
| MOD-17 | Policy Management | Legal & CLM | `/legal/policies` | `PolicyDocument`, `PolicyAcknowledgement` |
| MOD-18 | Terms & Conditions Management | Legal & CLM | `/legal/terms` | `PolicyDocument` (`category=TERMS_AND_CONDITIONS`) |
| MOD-19 | Service Agreements | Legal & CLM | `/legal/service-agreements` | `Contract` (`category=MSA` / `SLA` / `SOW`) |
| MOD-20 | Digital Marketing Management | Operations | `/operations/digital-marketing` | `Project` (`serviceLine=DIGITAL_MARKETING`), `CampaignMetric` |
| MOD-21 | Software Development Management | Operations | `/operations/software-dev` | `Project` (`serviceLine=SOFTWARE_DEV`), `Milestone` |
| MOD-22 | AI Automation Service Management | Operations | `/operations/ai-automation` | `Project` (`serviceLine=AI_AUTOMATION`), `Milestone` |
| MOD-23 | Sales & CRM | Commercial | `/commercial/crm` | `Lead`, `ClientAccount`, `Deal` |
| MOD-24 | Client Portal | Commercial | `/portal` | `ClientAccount`, `Project`, `Invoice`, `Contract` |
| MOD-25 | Document Library | Legal & CLM | `/legal/library` | `Document`, `DocumentVersion` |
| MOD-26 | Company Governance | Governance | `/governance/board` | `GovernanceResolution`, `BoardMeeting` |
| MOD-27 | Finance & Accounts | Finance | `/finance/accounts` | `Invoice`, `ExpenseClaim`, `LedgerTransaction` |
| MOD-28 | Compliance Management | Governance | `/governance/compliance` | `ComplianceItem` |
| MOD-29 | Notifications | System | `/system/notifications` | `Notification` |
| MOD-30 | Audit Logs | System | `/system/audit-logs` | `AuditLog` |
| MOD-31 | Admin Settings | System | `/system/settings` | `SystemSetting`, `Role`, `Permission` |
| MOD-32 | Reports & Analytics | Executive | `/reports` | Cross-module analytical aggregations & CSV/JSON exports |
