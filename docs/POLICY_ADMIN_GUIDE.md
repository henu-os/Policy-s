# HENU OS Corporate Hub — Policy Administration Guide

## 1. Policy Categories (54 Seeded Policies across 5 Groups)
- **A. Company Policies (`HENU-CMP-01`..`08`)**: Corporate Governance, Company Rules & Regulations, Code of Conduct, Internal Communication, Confidentiality, Conflict of Interest, Document Management, Information Security.
- **B. Employee Policies (`HENU-EMP-01`..`19`)**: Full-Time, Part-Time, Intern, Freelancer, Contractor, Working Hours, Leave, Holiday, Probation, Notice Period, Salary, Incentive, Discipline, Resignation, Termination, Performance Appraisal, Workplace Behaviour, Anti-Harassment, POSH.
- **C. Department Policies (`HENU-DEP-01`..`09`)**: Digital Marketing, Software Development, IT Services, AI Automation, Web Development, Mobile Development, HR, Sales, Accounts.
- **D. Client-Facing Policies (`HENU-CLI-01`..`09`)**: Service Terms, Refund, Cancellation, Revision, Warranty, Delivery, Intellectual Property, Privacy, Client Responsibilities.
- **E. Sales Policies (`HENU-SAL-01`..`06`)**: Commission, Referral Incentive, Sales Incentive, Pricing, Discount, Client Communication.

## 2. Policy Lifecycle Workflow
`DRAFT` → `REVIEW` → `LEGAL_REVIEW` → `APPROVED` → `PUBLISHED` → `SUPERSEDED` / `ARCHIVED`

- **Visibility Rule**: Only `PUBLISHED` policies are visible to Employee, Client, Sales, and Public users.
- **Version Control**: Every edit via `PATCH /api/policies/[id]` automatically increments the version (`1.0` → `1.1`) and preserves the previous snapshot in `PolicyVersion`.
- **Exports**: Published policies can be exported to **PDF** (`pdf-lib`) or **DOCX** (`docx`) via `/api/policies/[id]/export?format=pdf|docx`.
