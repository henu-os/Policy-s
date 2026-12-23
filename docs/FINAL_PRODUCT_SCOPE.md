# HENU OS Corporate Policies & Terms — Final Product Scope

**Project**: HENU OS Corporate Policies & Terms  
**Company**: HENU OS PRIVATE LIMITED (`https://www.henuos.in/`)  
**Product Type**: Enterprise Policy & Terms Reading Website

## Only Four Components

### 1. Public Policy Reading Portal (`/public`)
- **Access**: Open to all visitors (no login required).
- **Content**: Company Information, Public Policies, Public Terms & Conditions, Service Policies, Website Legal Documents, and Privacy Policy (`status = PUBLISHED`, `visibility = PUBLIC`).
- **Reader Experience**: Google Privacy & Terms–inspired 3-part layout (`/policies/[id]`) with Table of Contents, active section highlighting, in-document search, copy section link, print, PDF/DOCX export, and Light/Dark/System themes.

### 2. Employee Policy Reading Portal (`/employee`)
- **Access**: Authenticated internal users (`EMPLOYEE`, `INTERN`, `FREELANCER`, `INDEPENDENT_CONTRACTOR`, `DEPARTMENT_HEAD`, `MANAGER`, `HR_EXECUTIVE`, `SALES_EXECUTIVE`).
- **Content**: Published Company Policies, Employee Policies, Department Policies, Handbook, and Policy Acknowledgements (`PolicyAcknowledgement`).
- **Excluded**: No attendance, leave, payroll, salary, performance reviews, or HR administration.

### 3. Client Policy Reading Portal (`/client`)
- **Access**: Authenticated `CLIENT` users (and Admin preview).
- **Content**: Published Client-Facing Policies, Service Policies, Service Terms, Refund Policy, Cancellation Policy, Warranty Policy, Revision Policy, Privacy Policy, and Client Guidelines.
- **Excluded**: No projects, invoices, payments, support tickets, or CRM.

### 4. Simple Admin Content Editor (`/admin`)
- **Access**: Authenticated `ADMIN` and `SUPER_ADMIN` content editors.
- **Purpose**: Writing, editing, organizing (by category group), previewing (Light Mode & Dark Mode), versioning (`PolicyVersion`), and publishing/archiving `PolicyDocument` records.
- **Not a Management Dashboard**: No KPI management widgets, no HRMS, no CRM, no payroll, no approval queues, no enterprise analytics.
