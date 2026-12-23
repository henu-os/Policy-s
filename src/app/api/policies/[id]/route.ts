import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/rbac";
import { handleApiError, okResponse } from "@/lib/api-response";
import { recordAuditLog } from "@/lib/audit";
import { bumpVersion } from "@/lib/policy-catalog";

const updatePolicySchema = z.object({
  title: z.string().min(3).optional(),
  categoryGroup: z.string().min(2).optional(),
  category: z.string().min(2).optional(),
  visibility: z.enum(["PUBLIC", "PRIVATE"]).optional(),
  confidentiality: z.enum(["PUBLIC", "INTERNAL", "CONFIDENTIAL", "RESTRICTED"]).optional(),
  audience: z.string().optional(),
  departmentName: z.string().optional(),
  employmentTypes: z.string().optional(),
  ownerName: z.string().optional(),
  legalClassification: z.enum(["M", "C", "R"]).optional(),
  legalReviewStatus: z
    .enum(["NOT_REVIEWED", "PENDING_LEGAL_REVIEW", "LEGAL_COMMENTS_ADDED", "LEGALLY_REVIEWED_BY_COUNSEL"])
    .optional(),
  legalReviewerName: z.string().nullable().optional(),
  effectiveDate: z.string().optional(),
  nextReviewDate: z.string().optional(),
  contentMarkdown: z.string().min(5).optional(),
  definitions: z.string().optional(),
  clausesText: z.string().optional(),
  responsibilities: z.string().optional(),
  procedures: z.string().optional(),
  exceptions: z.string().optional(),
  disciplinary: z.string().optional(),
  acknowledgementText: z.string().optional(),
  changeNote: z.string().default("Policy content updated"),
});

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const actor = await requirePermission("policies", "read");
    const { id } = await context.params;
    const isPolicyAdmin = [
      "SUPER_ADMIN",
      "ADMIN",
      "HR_EXECUTIVE",
      "BOARD_GOVERNANCE",
    ].includes(actor.roleKey);

    const policy = await prisma.policyDocument.findUnique({
      where: { id },
      include: {
        versions: { orderBy: { createdAt: "desc" } },
        _count: { select: { acknowledgements: true } },
      },
    });

    if (!policy || (!isPolicyAdmin && policy.status !== "PUBLISHED")) {
      return Response.json(
        { ok: false, error: { code: "NOT_FOUND", message: "Policy not found" } },
        { status: 404 }
      );
    }

    return okResponse(policy);
  } catch (err) {
    return handleApiError(err);
  }
}

// Every policy modification creates a new version snapshot
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const actor = await requirePermission("policies", "update");
    const { id } = await context.params;
    const body = updatePolicySchema.parse(await req.json());

    const existing = await prisma.policyDocument.findUnique({ where: { id } });
    if (!existing) {
      return Response.json(
        { ok: false, error: { code: "NOT_FOUND", message: "Policy not found" } },
        { status: 404 }
      );
    }

    const nextVersion = bumpVersion(existing.version);
    const { changeNote, effectiveDate, nextReviewDate, ...rest } = body;

    const updated = await prisma.policyDocument.update({
      where: { id },
      data: {
        ...rest,
        ...(effectiveDate ? { effectiveDate: new Date(effectiveDate) } : {}),
        ...(nextReviewDate ? { nextReviewDate: new Date(nextReviewDate) } : {}),
        version: nextVersion,
      },
    });

    await prisma.policyVersion.create({
      data: {
        policyId: updated.id,
        version: nextVersion,
        status: updated.status,
        title: updated.title,
        contentMarkdown: updated.contentMarkdown,
        metadataJson: JSON.stringify({
          audience: updated.audience,
          confidentiality: updated.confidentiality,
          visibility: updated.visibility,
        }),
        changedBy: actor.email,
        changeNote,
      },
    });

    await recordAuditLog({
      actorId: actor.id,
      actorEmail: actor.email,
      actorRole: actor.roleKey,
      action: "UPDATE",
      resource: "policies",
      resourceId: updated.id,
      details: { newVersion: nextVersion, changeNote },
    });

    return okResponse(updated);
  } catch (err) {
    return handleApiError(err);
  }
}

// Duplicate an existing policy into a new DRAFT
export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const actor = await requirePermission("policies", "create");
    const { id } = await context.params;
    const source = await prisma.policyDocument.findUnique({ where: { id } });
    if (!source) {
      return Response.json(
        { ok: false, error: { code: "NOT_FOUND", message: "Source policy not found" } },
        { status: 404 }
      );
    }

    const suffix = Math.floor(100 + Math.random() * 900);
    const dupCode = `${source.docCode}-COPY-${suffix}`;
    const duplicated = await prisma.policyDocument.create({
      data: {
        docCode: dupCode,
        title: `${source.title} (Copy)`,
        categoryGroup: source.categoryGroup,
        category: source.category,
        version: "1.0",
        status: "DRAFT",
        visibility: source.visibility,
        confidentiality: source.confidentiality,
        audience: source.audience,
        departmentName: source.departmentName,
        employmentTypes: source.employmentTypes,
        ownerName: source.ownerName,
        preparedBy: actor.fullName,
        legalReviewRequired: source.legalReviewRequired,
        approvalRequired: source.approvalRequired,
        requiresAck: source.requiresAck,
        contentMarkdown: source.contentMarkdown,
        definitions: source.definitions,
        clausesText: source.clausesText,
        responsibilities: source.responsibilities,
        procedures: source.procedures,
        exceptions: source.exceptions,
        disciplinary: source.disciplinary,
        acknowledgementText: source.acknowledgementText,
      },
    });

    await prisma.policyVersion.create({
      data: {
        policyId: duplicated.id,
        version: "1.0",
        status: "DRAFT",
        title: duplicated.title,
        contentMarkdown: duplicated.contentMarkdown,
        changedBy: actor.email,
        changeNote: `Duplicated from ${source.docCode}`,
      },
    });

    return okResponse(duplicated, 201);
  } catch (err) {
    return handleApiError(err);
  }
}

// Delete a policy
export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const actor = await requirePermission("policies", "delete");
    const { id } = await context.params;
    const existing = await prisma.policyDocument.findUnique({ where: { id } });
    if (!existing) {
      return Response.json(
        { ok: false, error: { code: "NOT_FOUND", message: "Policy not found" } },
        { status: 404 }
      );
    }

    await prisma.policyDocument.delete({ where: { id } });

    await recordAuditLog({
      actorId: actor.id,
      actorEmail: actor.email,
      actorRole: actor.roleKey,
      action: "DELETE",
      resource: "policies",
      resourceId: id,
      details: { docCode: existing.docCode, title: existing.title },
    });

    return okResponse({ deleted: true });
  } catch (err) {
    return handleApiError(err);
  }
}
