import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { handleApiError, okResponse } from "@/lib/api-response";

function detectMatchedSection(
  p: {
    title: string;
    category: string;
    contentMarkdown: string;
    definitions: string | null;
    clausesText: string | null;
    responsibilities: string | null;
    procedures: string | null;
    disciplinary: string | null;
  },
  q: string
): string {
  const lq = q.toLowerCase();
  if (p.title.toLowerCase().includes(lq)) return "Policy Title";
  if (p.category.toLowerCase().includes(lq)) return "Category";
  if (p.contentMarkdown.toLowerCase().includes(lq)) return "Introduction & Overview";
  if (p.definitions?.toLowerCase().includes(lq)) return "Definitions";
  if (p.clausesText?.toLowerCase().includes(lq)) return "Main Policy Clauses";
  if (p.responsibilities?.toLowerCase().includes(lq)) return "Responsibilities";
  if (p.procedures?.toLowerCase().includes(lq)) return "Procedures";
  if (p.disciplinary?.toLowerCase().includes(lq)) return "Compliance & Notices";
  return "Policy Content";
}

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const q = req.nextUrl.searchParams.get("q")?.trim() || "";
    const filter = req.nextUrl.searchParams.get("filter") || "ALL"; // ALL, PUBLIC, EMPLOYEE, CLIENT, DEPARTMENT, SERVICE
    const recent = req.nextUrl.searchParams.get("recent") === "1";

    const isAdmin =
      user !== null &&
      ["SUPER_ADMIN", "ADMIN", "HR_EXECUTIVE", "BOARD_GOVERNANCE"].includes(
        user.roleKey
      );

    // Build strict server-side visibility constraint
    const visibilityWhere = isAdmin
      ? { status: "PUBLISHED" }
      : !user || user.roleKey === "PUBLIC_VIEWER"
      ? { status: "PUBLISHED", visibility: "PUBLIC" }
      : user.roleKey === "CLIENT"
      ? {
          status: "PUBLISHED",
          OR: [{ categoryGroup: "CLIENT" }, { visibility: "PUBLIC" }],
        }
      : {
          status: "PUBLISHED",
          categoryGroup: {
            notIn: ["SALES"],
          },
        };

    const filterWhere =
      filter === "PUBLIC"
        ? { categoryGroup: "Company & Legal" }
        : filter === "SERVICE"
        ? { categoryGroup: "Service Policies" }
        : filter === "CLIENT"
        ? { categoryGroup: "CLIENT" }
        : filter === "DEPARTMENT"
        ? { categoryGroup: "DEPARTMENT" }
        : filter === "EMPLOYEE"
        ? { categoryGroup: { startsWith: "EP-" } }
        : {};

    const searchWhere = q
      ? {
          OR: [
            { title: { contains: q } },
            { docCode: { contains: q } },
            { category: { contains: q } },
            { categoryGroup: { contains: q } },
            { departmentName: { contains: q } },
            { contentMarkdown: { contains: q } },
            { clausesText: { contains: q } },
            { definitions: { contains: q } },
            { responsibilities: { contains: q } },
            { procedures: { contains: q } },
          ],
        }
      : {};

    const raw = await prisma.policyDocument.findMany({
      where: {
        AND: [visibilityWhere, filterWhere, searchWhere],
      },
      orderBy: recent ? { updatedAt: "desc" } : [{ docCode: "asc" }],
      take: 40,
    });

    // Enforce employment-type filtering for non-admin internal workforce
    let empType: string | null = null;
    if (user && !isAdmin && user.roleKey !== "CLIENT" && user.roleKey !== "PUBLIC_VIEWER") {
      if (user.roleKey === "INTERN") empType = "INTERN";
      else if (user.roleKey === "FREELANCER") empType = "FREELANCER";
      else if (user.roleKey === "INDEPENDENT_CONTRACTOR") empType = "INDEPENDENT_CONTRACTOR";
      else empType = "FULL_TIME";
    }

    const filtered = raw.filter((p) => {
      if (!empType || p.visibility === "PUBLIC") return true;
      if (!p.employmentTypes) return true;
      const allowed = p.employmentTypes.split(",").map((s) => s.trim());
      return allowed.includes(empType);
    });

    const results = filtered.map((p) => ({
      id: p.id,
      docCode: p.docCode,
      title: p.title,
      shortIntro:
        p.contentMarkdown.length > 140
          ? `${p.contentMarkdown.slice(0, 140)}...`
          : p.contentMarkdown,
      category: p.category,
      categoryGroup: p.categoryGroup,
      matchedSection: q ? detectMatchedSection(p, q) : "Overview",
      updatedAt: p.updatedAt.toISOString(),
      href: `/policies/${p.id}`,
    }));

    return okResponse(results);
  } catch (err) {
    return handleApiError(err);
  }
}
