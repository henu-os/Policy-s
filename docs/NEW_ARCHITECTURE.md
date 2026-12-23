# HENU OS Corporate Policies & Terms — New Architecture

## 1. System Overview
A minimal, secure Next.js (App Router + TypeScript) and Prisma/SQLite (PostgreSQL-ready) documentation platform dedicated exclusively to publishing and reading corporate policies and terms.

```
+-------------------------------------------------------------------+
|                   NEXT.JS APP ROUTER (4 PORTALS)                  |
|  /public (No Auth) | /employee | /client | /admin (Content Editor)|
|  Shared 3-Part Reader: /policies/[id] (TOC, Search, Print, PDF)   |
+---------------------------------+---------------------------------+
                                  |
+---------------------------------v---------------------------------+
|                    AUTH & POLICY API LAYER                        |
|  /api/auth/* (scrypt, HttpOnly sessions, MFA, lockout, reset)     |
|  /api/policies/* (CRUD, versioning, status, export, acknowledge)  |
|  /api/health                                                      |
+---------------------------------+---------------------------------+
                                  |
+---------------------------------v---------------------------------+
|               PRISMA ORM (11 CORE TABLES ONLY)                    |
|  Auth: User, Role, Permission, RolePermission, Session,           |
|        LoginHistory, PasswordResetToken                           |
|  Policies: PolicyDocument, PolicyVersion, PolicyAcknowledgement   |
|  Audit: AuditLog                                                  |
+-------------------------------------------------------------------+
```

## 2. Theme & Design System
- **Light Mode**: `#6D4AFF` Primary, `#171329` Text, `#FFFFFF` Background, `#F7F7FB` Secondary Surface, `#E8E6EF` Borders.
- **Dark Mode**: `#9B85FF` Primary, `#F4F2FA` Text, `#111114` Background, `#18181D` Surface, `#151519` Sidebar, `#303039` Borders.
- **Anti-Flash**: Inline script in `src/app/layout.tsx` sets theme before first paint.
