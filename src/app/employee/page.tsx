import { redirect } from "next/navigation";
import { requirePageUser } from "@/lib/page-auth";
import { prisma } from "@/lib/prisma";
import { PolicyPortalReader } from "@/components/PolicyPortalReader";

export const dynamic = "force-dynamic";

const EMPLOYEE_PORTAL_GROUPS = [
  "A. Employment Types",
  "B. Working Policies",
  "C. Salary & Compensation Policies",
  "D. Leave Policies",
  "E. Incentives & Performance",
  "F. Conduct & Security",
  "G. Employment Exit",
];

function getEmploymentTypeForRole(roleKey: string): string | null {
  if (roleKey === "INTERN") return "INTERN";
  if (roleKey === "FREELANCER") return "FREELANCER";
  if (roleKey === "INDEPENDENT_CONTRACTOR") return "INDEPENDENT_CONTRACTOR";
  if (["ADMIN", "SUPER_ADMIN", "HR_EXECUTIVE"].includes(roleKey)) return null; // Admins see all
  return "FULL_TIME";
}

export default async function EmployeePortalPage({
  searchParams,
}: {
  searchParams: Promise<{ doc?: string; q?: string }>;
}) {
  const user = await requirePageUser();
  if (["CLIENT", "PUBLIC_VIEWER"].includes(user.roleKey)) {
    redirect("/dashboard");
  }

  const { doc, q } = await searchParams;
  const userEmpType = getEmploymentTypeForRole(user.roleKey);

  const [allPolicies, acks] = await Promise.all([
    prisma.policyDocument.findMany({
      where: {
        status: "PUBLISHED",
        categoryGroup: { in: EMPLOYEE_PORTAL_GROUPS },
      },
      include: {
        versions: { orderBy: { createdAt: "desc" } },
      },
      orderBy: [{ docCode: "asc" }],
    }),
    prisma.policyAcknowledgement.findMany({
      where: { userId: user.id },
      select: { policyId: true },
    }),
  ]);

  // Enforce employment-type scoping: e.g. Interns do not receive Full-Time-only policies
  const scopedPolicies = allPolicies.filter((p) => {
    if (!userEmpType) return true;
    if (!p.employmentTypes) return true;
    const allowed = p.employmentTypes.split(",").map((s) => s.trim());
    return allowed.includes(userEmpType);
  });

  return (
    <PolicyPortalReader
      portal="EMPLOYEE"
      policies={scopedPolicies.map((p) => ({
        ...p,
        effectiveDate: p.effectiveDate ? p.effectiveDate.toISOString() : null,
        nextReviewDate: p.nextReviewDate ? p.nextReviewDate.toISOString() : null,
        updatedAt: p.updatedAt.toISOString(),
        versions: p.versions.map((v) => ({
          id: v.id,
          version: v.version,
          status: v.status,
          changedBy: v.changedBy,
          changeNote: v.changeNote,
          createdAt: v.createdAt.toISOString(),
        })),
      }))}
      selectedId={doc}
      initialQuery={q || ""}
      user={user}
      acknowledgedIds={acks.map((a) => a.policyId)}
    />
  );
}
