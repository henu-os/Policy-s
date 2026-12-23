import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PolicyReaderView } from "@/components/PolicyReaderView";
import { getPortalLandingPath } from "@/lib/portals";

export const dynamic = "force-dynamic";

export default async function PolicyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();

  const isAdmin =
    user !== null &&
    ["SUPER_ADMIN", "ADMIN", "HR_EXECUTIVE", "BOARD_GOVERNANCE"].includes(
      user.roleKey
    );

  const policy = await prisma.policyDocument.findUnique({
    where: { id },
    include: {
      versions: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!policy) notFound();

  // Strict authorization matching portal rules
  if (!isAdmin) {
    if (policy.status !== "PUBLISHED") notFound();
    if (!user && policy.visibility !== "PUBLIC") notFound();
    if (user?.roleKey === "CLIENT" && policy.categoryGroup !== "CLIENT" && policy.visibility !== "PUBLIC") {
      notFound();
    }
    if (
      user &&
      ["EMPLOYEE", "INTERN", "FREELANCER", "INDEPENDENT_CONTRACTOR"].includes(user.roleKey) &&
      policy.categoryGroup === "SALES"
    ) {
      notFound();
    }
  }

  const ack = user
    ? await prisma.policyAcknowledgement.findUnique({
        where: { policyId_userId: { policyId: policy.id, userId: user.id } },
      })
    : null;

  const backHref = user ? getPortalLandingPath(user.roleKey) : "/public";
  const backLabel = user ? "Back to Portal" : "Back to Public Legal Center";

  return (
    <PolicyReaderView
      policy={{
        ...policy,
        effectiveDate: policy.effectiveDate ? policy.effectiveDate.toISOString() : null,
        nextReviewDate: policy.nextReviewDate ? policy.nextReviewDate.toISOString() : null,
        updatedAt: policy.updatedAt.toISOString(),
      }}
      versions={policy.versions.map((v) => ({
        id: v.id,
        version: v.version,
        status: v.status,
        changedBy: v.changedBy,
        changeNote: v.changeNote,
        createdAt: v.createdAt.toISOString(),
      }))}
      canSeeApprovalAndVersions={isAdmin}
      canAcknowledge={Boolean(user && user.roleKey !== "CLIENT" && user.roleKey !== "PUBLIC_VIEWER")}
      alreadyAcknowledged={Boolean(ack)}
      backHref={backHref}
      backLabel={backLabel}
    />
  );
}
