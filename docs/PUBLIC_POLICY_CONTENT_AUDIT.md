# HENU OS PRIVATE LIMITED — Public Policy Content Audit

**Target Portal:** `https://dochenuos.netlify.app/policies/public`  
**Official Reference Website:** `https://www.henuos.in/`  
**Scope:** Audit of all `76` existing `PUBLIC` / `PUB-*` / `CP-*` / `HENU-CLI-*` records in `PolicyDocument`.  
**Publication Status:** Audit only. No new public policy content has been published.

---

## 1. Executive Summary of Findings

The existing public policy repository contains **`76` records** across four overlapping prefixes (`PUB-01`–`PUB-17`, `PUB-*-01`, `HENU-CLI-01`–`09`, and `CP-A-01`–`CP-F-01`). While the Google Privacy & Terms-inspired reading UI works cleanly, the **underlying policy content** suffers from severe fragmentation, ultra-short placeholder text (`84–226` characters in `PUB-01`–`PUB-17` and `HENU-CLI-*`), duplicate/conflicting records, missing statutory disclosures, and an unverified GSTIN character discrepancy.

---

## 2. Verified Company Information vs. Existing Portal Discrepancies

| Field | Official Website (`henuos.in`) / MCA Record | Existing Policy Portal (`PUB-01`, `CP-B-04`, `PUB-LEG-01`) | Audit Action Required |
| --- | --- | --- | --- |
| **Legal Name** | `HENU OS PRIVATE LIMITED` | `HENU OS PRIVATE LIMITED` | Consistent |
| **CIN** | `U62099RJ2025PTC109150` | Often omitted in `PUB-01` / `PUB-11` | Verify against COI & include in Company Information (`PUB-A-01`) |
| **GSTIN** | `08AAICH3195C1ZL` *(digit `1`)* | `08AAICH3195CIZL` *(letter `I`)* | **CRITICAL:** Verify against `FORM GST REG-06` before publishing |
| **Registered Office** | `10B-204, Second Floor, Aasan Pali Bhagesar Road, Pali Housing Board, Pali-Marwar, Rajasthan — 306401, India` | Generic "Pali, Rajasthan" | Replace with full verified registered address |
| **Public Contact** | `+91 8094100513` (Mon–Fri `09:30–18:30 IST`), `info@henuos.in`, `support@henuos.in` | Missing or incomplete in `PUB-11` | Add verified contact channels & Grievance Officer designation |
| **Bug-Fix Warranty** | `27-day free bug-fixing warranty` for turnkey software/web/mobile builds | Present in `CP-D-08` & `CLI-WAR-01`, absent in `PUB-13`/`PUB-14`/`PUB-15` | Align across all software/web/mobile public service policies; exclude from Digital Marketing |

---

## 3. Structural & Content Defects Identified

### 3.1 Very Short / Placeholder Policies (`84–226` Characters)
All `17` primary Public Portal policies (`PUB-01`–`PUB-17`) and all `9` legacy client policies (`HENU-CLI-01`–`HENU-CLI-09`) are stub-length summaries rather than enforceable corporate policies:
- Shortest records: `PUB-13` (`84` chars), `PUB-11` (`96` chars), `PUB-17` (`105` chars), `PUB-15` (`110` chars), `PUB-04` (`111` chars), `PUB-14` (`119` chars), `PUB-16` (`124` chars).
- None of `PUB-04` through `PUB-17` include a `Definitions` block (`def=false`).
- None of `CP-A-01` through `CP-F-01` (`44` docs) include a `Definitions` block (`def=false`).

### 3.2 Duplicate & Overlapping Policies
1. **Six Hidden `PUB-*-01` Duplicates:** `PUB-COMP-01`, `PUB-LEG-01`, `PUB-POL-01`, `PUB-PRIV-01`, `PUB-SVC-01`, and `PUB-TERMS-01` have `PUB-*` codes, `PUBLISHED` status, and `PRIVATE` visibility, duplicating `PUB-01`–`PUB-17`.
2. **Nine `HENU-CLI-*` Duplicates:** `HENU-CLI-01`–`HENU-CLI-09` duplicate `CP-A-*`, `CP-B-*`, `CP-D-*`, and `PUB-10`–`PUB-17` with conflicting short wording.
3. **Public vs. Client Split Without Cross-Reference:** `PUB-10` (Refund), `PUB-12`–`PUB-17` (Service Policies) exist separately from `CP-A-*`–`CP-E-*` without a canonical cross-reference matrix.

### 3.3 Missing Policies & Legal Provisions
The following required categories from the Master Register (`A`–`Y`) are **absent** or critically under-specified in the current `/policies/public` portal:
- **Corporate Governance & Business Ethics (`B`):** Anti-bribery/ethical conduct statement, conflict-of-interest public commitment, ESG/sustainability or lawful-business statement.
- **Data Collection, Retention & Deletion (`G`, `H`):** Explicit lawful purposes, consent withdrawal mechanics, retention schedules (statutory tax vs. operational data), and erasure/purge procedures.
- **User Rights & Grievance Redressal (`I`):** Named/designated Grievance Officer contact, `48`-hour acknowledgement & `30`-day resolution commitment (where Consumer Protection E-Commerce Rules apply), and DPDP Data Principal rights workflow.
- **Third-Party Data Sharing (`J`) & Website Acceptable Use (`K`):** Sub-processor categories, cross-border/cloud hosting disclosures, prohibited scraping/abuse/security-testing rules.
- **HENU OS Core Pillars (`Y`):** Dedicated public policies for **HENU OS (Linux OS / AI Runtime)**, **Custom Software/Web/Mobile**, **ERP/CRM (*HENU WCRM*)**, **AI Automations**, **Performance Digital Marketing & Brand Design**, and **Startup Transformation / Advisory**.

### 3.4 Missing Client & Company Protections
- **Missing Client Protections:** Explicit IP transfer trigger (upon full payment), source-code escrow/handover clarity, ad-account direct ownership by client, and transparent refund calculation rules.
- **Missing Company Protections:** Explicit Contract Precedence clause (MSA/SOW prevails over general web policies), limitation of liability cap, force majeure, third-party API/platform outage disclaimer (Meta/Google/OpenAI/Gemini), and prohibition on blanket non-guaranteed ROI claims.
