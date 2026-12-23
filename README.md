# HENU OS Corporate Policies & Terms

**Company:** HENU OS PRIVATE LIMITED  
**Website:** [https://www.henuos.in/](https://www.henuos.in/)  
**Purpose:** Official corporate policy, terms & conditions, and service policy reading platform with a dedicated Admin Content Editor.

---

## Core Portals (4 Components Only)

1. **Public Policy Reading Portal** (`/public`) — Unauthenticated public access to published company information, privacy policy, website terms, cookie policy, data protection, IP, refund policy, and service-specific policies (Digital Marketing, Website, Software, Mobile, AI Automation, Maintenance & Support).
2. **Employee Policy Reading Portal** (`/employee`) — Authenticated reading library for employees, interns, freelancers, and contractors covering employment types, working hours, salary policies, leave policies, incentives, conduct/security, and exit policies.
3. **Client Policy Reading Portal** (`/client`) — Authenticated client-facing reading portal for service terms, 60/40 payment terms, digital marketing & software development conditions, refund/cancellation policies, warranty, and data protection.
4. **Simple Admin Content Editor** (`/admin`) — Authenticated CMS for creating, editing, categorizing, previewing (Light/Dark & Desktop/Mobile), versioning, publishing, unpublishing, archiving, restoring, and exporting policies as PDF.

---

## Tech Stack

- **Framework:** Next.js 15.5.31 (App Router, React 19, TypeScript)
- **Database:** Prisma ORM + SQLite (`prisma/dev.db`)
- **Styling & Theme:** Tailwind CSS v4 with HENU OS Light (`#FFFFFF`, `#F7F7FB`, `#171329`, `#6D4AFF`) & Dark (`#111114`, `#18181D`, `#F4F2FA`, `#9B85FF`) + System Default theme switcher
- **PDF Generation:** `pdfkit` (`GET /api/policies/[id]/export?format=pdf`)

---

## Quick Start

```powershell
npm install
npx prisma generate
npx prisma db push
npm run build
npm start
```

---

## Documentation Index

- [Final Architecture](docs/FINAL_ARCHITECTURE.md)
- [Policy Content Guide](docs/POLICY_CONTENT_GUIDE.md)
- [Admin Editor Guide](docs/ADMIN_EDITOR_GUIDE.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
- [Final QA Report](docs/FINAL_QA_REPORT.md)
- [Legal Content Audit Report](docs/LEGAL_CONTENT_AUDIT_REPORT.md)
