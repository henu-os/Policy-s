# PUB-05 — Cookie & Browser Storage Policy

## 1. Document ID
`PUB-05`

## 2. Policy Title
Cookie & Browser Storage Policy

## 3. Version
`2.0`

## 4. Effective Date
`2026-12-24`

## 5. Last Updated Date
`2026-12-24`

## 6. Issuing Entity
**HENU OS PRIVATE LIMITED** (`https://www.henuos.in/`)

## 7. Introduction
This Cookie & Browser Storage Policy explains how **HENU OS PRIVATE LIMITED** uses essential cookies, `HttpOnly` authentication cookies, and browser `localStorage` on `https://www.henuos.in/` and `https://dochenuos.netlify.app/`.

## 8. Purpose
Provide clear, accurate disclosure of browser storage technologies used for session security and theme accessibility, without deploying hidden third-party ad-tracking pixels on the Policy Portal.

## 9. Scope
Applies to all public and authenticated pages of the HENU OS Corporate Policies & Terms portal and main website.

## 10. Applicability
Applies to all visitors and authenticated portal users.

## 11. Definitions
- **"Cookie"** means a small text file stored by your browser to maintain session state or preferences.
- **"localStorage"** means client-side browser storage used to remember UI preferences such as Light/Dark theme.
- **"Strictly Necessary Cookie"** means a cookie essential for security, authentication, or core page rendering.

## 12. Detailed Provisions
### 12.1 Storage & Cookies Used on the Policy Portal
| Key / Name | Type | Purpose | Duration |
| :--- | :--- | :--- | :--- |
| `henu_session` | `HttpOnly`, `SameSite=Lax` Cookie | Authenticates signed-in Employee, Client, and Admin sessions | `7` days or until Sign Out |
| `henu-theme` | Browser `localStorage` | Remembers Light / Dark / System theme preference to prevent visual flash | Persistent until cleared |
| `sb-*` (where Supabase SSR active) | Session Cookie | Maintains Supabase session continuity | Session / configured TTL |

### 12.2 No Behavioral Ad-Tracking on Policy Portal
The HENU OS Policy Portal (`dochenuos.netlify.app`) does **not** run third-party behavioral advertising cookies or sell browsing profiles.

## 13. Rights and Responsibilities
Visitors may block or clear cookies and `localStorage` at any time via browser settings (Chrome, Edge, Safari, Firefox).

## 14. Procedures
To clear stored preferences: open Browser Settings → Privacy & Security → Clear browsing data / Site data for `henuos.in` or `dochenuos.netlify.app`.

## 15. Conditions and Limitations
Disabling strictly necessary `henu_session` cookies prevents signing in to authenticated Employee, Client, and Admin portals, while Public Policy reading (`/policies/public`) remains fully functional without cookies.

## 16. Exceptions
Main marketing website (`henuos.in`) analytics or embedded third-party widgets, if enabled, are disclosed in the respective site notice.

## 17. Grievance and Escalation
Cookie or privacy questions: `info@henuos.in` (`+91 8094100513`).

## 18. Applicable Legal Framework
- **Information Technology Act, 2000** & **DPDP Act, 2023** (transparency and consent principles).

## 19. Amendments and Updates
Updated whenever new cookies or storage keys are introduced.

## 20. Contact Information
- **HENU OS PRIVATE LIMITED** | `info@henuos.in` | `+91 8094100513` | `https://www.henuos.in/`
