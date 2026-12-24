# PUB-15 — Mobile Application Development Service Policy

## 1. Document ID
`PUB-15`

## 2. Policy Title
Mobile Application Development Service Policy

## 3. Version
`2.0`

## 4. Effective Date
`2026-12-24`

## 5. Last Updated Date
`2026-12-24`

## 6. Issuing Entity
**HENU OS PRIVATE LIMITED** (`https://www.henuos.in/`)

## 7. Introduction
This Mobile Application Development Service Policy governs native and cross-platform Android and iOS application engineering, backend API integration, testing, and app-store release support delivered by **HENU OS PRIVATE LIMITED**. Mobile ecosystems depend heavily on Google Play Console, Apple App Store Connect, OS updates, and diverse hardware devices; this Policy clarifies those technical and store dependencies alongside HENU OS's commercial and warranty commitments.

## 8. Purpose
1. Define Android and iOS development, device compatibility matrices, and API integration standards.
2. Clarify Client ownership of Google Play and Apple Developer accounts and third-party store-review authority.
3. Specify testing, release handover, `27`-day bug-fixing warranty, and source-code/IP transfer rules.

## 9. Scope
Applies to all Android, iOS, React Native, Flutter, and companion backend API projects commissioned from HENU OS.

## 10. Applicability
Applies to all mobile app clients unless varied by a signed MSA/SOW.

## 11. Definitions
- **"Store Accounts"** means the Client's Google Play Console and Apple Developer Program accounts.
- **"Target OS Matrix"** means the minimum and maximum Android/iOS versions specified in the SOW.
- **"Build Artifact"** means signed `.aab`/`.apk` (Android) or `.ipa` / TestFlight build (iOS).

## 12. Detailed Provisions
### 12.1 Android & iOS Development and Device Compatibility
HENU OS builds responsive mobile interfaces targeting the active mainstream OS versions defined in the SOW (typically current and prior `2` major Android/iOS releases). Obsolete OS versions, rooted/jailbroken devices, and unsupported custom OEM ROMs are excluded unless expressly contracted.

### 12.2 App Store Dependencies & Account Ownership
- **Client-Owned Developer Accounts:** Apps must be published under the **Client's own** Google Play Console and Apple Developer accounts (which require DUNS/business verification and annual Apple/Google fees paid directly by the Client).
- **Store Review Disclaimers:** Google Play and Apple App Store enforce independent content, privacy, payment (In-App Purchase), and age-rating policies. HENU OS assists with store metadata, screenshots, and review responses, but cannot guarantee store approval timelines or override Apple/Google policy rejections caused by the Client's underlying business model.

### 12.3 Testing, API Integrations & Security
Apps undergo internal emulator and physical-device testing, push-notification/deep-link checks, and API error-handling verification prior to TestFlight / internal APK UAT. Sensitive tokens are never hardcoded in mobile binaries; HTTPS/TLS and secure token storage (Keychain/Keystore) are enforced.

### 12.4 Release, Source Code & IP
Upon settlement of the `40%` delivery milestone (`60/40` default), HENU OS deploys the final store builds and transfers the complete custom mobile source-code repository to the Client (`PUB-V-01`).

### 12.5 27-Day Bug-Fixing Warranty & Maintenance
Turnkey mobile builds include a **`27`-day free bug-fixing warranty** for reproducible SRS defects after handover/release. Post-handover OS breaking changes released by Apple/Google, SDK deprecations (e.g., new Play Store target-API mandates), and ongoing feature updates are covered under a Maintenance retainer (`PUB-17`).

## 13. Rights and Responsibilities
- **Client Responsibilities:** Register and fund Google/Apple Developer accounts, provide Privacy Policy URLs and app-store assets, complete UAT within `7` business days, and maintain backend API uptime.
- **HENU OS Responsibilities:** Deliver clean, crash-tested builds, configure secure API communication, and support initial store submission.

## 14. Procedures
1. UI/UX Prototype & SOW (`60%` Advance) → Core App & API Engineering → Internal QA → TestFlight / Internal APK UAT (`7` days) → `40%` Delivery Payment → Store Submission & Source Handover → `27`-Day Warranty.

## 15. Conditions and Limitations
If Apple/Google rejects a build due to missing Client business licenses (e.g., fintech/healthcare/gaming compliance), remediation falls outside free warranty scope.

## 16. Exceptions
Enterprise MDM/private distribution builds follow custom deployment terms in the SOW.

## 17. Grievance and Escalation
Technical issues: `support@henuos.in`. Commercial escalations: `info@henuos.in` (`+91 8094100513`).

## 18. Applicable Legal Framework
- **Indian Contract Act, 1872** & **Copyright Act, 1957**.
- **Information Technology Act, 2000** & **DPDP Act, 2023** (mobile app privacy notices & permissions).

## 19. Amendments and Updates
Updated as mobile OS and store policies evolve.

## 20. Contact Information
- **HENU OS PRIVATE LIMITED** | `info@henuos.in` | `support@henuos.in` | `+91 8094100513` | `https://www.henuos.in/`
