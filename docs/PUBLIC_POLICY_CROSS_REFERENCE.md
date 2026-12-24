# HENU OS — Public Policy Cross-Reference & Consolidation Map

**Purpose:** Maps all `76` existing database records (`PUB-01`–`PUB-17`, `PUB-*-01`, `HENU-CLI-01`–`09`, `CP-A-01`–`CP-F-01`) to the **56 canonical documents** in [PUBLIC_POLICY_MASTER_REGISTER.md](PUBLIC_POLICY_MASTER_REGISTER.md) to eliminate duplication and contradictions.

---

## 1. Consolidation Mapping (Existing → Canonical)

| Existing Record(s) | Current Status / Issue | Canonical Target ID(s) | Recommended Action |
| :--- | :--- | :--- | :--- |
| `PUB-01`, `PUB-COMP-01` | Duplicate; `PUB-01` has `08AAICH3195CIZL` | `PUB-A-01` | Consolidate into `PUB-A-01`; verify GSTIN; archive `PUB-COMP-01` |
| `PUB-11` | Stub (`96` chars) | `PUB-A-02` | Expand with verified `henuos.in` phone, emails & Grievance Officer |
| `PUB-02`, `PUB-POL-01` | Duplicate; `PUB-POL-01` is `PRIVATE` | `PUB-A-03`, `PUB-B-01` | Consolidate & archive `PUB-POL-01` |
| `PUB-04`, `PUB-TERMS-01`, `PUB-LEG-01` | Stub (`111` chars) + duplicate | `PUB-C-01`, `PUB-C-02` | Expand into full Terms & Disclaimer; archive `PUB-TERMS-01`, `PUB-LEG-01` |
| `PUB-03`, `PUB-PRIV-01`, `HENU-CLI-08`, `CP-A-05` | Four overlapping privacy docs | `PUB-D-01`, `PUB-D-02`, `PUB-G-01`, `PUB-H-01`, `PUB-I-01` | Unify under `PUB-D-01`–`I-01`; cross-link from Client Portal |
| `PUB-05`, `PUB-LEG-01` | Cookie text split & stubbed | `PUB-E-01` | Expand with `henu-theme` & analytics cookie table |
| `PUB-07`, `CP-A-06` | Stub (`129` chars) vs. Client version | `PUB-F-01`, `PUB-F-02` | Expand security & CERT-In-aligned incident policy |
| `PUB-08`, `HENU-CLI-07`, `CP-A-07`, `CP-D-10` | Overlapping IP docs | `PUB-V-01`, `PUB-W-01` | Separate Brand/Website IP (`PUB-V-01`) & Third-Party OSS/API (`PUB-W-01`) |
| `PUB-09` | Stub (`160` chars) | `PUB-C-02` | Merge into formal Website Disclaimer |
| `PUB-10`, `HENU-CLI-02`, `CP-B-07`, `CP-A-11`, `HENU-CLI-03` | Overlapping refund/cancellation docs | `PUB-O-01`, `PUB-O-02` | Standardize refund & cancellation terms across Public and Client portals |
| `PUB-12`, `CP-C-01`–`CP-C-09` | `PUB-12` is `147` chars; `CP-C-*` detailed | `PUB-Y-10`–`PUB-Y-13`, `PUB-R-01` | Sync Public Pillar 4 docs with `CP-C-*` |
| `PUB-13`, `PUB-14`, `PUB-15`, `CP-D-01`–`CP-D-10` | `PUB-13..15` are `84–119` chars | `PUB-Y-02`–`PUB-Y-05`, `PUB-S-01` | Sync `27`-day bug warranty & `60/40` milestones across Dev pillars |
| `PUB-16`, `CP-E-01`–`CP-E-06` | `PUB-16` is `124` chars | `PUB-Y-06`, `PUB-Y-07` | Sync AI Automation & LLM API terms |
| `PUB-17`, `CP-D-09`, `PUB-SVC-01` | `PUB-17` is `105` chars | `PUB-T-01`, `PUB-Y-19` | Consolidate Maintenance & SLA; archive `PUB-SVC-01` |
| `HENU-CLI-01`–`HENU-CLI-09` | Stub (`161–178` chars) duplicates | `CP-A`–`CP-D` / `PUB-L`–`PUB-V` | Archive `HENU-CLI-01`–`09` once canonical docs are approved |

---

## 2. Service-Specific Isolation Rules

To prevent cross-contamination of commercial terms:
1. **Digital Marketing (`PUB-Y-10`–`PUB-Y-13`)** MUST reference `PUB-N-02` (Monthly Retainer) and `PUB-R-01` (`2` revisions) and MUST explicitly **exclude** `PUB-S-01` (`27`-day software bug-fixing warranty).
2. **Software / Web / Mobile / ERP / CRM (`PUB-Y-02`–`PUB-Y-09`)** MUST reference `PUB-N-01` (`60/40` milestones), `PUB-Q-01` (UAT), `PUB-S-01` (`27`-day bug warranty), and `PUB-V-01` (Source code transfer on `100%` payment).
3. **Startup Legal & Funding Advisory (`PUB-Y-16`–`PUB-Y-18`)** MUST reference `PUB-C-02` (Disclaimer) and `PUB-B-02` (No guaranteed funding/grant outcome).
