# Supabase + Netlify Setup Guide

## 1. Files to Upload to Supabase (in Order)

Open your Supabase project → **SQL Editor** → **New query** (or **Run SQL**):

1. **First:** `supabase/001_schema.sql` — Creates all tables, indexes, and foreign keys in PostgreSQL.
2. **Second:** `supabase/002_seed_data.sql` — Inserts all `14` roles, `120` permissions, `17` users, `195` policy documents, and `108` version snapshots.

---

## 2. Secrets / Environment Variables to Add in Netlify

Go to **Netlify → Your Site → Site configuration → Environment variables** and add:

- **`DATABASE_URL`**: From Supabase **Project Settings → Database → Connection string → URI (Session or Transaction Pooler)**. Replace `[YOUR-PASSWORD]` with your Supabase database password. Example:
  `postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true`
- **`AUTH_SECRET`**: Any strong random secret string (32+ characters).

*(Do **NOT** put these secrets in Git.)*

---

## 3. Redeploy on Netlify

Go to **Netlify → Deploys → Trigger deploy → Clear cache and deploy site**.
