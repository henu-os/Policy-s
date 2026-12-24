# HENU OS — Public Policy Content Implementation Plan

**Objective:** Execute a controlled, legally reviewed rollout of the **56** canonical Public Policies (`PUB-A-01`–`PUB-Y-22`) without modifying the established UI/UX or auto-publishing unreviewed legal text.

---

## Phase 1: Verification & Cleanup Gates (Pre-Drafting)
1. **Verify Corporate & Tax Records:** Confirm GSTIN (`08AAICH3195C1ZL` vs. `08AAICH3195CIZL`) against `FORM GST REG-06` and verify CIN `U62099RJ2025PTC109150` against MCA Certificate of Incorporation.
2. **Designate Grievance Officer:** Confirm the named Grievance Officer, email, and address for `PUB-I-01` and `PUB-D-01`.
3. **Archive Legacy Duplicates:** Mark `PUB-COMP-01`, `PUB-LEG-01`, `PUB-POL-01`, `PUB-PRIV-01`, `PUB-SVC-01`, `PUB-TERMS-01`, and `HENU-CLI-01`–`HENU-CLI-09` as `ARCHIVED` in `/admin/content` once replacements are ready.

---

## Phase 2: P0 Core Legal & Identity Drafting (`DRAFT` + `NOT_REVIEWED`)
Draft full-length, structured policies (with Introduction, Definitions, Scope, Clauses, Responsibilities, Procedures, Exceptions, and Precedence Notice) for all **P0** documents:
- Identity & Governance: `PUB-A-01`, `PUB-A-02`, `PUB-A-03`
- Website, Privacy & Security: `PUB-C-01`, `PUB-C-02`, `PUB-D-01`, `PUB-D-02`, `PUB-E-01`, `PUB-F-01`, `PUB-I-01`
- Commercial & Service Pillars: `PUB-L-01`, `PUB-L-02`, `PUB-M-01`, `PUB-N-01`, `PUB-N-02`, `PUB-O-01`, `PUB-O-02`, `PUB-P-01`, `PUB-Q-01`, `PUB-S-01`, `PUB-U-01`, `PUB-V-01`, `PUB-X-01`, `PUB-Y-02`–`PUB-Y-04`, `PUB-Y-06`, `PUB-Y-07`, `PUB-Y-10`, `PUB-Y-11`, `PUB-Y-17`, `PUB-Y-18`.

---

## Phase 3: P1 & P2 Service Pillar Expansion (`DRAFT` + `NOT_REVIEWED`)
Draft remaining **P1** and **P2** documents (`PUB-B-01`–`02`, `PUB-F-02`, `PUB-G-01`, `PUB-H-01`, `PUB-J-01`, `PUB-K-01`, `PUB-M-02`, `PUB-R-01`, `PUB-T-01`, `PUB-W-01`, `PUB-Y-01`, `PUB-Y-05`, `PUB-Y-08`, `PUB-Y-09`, `PUB-Y-12`–`16`, `PUB-Y-19`–`22`).

---

## Phase 4: External Legal, CS & CA Review
1. Set `legalReviewStatus = PENDING_LEGAL_REVIEW` in `/admin/content` for each batch.
2. Obtain sign-off from:
   - **Advocate / Privacy Counsel:** `PUB-C-*`, `PUB-D-*`, `PUB-E-*`, `PUB-I-01`, `PUB-O-*`, `PUB-V-01`, `PUB-X-01`, `PUB-Y-06`, `PUB-Y-17`.
   - **Chartered Accountant (CA):** `PUB-A-01` (GSTIN), `PUB-M-01` (GST/TDS), `PUB-H-01` (tax retention).
   - **Company Secretary (CS):** `PUB-A-01` (CIN/MCA disclosures), `PUB-B-01`.
3. Record `legalReviewerName` and set `legalReviewStatus = LEGALLY_REVIEWED_BY_COUNSEL`.

---

## Phase 5: Controlled Publication
- Only after Phase 4 sign-off, publish approved documents via `/admin/content` (`status = PUBLISHED`, `visibility = PUBLIC`), preserving all prior `PolicyVersion` snapshots.
