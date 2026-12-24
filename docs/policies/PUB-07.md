# PUB-07 — Information Security & Vulnerability Reporting Policy

## 1. Document ID
`PUB-07`

## 2. Policy Title
Information Security & Vulnerability Reporting Policy

## 3. Version
`2.0`

## 4. Effective Date
`2026-12-24`

## 5. Last Updated Date
`2026-12-24`

## 6. Issuing Entity
**HENU OS PRIVATE LIMITED** (`https://www.henuos.in/`)

## 7. Introduction
**HENU OS PRIVATE LIMITED** implements layered technical and administrative controls to protect its corporate policy portals, internal repositories, and client engineering environments against unauthorized access, tampering, or data exposure. This Policy also establishes a responsible vulnerability disclosure channel.

## 8. Purpose
1. Communicate HENU OS's baseline security architecture transparently without making false claims of external ISO/SOC certifications not yet obtained.
2. Provide a safe, structured channel for security researchers and users to report potential vulnerabilities.

## 9. Scope
Covers all HENU OS web applications, APIs, cloud databases, source-code repositories, and employee endpoints.

## 10. Applicability
Applies to HENU OS personnel, clients using HENU OS portals, and independent security researchers.

## 11. Definitions
- **"Vulnerability"** means a technical weakness that could allow unauthorized access, data exposure, or service disruption.
- **"CERT-In"** means the Indian Computer Emergency Response Team under MeitY.

## 12. Detailed Provisions
### 12.1 Baseline Security Controls
- **Transport Encryption:** HTTPS/TLS enforced for all web and API traffic.
- **Credential Security:** Passwords hashed using `scrypt` with per-user random salts and timing-safe comparison; session tokens signed via HMAC-SHA256 in `HttpOnly`, `SameSite=Lax` cookies.
- **Server-Side Authorization:** Role-Based Access Control (RBAC) enforced on every protected route and API endpoint; public visitors cannot read `DRAFT` or `PRIVATE` documents.
- **Secret Management:** Database credentials and API keys stored in isolated environment variables, excluded from source-control repositories.
- **Audit Logging:** Policy creation, edits, status changes, and login attempts are logged.

### 12.2 Responsible Vulnerability Reporting
Security researchers who discover a suspected vulnerability in `henuos.in` or `dochenuos.netlify.app` are encouraged to report it privately to `support@henuos.in` / `info@henuos.in` with steps to reproduce, **without** exploiting data, degrading availability (DDoS), or exfiltrating records.

## 13. Rights and Responsibilities
- **Researcher Responsibilities:** Act in good faith, avoid destructive testing, and allow reasonable remediation time prior to public disclosure.
- **HENU OS Responsibilities:** Acknowledge good-faith vulnerability reports within `48` hours and prioritize remediation.

## 14. Procedures
1. Report sent to `support@henuos.in` → Triage & Acknowledgement (`48` hours) → Patch & Verification → Incident logging (and CERT-In notification within `6` hours where legally triggered under April 2022 Directions).

## 15. Conditions and Limitations
Unauthorized automated scanning, brute-force attacks, or data exfiltration without prior written authorization violates Section 43/66 of the IT Act, 2000.

## 16. Exceptions
Controlled penetration tests authorized in writing under a client SOW are governed by the signed test-authorization letter.

## 17. Grievance and Escalation
Security desk: `support@henuos.in` | `info@henuos.in` | `+91 8094100513`.

## 18. Applicable Legal Framework
- **Information Technology Act, 2000** (Sections 43, 43A, 66, 70B) & **CERT-In Directions (28 April 2022)**.

## 19. Amendments and Updates
Reviewed semi-annually as infrastructure evolves.

## 20. Contact Information
- **HENU OS PRIVATE LIMITED** | `support@henuos.in` | `info@henuos.in` | `+91 8094100513`
