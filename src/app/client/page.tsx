import { redirect } from "next/navigation";
import { requirePageUser } from "@/lib/page-auth";
import { prisma } from "@/lib/prisma";
import { PolicyPortalReader } from "@/components/PolicyPortalReader";

export const dynamic = "force-dynamic";

export default async function ClientPortalPage({
  searchParams,
}: {
  searchParams: Promise<{ doc?: string; q?: string }>;
}) {
  const user = await requirePageUser();
  if (!["CLIENT", "ADMIN", "SUPER_ADMIN"].includes(user.roleKey)) {
    redirect("/dashboard");
  }

  const { doc, q } = await searchParams;

  const policies = await prisma.policyDocument.findMany({
    where: {
      status: "PUBLISHED",
      OR: [
        { docCode: { startsWith: "CP-" } },
        { categoryGroup: "CLIENT" },
        { categoryGroup: "F. Other Services" },
      ],
    },
    orderBy: [{ categoryGroup: "asc" }, { docCode: "asc" }],
  });

  return (
    <PolicyPortalReader
      portal="CLIENT"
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
