# HENU OS PRIVATE LIMITED — LEGAL CONTENT QUALITY AUDIT REPORT

**Platform:** HENU OS Corporate Policies & Terms (`https://www.henuos.in/`)  
**Company:** HENU OS PRIVATE LIMITED (Incorporated: 2 December 2025 | GSTIN: `08AAICH3195CIZL`)  
**Registered Office:** Pali, Rajasthan  
**Operating Office:** Ahmedabad, Gujarat  
**Audit Scope:** `PolicyDocument` repository (`153` records across `PUBLIC`, `EMPLOYEE`, `CLIENT`, `DEPARTMENT`, and `COMPANY` groups) and source foundation document (`question.md`)  
**Legal Review Status Enforcement:** All `153` policies carry `legalReviewStatus = NOT_REVIEWED` by default. **No policy is automatically marked legally approved or auto-published.**

---

## 1. Executive Summary & Repository Inventory

An automated and substantive legal-content audit of the **HENU OS Corporate Policies & Terms** database (`153` records) and source operational notes (`question.md`) identified significant structural duplication, unverified statutory assumptions, and draft operational terms that conflict with Indian central and state labour/commercial laws.

| Prefix | Count | Origin / Portal | Audit Observation |
| --- | ---: | --- | --- |
| `EP-*` | 57 | Employee Portal (Categories A–G) | Structured employee policy reading library; requires GJ/RJ statutory alignment and counsel review |
| `HENU-*` | 56 | Initial Enterprise Seed (`HENU-CMP`, `HENU-EMP`, `HENU-DEPT`, `HENU-CLI`, `HENU-SAL`, `HENU-TEST-224`) | Overlaps heavily with `EP-*`, `PUB-*`, and `CLI-*`; includes test record `HENU-TEST-224` |
| `PUB-*` | 23 | Public Portal (`PUB-01`–`PUB-17` + 6 legacy `PUB-*-01`) | `PUB-01`–`PUB-17` overlap with the 6 `PUB-*-01` records |
| `SAL-*` | 7 | Legacy Sales Portal records | Outside active 4-portal scope or duplicative of `EP-E-*` |
| `CLI-*` | 6 | Client Portal (`CLI-CAN-01`, `CLI-GUI-01`, `CLI-POL-01`, `CLI-REF-01`, `CLI-TERM-01`, `CLI-WAR-01`) | Overlaps with `HENU-CLI-*` and `PUB-10`–`PUB-17` |
| `EMP-*` | 3 | Legacy Employee records (`EMP-DEPT-01`, `EMP-PERF-01`, `EMP-RULE-01`) | Overlaps with `EP-B/E/F` |
| `QA-*` | 1 | `QA-POL-210` (`QA Workflow Policy`) | Automated QA test artifact still `PUBLISHED` |
| **Total** | **153** | **All `NOT_REVIEWED`** | **Consolidation, legal review, and test-data cleanup required** |

---

## 2. Authoritative Indian Statutory Baseline (Verified Sources)

Only verified government and statutory baselines are cited below. Thresholds and effective commencement rules must be confirmed against current state/central gazette notifications by qualified Indian legal counsel before publishing binding policies.

| Legislation / Regime | Authoritative Source | Verified Statutory Rule / Threshold | Relevance to HENU OS |
| --- | --- | --- | --- |
| **Four Central Labour Codes** (Code on Wages, 2019; IR Code, 2020; Social Security Code, 2020; OSHWC Code, 2020) | Ministry of Labour & Employment (`labour.gov.in` / PIB) | Notified for commencement effective **21 November 2025** | Replaces older central wage/social-security/IR statutes; wage definition (`50%` basic/DA floor rule for wage computation) must be checked with CA/CS |
| **Gujarat Shops & Establishments (Regulation of Employment and Conditions of Service) Act, 2019** | Labour, Skill Development & Employment Dept., Govt. of Gujarat | Max **10 hrs/day** & **48 hrs/week**; **30-min rest** after max **6 hrs**; **10.5 hrs** spread-over; OT at **2x**; **24 consecutive hrs** weekly rest; **7 CL + 7 SL** (non-carry-forward); **EL: 1 day per 20 days worked** after 240 days (max **63 days** accumulation); full chapter applies to **10+ workers** (under-10 via simplified intimation) | Governs **Ahmedabad, Gujarat** operating office |
| **Rajasthan Shops & Commercial Establishments Act, 1958** | Labour Dept., Govt. of Rajasthan | Standard **9 hrs/day** & **48 hrs/week** (Sec 7); **30-min rest** after **5 continuous hrs** (Sec 9); **12 hrs** spread-over (Sec 10); **50 hrs/quarter** OT cap; **1 paid weekly off/week** (Sec 12) | Governs **Pali, Rajasthan** registered office |
| **EPF & Miscellaneous Provisions Act, 1952** | EPFO (`epfindia.gov.in`) | Mandatory at **20+ employees** (Sec 1(3)); voluntary coverage below 20 (Sec 1(4)) | Conditional (`C`) until headcount reaches `20`, or voluntary opt-in |
| **Employees' State Insurance (ESI) Act, 1948** | ESIC (`esic.gov.in`) | Mandatory at **10+ employees** in notified areas for employees earning up to **₹21,000/month** (**₹25,000/month** for PwD); **3.25% employer + 0.75% employee = 4.00%** | Directly relevant to proposed `₹15,000–₹19,000` salary bands once headcount reaches `10+` |
| **POSH Act, 2013** | Ministry of Women & Child Development (`wcd.nic.in`) | **Mandatory for every workplace**: **Internal Committee (IC)** required at **10+ employees** per workplace (Sec 4); workplaces with **<10 employees** fall under the **District Local Committee (LC)** | Mandatory (`M`) regardless of headcount; policy must state IC vs. LC threshold accurately |
| **Maternity Benefit Act, 1961** | Ministry of Labour & Employment | **26 weeks** paid leave (first 2 surviving children) for eligible women (**80 days** worked in preceding 12 months) at establishments with **10+ employees** | Conditional (`C`) at `10+` headcount |
| **Payment of Gratuity Act, 1972** | Ministry of Labour & Employment | Applicable at **10+ employees**; payable after **5 years** continuous service (waived on death/disablement) | Conditional (`C`) at `10+` headcount |
| **Companies Act, 2013** | Ministry of Corporate Affairs (`mca.gov.in`) | Annual filings **AOC-4** (within **30 days** of AGM) and **MGT-7 / MGT-7A** (within **60 days** of AGM); Board/statutory registers | Mandatory (`M`) for HENU OS PRIVATE LIMITED |
| **DPDP Act, 2023 & DPDP Rules, 2025** | MeitY (`meity.gov.in`) | Staggered enforcement timeline; Data Protection Board of India (DPBI) established; phased compliance windows (12–18 months) for fiduciary obligations | Mandatory (`M`) for Privacy & Data Protection policies; avoid claiming false "certified" compliance |
| **IT Act, 2000** (Sec 43A / SPDI Rules, Sec 72A) & **Indian Contract Act, 1872** (Sec 27) & **Copyright Act, 1957** (Sec 17) | India Code / MeitY | Sec 27 Contract Act voids **post-employment non-compete** restraints; Sec 17(c) Copyright Act vests employee works in employer, whereas **freelancer/contractor IP requires explicit written assignment** | Critical for NDA, IP Assignment, and Exit policies |

---

## 3. Policy Classification Matrix (`M` / `C` / `R`)

- **`M` — Mandatory where applicable:** Required by statute for a Private Limited company / employer / digital platform.
- **`C` — Conditional:** Triggered by headcount (`10+` / `20+`), wage ceiling (`₹21,000`), or specific service/engagement model.
- **`R` — Recommended:** Sound corporate governance, operational clarity, and risk management.

| Category / Policy | Class | Legal Basis / Trigger |
| --- | :---: | --- |
| Privacy Policy (`PUB-03`) & Data Protection (`PUB-06`) | **M** | IT Act 2000, DPDP Act 2023 & DPDP Rules 2025 |
| Website Terms & Conditions (`PUB-04`) & Cookie Policy (`PUB-05`) | **M** | Indian Contract Act 1872, IT Act, DPDP consent transparency |
| POSH Policy (`EP-F-10` / `HENU-EMP-19`) | **M** | POSH Act 2013 (all workplaces; IC at `10+`, LC at `<10`) |
| Working Hours, Weekly Off, Breaks, Leave (`EP-B-01..03`, `EP-D-01..05`) | **M** | Gujarat Shops Act 2019 (Ahmedabad) & Rajasthan Shops Act 1958 (Pali) |
| Statutory Deductions & Minimum Wages (`EP-C-05`) | **M** | Code on Wages 2019, State Minimum Wages, TDS (Income-tax Act) |
| Corporate Governance & Board/MCA Disclosures (`HENU-CMP-01`) | **M** | Companies Act 2013 (`AOC-4`, `MGT-7A`) |
| EPF & ESI Policy Provisions | **C** | EPF at `20+` (or voluntary); ESI at `10+` & `≤ ₹21,000/mo` |
| Maternity Benefit & Gratuity Policies | **C** | `10+` employees threshold (26 weeks / 5 years service) |
| Freelancer & Independent Contractor Policies (`EP-A-05`, `EP-A-06`) | **C** | Explicit IP assignment under Copyright Act Sec 17 & TDS Sec 194J/194C |
| Service-Specific Client Policies (`PUB-12`–`PUB-17`, `CLI-*`) | **C** | Differentiated by service (DM retainer vs. Software 27-day bug warranty vs. AI) |
| Internship, Remote/Hybrid, AI Tool Usage, Appraisal, Sales Incentives | **R** | Operational clarity, IP hygiene, and commercial consistency |

---

## 4. Detailed Audit Findings

### 4.1 Critical Statutory Conflicts & Outdated/Unlawful Provisions

1. **Unlawful Working Hours (`question.md`):**
   - *Finding:* Operational notes mention **15 hours/day** for full-time staff and **9 hours/day** for part-time staff.
   - *Legal Conflict:* Exceeds **Gujarat Shops & Establishments Act, 2019** (`10` hrs/day, `48` hrs/week, `10.5` hrs spread-over) and **Rajasthan Shops & Commercial Establishments Act, 1958** (`9` hrs/day, `48` hrs/week, `12` hrs spread-over).
   - *Correction:* Cap standard working hours at `≤ 9 hrs/day` (Pali/RJ) and `≤ 9–10 hrs/day` within `48 hrs/week` (Ahmedabad/GJ), with statutory `2x` overtime rules and `30`-minute rest intervals.

2. **Insufficient Casual & Sick Leave (`question.md`):**
   - *Finding:* Operational notes propose `4` Casual Leave + `4` Sick Leave per year.
   - *Legal Conflict:* **Gujarat Shops & Establishments Act, 2019 (Sec 18)** prescribes **`7` Casual Leave + `7` Sick Leave** per year (non-carry-forward), plus **Earned Leave** (`1` day per `20` days worked after `240` days).
   - *Correction:* Update `EP-D-01`, `EP-D-02`, and `EP-D-03` to reflect state-specific statutory floors for Gujarat and Rajasthan separately.

3. **Unlawful Salary Deductions / Wage Withholding Risk:**
   - *Finding:* Ensure disciplinary, notice-period, and asset-damage policies do not permit arbitrary salary fines or indefinite wage withholding.
   - *Legal Rule:* Under the **Code on Wages, 2019** (Chapter III), total deductions cannot exceed **`50%` of wages**, and fines/damage deductions require show-cause notice and statutory limits.

4. **Post-Employment Non-Compete Risk (`EP-F-02`, `EP-F-03`, `EP-G-07`):**
   - *Finding:* Any blanket restriction barring former employees from working for competitors after exit is **void under Section 27 of the Indian Contract Act, 1872**.
   - *Correction:* Restrict post-exit obligations strictly to **confidentiality, trade secrets, and non-solicitation** where lawful, never blanket non-competes.

5. **Freelancer / Contractor IP Ownership Gap (`EP-A-05`, `EP-A-06`, `EP-F-04`):**
   - *Finding:* Unlike employees under **Section 17(c) of the Copyright Act, 1957**, independent contractors and freelancers retain copyright unless assigned in writing.
   - *Correction:* Require executed written IP Assignment clauses for all freelancers, interns (if unpaid/non-employee), and contractors.

### 4.2 Missing Policies

The following policies are **missing** from the `EP-*` / `PUB-*` library and should be created as `DRAFT` (`legalReviewStatus = NOT_REVIEWED`):
1. **Maternity Benefit & Paternity Leave Policy** (`C` — mandatory at `10+` employees under Maternity Benefit Act, 1961).
2. **Gratuity Policy** (`C` — mandatory at `10+` employees under Payment of Gratuity Act, 1972).
3. **Grievance Redressal Policy** (`M`/`R` — Industrial Relations Code, 2020 / workplace governance).
4. **Equal Opportunity & Disability Inclusion Policy** (`C` — Rights of Persons with Disabilities Act, 2016).
5. **GST Invoicing, TDS & Commercial Tax Compliance Notice** (`R` — clarifies GSTIN `08AAICH3195CIZL` & TDS Sec 194J/194C in client terms).
6. **Grievance Officer & DPDP Data Principal Rights Procedure** (`M` — explicit contact details, response timelines, and consent withdrawal mechanism under DPDP Act, 2023 & IT Rules).

### 4.3 Duplicate Content & Test Artifacts

1. **Public Portal Overlap:** `PUB-01`–`PUB-17` duplicate the older `PUB-COMP-01`, `PUB-LEG-01`, `PUB-POL-01`, `PUB-PRIV-01`, `PUB-SVC-01`, and `PUB-TERMS-01` records. Archive the 6 older `PUB-*-01` records to avoid contradictory public terms.
2. **Employee Portal Overlap:** `EP-A-01`–`EP-G-07` (`57` docs) overlap with `HENU-EMP-01`–`19` and `EMP-*-01` (`3` docs). Consolidate onto `EP-*` as the canonical Employee Policy Library and archive duplicate `HENU-EMP-*` / `EMP-*` records.
3. **Client Portal Overlap:** `CLI-*` (`6` docs) overlap with `HENU-CLI-*` and `PUB-10`–`PUB-17`. Maintain `CLI-*` for logged-in client portal policies and `PUB-10`–`PUB-17` for public service pages, ensuring identical refund/warranty/cancellation terms.
4. **Published Test Artifacts:** `HENU-TEST-224` (`Test Draft Policy`) and `QA-POL-210` (`QA Workflow Policy`) are currently `PUBLISHED` in the database. **Archive or delete both immediately.**

### 4.4 Inconsistent & Contradictory Terms (Client & Commercial)

- **60% Advance / 40% Milestone vs. Monthly Retainers:** Ensure `PUB-12` (Digital Marketing Services) explicitly states monthly advance/retainer billing and **does not** inherit the `27`-day software bug-fixing warranty (`PUB-14` / `CLI-WAR-01`), which applies strictly to custom software/web/mobile deliverables.
- **Public Terms vs. Individual Contracts:** Every public policy (`PUB-04`, `PUB-10`, `PUB-12`–`PUB-17`) must include an explicit precedence clause: *"In the event of any conflict between these public service policies and a mutually executed Master Service Agreement (MSA) or Statement of Work (SOW), the executed MSA/SOW shall prevail."*
- **Misleading Guarantees:** Remove any absolute "100% uptime", "guaranteed SEO/ad ROI", or "unconditional refund" phrasing; state objective acceptance criteria and cancellation windows.

### 4.5 Unverified Legal References & Required Legal Review

- **All `153` policies** currently have `legalReviewStatus = NOT_REVIEWED`.
- Before publishing binding terms, an **Advocate / Company Secretary (CS) / Chartered Accountant (CA)** must review:
  1. **Labour & HR (`EP-B-*`, `EP-C-*`, `EP-D-*`, `EP-F-10`, `EP-G-*`):** Verify Gujarat vs. Rajasthan working hours, leave caps, Labour Codes wage definition (`50%` rule), and POSH IC/LC structure.
  2. **Privacy & IT (`PUB-03`, `PUB-05`, `PUB-06`, `PUB-07`):** Verify DPDP Rules 2025 phased obligations and Grievance Officer appointment.
  3. **Commercial & Tax (`PUB-04`, `PUB-10`, `PUB-12`–`PUB-17`, `CLI-*`):** Verify GST/TDS wording, limitation of liability, IP ownership, and 27-day bug-fixing warranty scope.

---

## 5. Admin Content Rules Enforced in Code

To prevent accidental publication of unvetted legal text, the following database and UI controls are implemented:
- `PolicyDocument.legalClassification`: `"M" | "C" | "R"` (defaults to `"R"`).
- `PolicyDocument.legalReviewStatus`: `"NOT_REVIEWED" | "PENDING_LEGAL_REVIEW" | "LEGAL_COMMENTS_ADDED" | "LEGALLY_REVIEWED_BY_COUNSEL"` (always defaults to `"NOT_REVIEWED"` on `POST /api/policies`).
- `PolicyDocument.legalReviewerName`: Optional name of reviewing Advocate/CS/CA.
- **Zero Auto-Approval:** Creating or editing a policy never marks `legalReviewStatus` as reviewed or approved, and never auto-publishes a `DRAFT`.
