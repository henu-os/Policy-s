# PUB-14 — Custom Software Development Service Policy

## 1. Document ID
`PUB-14`

## 2. Policy Title
Custom Software Development Service Policy

## 3. Version
`2.0`

## 4. Effective Date
`2026-12-24`

## 5. Last Updated Date
`2026-12-24`

## 6. Issuing Entity
**HENU OS PRIVATE LIMITED** (`https://www.henuos.in/`)

## 7. Introduction
This Custom Software Development Service Policy governs bespoke software engineering, backend architecture, enterprise portals, ERP/CRM systems, and API platforms designed and built by **HENU OS PRIVATE LIMITED** ("HENU OS"). Custom software engineering involves evolving technical requirements, third-party integrations, staging validation, and structured post-delivery support. This Policy explains the complete engineering lifecycle from requirement discovery through source-code handover and the **27-day free post-handover bug-fixing warranty** advertised on `https://www.henuos.in/`.

## 8. Purpose
1. Establish transparent engineering phases, acceptance gates, and payment-linked milestones (`60%` advance / `40%` on delivery default, subject to SOW).
2. Define exact boundaries between agreed Software Requirements Specifications (SRS) and out-of-scope Change Requests.
3. Clarify source code ownership, third-party open-source dependencies, security practices, and the `27`-day bug-fixing warranty.

## 9. Scope
Applies to all custom software development, backend API engineering, SaaS MVP builds, custom ERP/CRM modules (including *HENU WCRM* integrations), and enterprise automation backends delivered by HENU OS.

## 10. Applicability
Applies to all prospective and active clients commissioning custom software from HENU OS, unless varied by a bilaterally signed Master Service Agreement (MSA) or Statement of Work (SOW).

## 11. Definitions
- **"SRS"** means the written Software Requirements Specification or Scope Document approved by the Client prior to sprint execution.
- **"Staging Environment"** means a non-production test deployment where the Client conducts User Acceptance Testing (UAT).
- **"UAT"** means User Acceptance Testing performed by the Client against the agreed SRS.
- **"Defect / Bug"** means a reproducible failure of delivered code to perform in accordance with the agreed SRS.
- **"Change Request (CR)"** means any new feature, UI redesign, database schema change, or third-party integration not specified in the signed SRS.
- **"Background IP"** means pre-existing HENU OS libraries, developer tools, boilerplates, and generic utilities not written exclusively for the Client.

## 12. Detailed Provisions
### 12.1 Requirement Discovery & Scope Definition
Every engagement begins with structured discovery workshops to document user roles, workflows, data models, integrations, and non-functional requirements. Verbal discussions are non-binding until captured in a written SRS/SOW signed or confirmed via email by the Client.

### 12.2 Architecture & UI/UX Design
HENU OS proposes a scalable technology stack (e.g., Next.js/React, Node.js/Python, PostgreSQL/Supabase, REST/GraphQL APIs) and delivers wireframes or UI prototypes for Client approval before core module implementation. Major architectural pivots requested after design sign-off are handled as Change Requests.

### 12.3 Iterative Development & Testing
Engineering proceeds in documented milestones or sprints. Prior to each Client demo, HENU OS executes internal functional testing, input-validation checks, role-based access control (RBAC) verification, and responsive layout checks.

### 12.4 Client Review & Acceptance (UAT)
Upon staging deployment, the Client receives **`7` business days** (unless another period is stated in the SOW) to test deliverables against the SRS and submit a consolidated written defect list. Defects matching the SRS are resolved at no additional charge. If the Client deploys to production without completing UAT or delays feedback beyond `10` business days without written objection, the milestone is deemed accepted for invoicing.

### 12.5 Deployment, Source Code & Documentation
1. **Deployment:** Production deployment occurs onto Client-owned cloud accounts (AWS, Vercel, Netlify, Supabase, VPS) after settlement of the delivery milestone (`40%` balance under the standard `60/40` model).
2. **Source Code Handover:** Full Git repository access or source-code archive for custom project deliverables transfers to the Client strictly upon `100%` settlement of all invoiced project fees.
3. **Documentation:** HENU OS provides environment-variable checklists, database migration/schema notes, and admin usage instructions.

### 12.6 Third-Party Dependencies & Security
Custom software frequently relies on open-source packages (MIT, Apache-2.0, BSD) and external APIs (payment gateways, SMS/email, LLM APIs). HENU OS discloses paid third-party licenses and implements OWASP-aligned security baselines (password hashing, parameterized queries, HTTPS/TLS, RBAC). HENU OS is not liable for breaking changes or outages introduced by external third-party API providers after handover.

### 12.7 27-Day Free Bug-Fixing Warranty & Post-Warranty Maintenance
- **Warranty Window:** Turnkey custom software builds include a **27-day free bug-fixing warranty** starting from production handover or UAT sign-off (whichever occurs first).
- **Warranty Scope:** Covers reproducible SRS deviations in code authored by HENU OS.
- **Warranty Exclusions:** New features, UI redesigns, hosting/DNS misconfigurations by third parties, external API deprecations, or defects caused by Client/third-party edits to the source code during the `27`-day window.
- **Maintenance:** Post-warranty dependency upgrades, OS patches, backups, and feature enhancements require a separate Maintenance & Support retainer (`PUB-17`).

### 12.8 Scope Changes
Any request outside the frozen SRS is logged as a Change Request with an explicit effort, cost, and timeline estimate. Coding on a Change Request begins only after written Client approval.

## 13. Rights and Responsibilities
- **Client Rights:** Receive transparent milestone demos, full custom source code upon final payment, and `27` days of free SRS bug fixes post-handover.
- **Client Responsibilities:** Supply timely domain logic, test data, cloud/API credentials, and consolidated UAT feedback; settle `60%` advance and `40%` delivery milestones on schedule.
- **HENU OS Responsibilities:** Deliver clean, maintainable code matching the SRS, protect Client credentials, and remediate valid warranty defects promptly.

## 14. Procedures
1. **Discovery & SOW** → `60%` Advance Invoice → **Design Sign-off** → **Development & Staging** → **7-Day UAT** → `40%` Delivery Invoice → **Production Launch & Source Handover** → **27-Day Warranty Window**.

## 15. Conditions and Limitations
Advertised `60/40` payment terms and `27`-day warranty apply to standard turnkey custom software packages and may be customized in enterprise MSAs/SOWs.

## 16. Exceptions
Staff-augmentation or dedicated monthly engineering retainers follow time-and-materials billing rather than fixed-scope `60/40` milestone terms.

## 17. Grievance and Escalation
Technical escalations: `support@henuos.in` (`+91 8094100513`). Commercial/contractual escalations: `info@henuos.in`.

## 18. Applicable Legal Framework
- **Indian Contract Act, 1872** (offer, acceptance, milestone performance).
- **Copyright Act, 1957** (Section 19 written IP assignment upon full payment).
- **Information Technology Act, 2000** (Section 43A reasonable security practices).

## 19. Amendments and Updates
Updates do not retroactively modify already-executed software SOWs.

## 20. Contact Information
- **HENU OS PRIVATE LIMITED** | `info@henuos.in` | `support@henuos.in` | `+91 8094100513` | `https://www.henuos.in/`
