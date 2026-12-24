import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PolicyPortalReader } from "@/components/PolicyPortalReader";

export const dynamic = "force-dynamic";

export default async function PublicPortalPage({
  searchParams,
}: {
  searchParams: Promise<{ doc?: string; q?: string }>;
}) {
  const user = await getCurrentUser();
  const { doc, q } = await searchParams;

  const policies = await prisma.policyDocument.findMany({
    where: {
      status: "PUBLISHED",
      visibility: "PUBLIC",
      OR: [{ docCode: { startsWith: "PUB-" } }, { docCode: { startsWith: "CP-" } }],
    },
    orderBy: [{ categoryGroup: "asc" }, { docCode: "asc" }],
  });

  return (
    <PolicyPortalReader
      portal="PUBLIC"
      policies={policies.map((p) => ({
        ...p,
        effectiveDate: p.effectiveDate ? p.effectiveDate.toISOString() : null,
        nextReviewDate: p.nextReviewDate ? p.nextReviewDate.toISOString() : null,
        updatedAt: p.updatedAt.toISOString(),
      }))}
      selectedId={doc}
      initialQuery={q || ""}
      user={user}
    />
  );
}
