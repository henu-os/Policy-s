export type PortalKey = "PUBLIC" | "EMPLOYEE" | "CLIENT" | "ADMIN";

export interface PortalNavItem {
  id: string;
  label: string;
  href: string;
  sectionKey: string;
}

export interface PortalConfig {
  key: PortalKey;
  name: string;
  subtitle: string;
  basePath: string;
  items: PortalNavItem[];
}

export const PORTAL_CONFIGS: Record<PortalKey, PortalConfig> = {
  PUBLIC: {
    key: "PUBLIC",
    name: "Public Policy Portal",
    subtitle: "Company Information, Public Policies, Terms & Conditions & Privacy Policy",
    basePath: "/policies/public",
    items: [
      { id: "pub-company", label: "Company Information", href: "/policies/public?tab=company", sectionKey: "company" },
      { id: "pub-policies", label: "Public Policies", href: "/policies/public?tab=policies", sectionKey: "policies" },
      { id: "pub-terms", label: "Public Terms & Conditions", href: "/policies/public?tab=terms", sectionKey: "terms" },
      { id: "pub-service-policies", label: "Service Policies", href: "/policies/public?tab=service-policies", sectionKey: "service-policies" },
      { id: "pub-legal", label: "Website Legal Documents", href: "/policies/public?tab=legal", sectionKey: "legal" },
      { id: "pub-privacy", label: "Privacy Policy", href: "/policies/public?tab=privacy", sectionKey: "privacy" },
    ],
  },
  EMPLOYEE: {
    key: "EMPLOYEE",
    name: "HENU OS TEAM PORTAL",
    subtitle: "Team Handbook, Company Policies, Department Policies & Acknowledgements",
    basePath: "/policies/employees",
    items: [
      { id: "emp-handbook", label: "Team Handbook", href: "/policies/employees?tab=handbook", sectionKey: "handbook" },
      { id: "emp-company", label: "Company Policies", href: "/policies/employees?tab=company", sectionKey: "company" },
      { id: "emp-dept", label: "Department Policies", href: "/policies/employees?tab=department", sectionKey: "department" },
      { id: "emp-applicable", label: "HENU OS Team Policies", href: "/policies/employees?tab=policies", sectionKey: "policies" },
      { id: "emp-ack", label: "Acknowledgement History", href: "/policies/employees?tab=acknowledgements", sectionKey: "acknowledgements" },
    ],
  },
  CLIENT: {
    key: "CLIENT",
    name: "Client Policy Portal",
    subtitle: "Client-Facing Policies, Service Terms, Refund, Cancellation & Warranty",
    basePath: "/policies/clients",
    items: [
      { id: "cli-policies", label: "All Client Policies", href: "/policies/clients?tab=policies", sectionKey: "policies" },
      { id: "cli-terms", label: "Service Terms", href: "/policies/clients?tab=service-terms", sectionKey: "service-terms" },
      { id: "cli-refund", label: "Refund Policy", href: "/policies/clients?tab=refund", sectionKey: "refund" },
      { id: "cli-cancel", label: "Cancellation Policy", href: "/policies/clients?tab=cancellation", sectionKey: "cancellation" },
      { id: "cli-warranty", label: "Warranty Policy", href: "/policies/clients?tab=warranty", sectionKey: "warranty" },
      { id: "cli-privacy", label: "Privacy Policy", href: "/policies/clients?tab=privacy", sectionKey: "privacy" },
      { id: "cli-guidelines", label: "Client Guidelines", href: "/policies/clients?tab=guidelines", sectionKey: "guidelines" },
    ],
  },
  ADMIN: {
    key: "ADMIN",
    name: "Admin Content Editor",
    subtitle: "Write, Edit, Organize & Publish Policy Content",
    basePath: "/admin/content",
    items: [
      { id: "adm-editor", label: "Write / Create Policy", href: "/admin/content?tab=editor", sectionKey: "editor" },
      { id: "adm-manage", label: "Organize & Publish Policies", href: "/admin/content?tab=manage", sectionKey: "manage" },
    ],
  },
};

export function getPortalForRole(roleKey: string): PortalKey {
  switch (roleKey) {
    case "SUPER_ADMIN":
    case "ADMIN":
    case "POLICY_ADMIN":
    case "HR_EXECUTIVE":
    case "BOARD_GOVERNANCE":
      return "ADMIN";
    case "CLIENT":
      return "CLIENT";
    case "PUBLIC_VIEWER":
      return "PUBLIC";
    default:
      return "EMPLOYEE";
  }
}

export function getPortalLandingPath(roleKey: string): string {
  const portal = getPortalForRole(roleKey);
  return PORTAL_CONFIGS[portal].basePath;
}
