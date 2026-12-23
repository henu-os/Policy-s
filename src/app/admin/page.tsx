import { redirect } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { PolicyBuilderForm, PolicyStatusActions } from "@/components/AdminPortalClient";
import { requirePageUser } from "@/lib/page-auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminContentEditorPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; portal?: string; q?: string }>;
}) {
  const user = await requirePageUser();
  if (!["ADMIN", "HR_EXECUTIVE", "BOARD_GOVERNANCE", "SUPER_ADMIN"].includes(user.roleKey)) {
    redirect("/dashboard");
  }

  const { tab, portal, q } = await searchParams;
  const activeTab = tab || "editor";

  const portalFilter =
    portal === "PUBLIC"
      ? { categoryGroup: "Company & Legal" }
      : portal === "SERVICE"
      ? { categoryGroup: "Service Policies" }
      : portal === "CLIENT"
      ? { categoryGroup: "CLIENT" }
      : portal === "DEPARTMENT"
      ? { categoryGroup: "DEPARTMENT" }
      : portal === "EMPLOYEE"
      ? { categoryGroup: { startsWith: "EP-" } }
      : {};

  const policies = await prisma.policyDocument.findMany({
    where: {
      ...portalFilter,
      ...(q
        ? {
            OR: [
              { title: { contains: q } },
              { docCode: { contains: q } },
              { contentMarkdown: { contains: q } },
            ],
          }
        : {}),
    },
    include: {
      versions: { orderBy: { createdAt: "desc" } },
    },
    orderBy: [{ docCode: "asc" }],
  });

  return (
    <AppShell
      portalKey="ADMIN"
      activeTab={activeTab}
      user={user}
      title="Admin Content Editor"
      subtitle="Write, Edit, Organize, Preview & Publish HENU OS Policy Content"
    >
      {activeTab === "editor" && <PolicyBuilderForm />}

      {activeTab === "manage" && (
        <div className="rounded-2xl henu-bg border henu-border overflow-hidden">
          <div className="px-6 py-4 border-b henu-border flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-bold henu-text">
              Organize &amp; Publish Policies ({policies.length})
            </h2>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {[
                { key: "ALL", label: "All" },
                { key: "PUBLIC", label: "Public" },
                { key: "SERVICE", label: "Service" },
                { key: "CLIENT", label: "Client" },
                { key: "DEPARTMENT", label: "Department" },
              ].map((g) => (
                <a
                  key={g.key}
                  href={g.key === "ALL" ? "/admin?tab=manage" : `/admin?tab=manage&portal=${g.key}`}
                  className={`rounded-lg px-2.5 py-1 font-semibold ${
                    (portal || "ALL") === g.key
                      ? "henu-primary-bg text-white"
                      : "henu-surface henu-text-muted"
                  }`}
                >
                  {g.label}
                </a>
              ))}
            </div>
          </div>

          <div className="divide-y henu-border">
            {policies.map((p) => (
              <div
                key={p.id}
                className="px-6 py-4 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="text-xs font-mono font-bold henu-primary-text flex flex-wrap items-center gap-2">
                    <span>
                      {p.docCode} · v{p.version} · {p.status} · {p.visibility}
                    </span>
                    <span className="rounded-md px-1.5 py-0.5 text-[10px] border henu-border henu-surface henu-text">
                      Class: {p.legalClassification}
                    </span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] border ${
                        p.legalReviewStatus === "LEGALLY_REVIEWED_BY_COUNSEL"
                          ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30"
                          : p.legalReviewStatus === "NOT_REVIEWED"
                          ? "bg-amber-500/10 text-amber-600 border-amber-500/30"
                          : "henu-surface henu-text-muted henu-border"
                      }`}
                    >
                      Legal: {p.legalReviewStatus}
                    </span>
                  </div>
                  <div className="text-sm font-bold henu-text mt-0.5">{p.title}</div>
                  <div className="text-[11px] henu-text-muted mt-0.5">
                    Category: {p.categoryGroup} · Updated: {new Date(p.updatedAt).toLocaleDateString()}
                  </div>
                </div>
                <PolicyStatusActions
                  policyId={p.id}
                  currentStatus={p.status}
                  currentTitle={p.title}
                  currentContent={p.contentMarkdown}
                  currentLegalClassification={p.legalClassification}
                  currentLegalReviewStatus={p.legalReviewStatus}
                  currentLegalReviewerName={p.legalReviewerName || ""}
                  versions={p.versions.map((v) => ({
                    id: v.id,
                    version: v.version,
                    status: v.status,
                    changedBy: v.changedBy,
                    changeNote: v.changeNote,
                    createdAt: v.createdAt.toISOString(),
                  }))}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </AppShell>
  );
}
