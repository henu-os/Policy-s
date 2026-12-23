import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/rbac";
import { handleApiError, okResponse } from "@/lib/api-response";
import { recordAuditLog } from "@/lib/audit";

const createPolicySchema = z.object({
  docCode: z.string().min(3),
  title: z.string().min(3),
  categoryGroup: z.string().min(2),
  category: z.string().min(2),
  visibility: z.enum(["PUBLIC", "PRIVATE"]).default("PRIVATE"),
  confidentiality: z
    .enum(["PUBLIC", "INTERNAL", "CONFIDENTIAL", "RESTRICTED"])
    .default("INTERNAL"),
  audience: z.string().default("All Employees"),
  departmentName: z.string().optional(),
  employmentTypes: z.string().optional(),
  ownerName: z.string().default("Siddharth Singh"),
  preparedBy: z.string().optional(),
  legalReviewRequired: z.boolean().default(false),
  legalClassification: z.enum(["M", "C", "R"]).default("R"),
  legalReviewerName: z.string().optional(),
  approvalRequired: z.boolean().default(true),
  requiresAck: z.boolean().default(true),
  effectiveDate: z.string().optional(),
  nextReviewDate: z.string().optional(),
  contentMarkdown: z.string().min(10),
  definitions: z.string().optional(),
  clausesText: z.string().optional(),
  responsibilities: z.string().optional(),
  procedures: z.string().optional(),
  exceptions: z.string().optional(),
  disciplinary: z.string().optional(),
  acknowledgementText: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const actor = await requirePermission("policies", "read");
    const isPolicyAdmin = [
      "SUPER_ADMIN",
      "ADMIN",
      "HR_EXECUTIVE",
      "BOARD_GOVERNANCE",
    ].includes(actor.roleKey);

    const group = req.nextUrl.searchParams.get("group");
    const status = req.nextUrl.searchParams.get("status");

    const policies = await prisma.policyDocument.findMany({
      where: {
        ...(group ? { categoryGroup: group } : {}),
        ...(isPolicyAdmin
          ? status
            ? { status }
            : {}
          : { status: "PUBLISHED" }),
      },
      include: {
        _count: { select: { acknowledgements: true, versions: true } },
      },
      orderBy: { docCode: "asc" },
    });

    return okResponse(policies);
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const actor = await requirePermission("policies", "create");
    const data = createPolicySchema.parse(await req.json());

    const policy = await prisma.policyDocument.create({
      data: {
        docCode: data.docCode,
        title: data.title,
        categoryGroup: data.categoryGroup,
        category: data.category,
        version: "1.0",
        status: "DRAFT",
        visibility: data.visibility,
        confidentiality: data.confidentiality,
        audience: data.audience,
        departmentName: data.departmentName || null,
        employmentTypes: data.employmentTypes || null,
        ownerName: data.ownerName,
        preparedBy: data.preparedBy || actor.fullName,
        legalReviewRequired: data.legalReviewRequired,
        legalClassification: data.legalClassification,
        legalReviewStatus: "NOT_REVIEWED",
        legalReviewerName: data.legalReviewerName || null,
        approvalRequired: data.approvalRequired,
        requiresAck: data.requiresAck,
        effectiveDate: data.effectiveDate ? new Date(data.effectiveDate) : null,
        nextReviewDate: data.nextReviewDate ? new Date(data.nextReviewDate) : null,
        contentMarkdown: data.contentMarkdown,
        definitions: data.definitions || null,
        clausesText: data.clausesText || null,
        responsibilities: data.responsibilities || null,
        procedures: data.procedures || null,
        exceptions: data.exceptions || null,
        disciplinary: data.disciplinary || null,
        acknowledgementText: data.acknowledgementText || null,
      },
    });

    await prisma.policyVersion.create({
      data: {
        policyId: policy.id,
        version: "1.0",
        status: "DRAFT",
        title: policy.title,
        contentMarkdown: policy.contentMarkdown,
        changedBy: actor.email,
        changeNote: "Initial draft created",
      },
    });

    await recordAuditLog({
      actorId: actor.id,
      actorEmail: actor.email,
      actorRole: actor.roleKey,
      action: "CREATE",
      resource: "policies",
      resourceId: policy.id,
      details: { docCode: policy.docCode, status: "DRAFT" },
    });

    return okResponse(policy, 201);
  } catch (err) {
    return handleApiError(err);
  }
}
