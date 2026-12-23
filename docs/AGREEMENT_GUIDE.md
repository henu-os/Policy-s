# HENU OS Corporate Hub — Agreement Lifecycle & Document Library Guide

## 1. Agreement Categories (28 Templates)
- **Employee Agreements (17)**: Full-Time, Part-Time, Fixed-Term, Internship, Freelancer, Independent Contractor, Consultant, NDA, IP Assignment, Compensation Annexure, Appointment Letter, Offer Letter, Policy Acknowledgement, Performance Improvement Plan, Resignation Acceptance, Relieving Letter, Experience Certificate.
- **Client Agreements (11)**: Master Service Agreement, Digital Marketing, Software Development, Website Development, Mobile Application, AI Automation, Maintenance, Client NDA, Statement of Work, Service Terms, Data Processing Agreement.

## 2. Dynamic Template Variables
Supported placeholders: `{{company_name}}`, `{{employee_name}}`, `{{client_name}}`, `{{designation}}`, `{{department}}`, `{{employment_type}}`, `{{salary}}`, `{{incentive_structure}}`, `{{joining_date}}`, `{{notice_period}}`, `{{service_name}}`, `{{project_value}}`, `{{payment_terms}}`, `{{effective_date}}`, `{{expiry_date}}`.

## 3. Signed-Document Immutability & E-Sign
- Agreements progress through `DRAFT` → `APPROVED` → `SENT` (`eSignProvider`: `INTERNAL_ESIGN` / `ZOHO_SIGN` / `DOCUSIGN`) → `SIGNED` → `EXPIRED` / `ARCHIVED`.
- Once `status === "SIGNED"`, `PATCH /api/contracts/[id]` is locked (`409 SIGNED_DOCUMENT_LOCKED`), preserving executed versions.
- Signed physical/scanned copies can be uploaded via `POST /api/contracts/[id]/lifecycle` with SHA-256 checksum verification.

## 4. Document Library (10 Searchable Folders)
Folders: `Company Policies`, `Employee Policies`, `Employee Agreements`, `Client Agreements`, `Sales Policies`, `Department SOPs`, `Legal Documents`, `Governance Documents`, `Public Documents`, `Archived Documents`.
Three imported legacy reference PDFs are stored with `approvalStatus = "UNAPPROVED_REFERENCE"` alongside structured Comparison & Correction Reports.
