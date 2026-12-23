# HENU OS Corporate Hub — Portal Guide

The **HENU OS Corporate Hub** is organized into **five user-facing portals** and **one isolated Super Admin console**. Users are routed automatically on sign-in based on their RBAC role (`src/lib/portals.ts`).

| Portal | Route | Target Roles | Included Modules |
| :--- | :--- | :--- | :--- |
| **Public Portal** | `/public` | Unauthenticated visitors, `PUBLIC_VIEWER` | Company Information, Public Policies, Public Terms & Conditions, Services, Service Policies, Website Legal Documents, Privacy Policy |
| **Employee Portal** | `/employee` | `EMPLOYEE`, `INTERN`, `FREELANCER`, `INDEPENDENT_CONTRACTOR`, `DEPARTMENT_HEAD`, `MANAGER` | My Employment Agreements, My NDA Agreements, Employee Handbook, Company Policies, Department Policies, Applicable Employment Policies, Performance Policies, Performance Reviews & Feedback, Acknowledgement History |
| **Client Portal** | `/client` | `CLIENT` | Published Client Policies, Service Policies, Service Terms, Refund Policy, Cancellation Policy, Warranty Policy, Revision Policy, Privacy Policy, Client Guidelines |
| **Sales Portal** | `/sales` | `SALES_EXECUTIVE` | Sales Code of Conduct, Commission Policy, Incentive Policy, Pricing Policy, Discount Approval Policy, Referral Policy, Client Communication SOP, Sales Ethics, Sales Department Rules, Applicable Employment Policies, Policy Updates |
| **Admin Portal** | `/admin` | `ADMIN`, `HR_EXECUTIVE`, `BOARD_GOVERNANCE` | Policy Builder, Agreement Builder, Document Templates, Clause Library, Document Library, Review & Approval, Version Control, Publishing, Archiving, Acknowledgement & Activity Reports |
| **Super Admin Console** | `/super-admin` | `SUPER_ADMIN` (isolated) | System Configuration, User Access, Role Permissions, Security, Audit Logs, Backups, Integrations |
