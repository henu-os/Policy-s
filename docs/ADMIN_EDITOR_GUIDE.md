# Admin Content Editor Guide (`/admin`)

## 1. Access & Security

- Only users with `ADMIN` or `SUPER_ADMIN` roles can access `/admin` or call write endpoints (`POST /api/policies`, `PATCH /api/policies/[id]`, `PATCH /api/policies/[id]/status`, `DELETE /api/policies/[id]`).
- Public registration is disabled.

---

## 2. Creating a Policy (`Write` Tab)

1. Select the **Target Portal** (`Public Portal`, `Public Service Policies`, `Employee Portal`, `Department Policies`, or `Client Portal`).
2. Enter a unique **Policy ID** (`docCode`), **Category**, **Policy Title**, **Effective Date**, **Applicable Audience**, and **Legal Classification** (`M`, `C`, or `R`).
3. Write the introduction and main body using the formatting toolbar (Headings, Bold, Italic, Lists, Tables, Links, Quotes, `#Anchor`), plus structured **Sections**, **Definitions**, and **Important Notices**.
4. Use **Light Preview** / **Dark Preview** and **Desktop** / **Mobile** toggles to verify layout before saving.
5. Click **Save Draft** (creates `v1.0` in `DRAFT` with `legalReviewStatus = NOT_REVIEWED`) or **Publish Policy**.

---

## 3. Managing, Versioning & Publishing (`Organize & Publish` Tab)

- **Filter:** Filter policies by `All`, `Public`, `Service`, `Client`, or `Department`.
- **Edit & Versioning:** Click **Edit** to update title, content, `legalClassification`, `legalReviewStatus` (`NOT_REVIEWED`, `PENDING_LEGAL_REVIEW`, `LEGAL_COMMENTS_ADDED`, `LEGALLY_REVIEWED_BY_COUNSEL`), or `legalReviewerName`. Saving creates an incremented version (`1.0` -> `1.1`) while preserving all prior snapshots in **Versions**.
- **Lifecycle Actions:** **Publish**, **Unpublish** (returns to `DRAFT`), **Archive**, and **Restore** (returns archived policy to `DRAFT`).
- **Output:** Click **URL** to copy the direct link, **Read / Print** to open `/policies/[id]`, or **PDF** to download the formatted PDF.
