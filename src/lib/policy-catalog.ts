export type PolicyCategoryGroup =
  | "COMPANY"
  | "EMPLOYEE"
  | "DEPARTMENT"
  | "CLIENT"
  | "SALES";

export const POLICY_CATEGORIES: Record<
  PolicyCategoryGroup,
  { label: string; prefix: string; items: string[] }
> = {
  COMPANY: {
    label: "A. Company Policies",
    prefix: "HENU-CMP",
    items: [
      "Corporate Governance Policy",
      "Company Rules & Regulations",
      "Code of Conduct",
      "Internal Communication Policy",
      "Confidentiality Policy",
      "Conflict of Interest Policy",
      "Document Management Policy",
      "Information Security Policy",
    ],
  },
  EMPLOYEE: {
    label: "B. Employee Policies",
    prefix: "HENU-EMP",
    items: [
      "Full-Time Employment Policy",
      "Part-Time Employment Policy",
      "Intern Policy",
      "Freelancer Policy",
      "Contractor Policy",
      "Working Hours Policy",
      "Leave Policy",
      "Holiday Policy",
      "Probation Policy",
      "Notice Period Policy",
      "Salary Policy",
      "Incentive Policy",
      "Employee Discipline Policy",
      "Resignation Policy",
      "Termination Policy",
      "Performance Appraisal Policy",
      "Workplace Behaviour Policy",
      "Anti-Harassment Policy",
      "POSH Policy",
    ],
  },
  DEPARTMENT: {
    label: "C. Department Policies",
    prefix: "HENU-DEP",
    items: [
      "Digital Marketing Policies",
      "Software Development Policies",
      "IT Services Policies",
      "AI Automation Policies",
      "Web Development Policies",
      "Mobile Development Policies",
      "HR Policies",
      "Sales Policies",
      "Accounts Policies",
    ],
  },
  CLIENT: {
    label: "D. Client-Facing Policies",
    prefix: "HENU-CLI",
    items: [
      "Service Terms",
      "Refund Policy",
      "Cancellation Policy",
      "Revision Policy",
      "Warranty Policy",
      "Delivery Policy",
      "Intellectual Property Policy",
      "Privacy Policy",
      "Client Responsibilities Policy",
    ],
  },
  SALES: {
    label: "E. Sales Policies",
    prefix: "HENU-SAL",
    items: [
      "Commission Policy",
      "Referral Incentive Policy",
      "Sales Incentive Policy",
      "Pricing Policy",
      "Discount Policy",
      "Client Communication Policy",
    ],
  },
};

export const POLICY_WORKFLOW_STATES = [
  "DRAFT",
  "REVIEW",
  "LEGAL_REVIEW",
  "APPROVED",
  "PUBLISHED",
  "SUPERSEDED",
  "ARCHIVED",
] as const;

export function bumpVersion(current: string): string {
  const parts = current.split(".").map((n) => parseInt(n, 10));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return `${parts[0]}.${parts[1] + 1}`;
  }
  return "1.1";
}
