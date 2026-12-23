# Deployment Guide — HENU OS Corporate Policies & Terms

## 1. Prerequisites

- Node.js 20+ (tested on Node.js `v24.13.0`)
- Environment variables in `.env`:
  - `DATABASE_URL="file:./dev.db"` (or production database URL)
  - `AUTH_SECRET` — Strong random secret for HMAC session signing

---

## 2. Build & Database Setup

```powershell
npm install
npx prisma generate
npx prisma db push
npx tsc --noEmit
npm run build
```

---

## 3. Running in Production

```powershell
node node_modules/next/dist/bin/next start -p 3000
```

Verify health endpoint:
- `GET http://localhost:3000/api/health` -> returns `{"ok": true, ...}`

---

## 4. Backup & Maintenance

- Back up `prisma/dev.db` before running any schema changes or seed scripts.
- Monitor `AuditLog` for policy creation, edits, status changes, and downloads.
- Never deploy with default demo passwords in production; rotate user credentials via `/api/auth/reset-password`.
