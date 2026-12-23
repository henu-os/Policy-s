import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/rbac";
import { handleApiError, okResponse } from "@/lib/api-response";
import { recordAuditLog } from "@/lib/audit";

const statusSchema = z.object({
  status: z.enum([
    "DRAFT",
    "REVIEW",
    "LEGAL_REVIEW",
    "APPROVED",
    "PUBLISHED",
    "SUPERSEDED",
    "ARCHIVED",
  ]),
  changeNote: z.string().optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const actor = await requirePermission("policies", "manage");
    const { id } = await context.params;
    const data = statusSchema.parse(await req.json());

    const updated = await prisma.policyDocument.update({
      where: { id },
      data: {
        status: data.status,
        ...(data.status === "APPROVED" || data.status === "PUBLISHED"
          ? { approvedBy: actor.fullName, effectiveDate: new Date() }
          : {}),
      },
    });

    await prisma.policyVersion.create({
      data: {
        policyId: updated.id,
        version: updated.version,
        status: data.status,
        title: updated.title,
        contentMarkdown: updated.contentMarkdown,
        changedBy: actor.email,
        changeNote: data.changeNote || `Workflow moved to ${data.status}`,
      },
    });

    await recordAuditLog({
      actorId: actor.id,
      actorEmail: actor.email,
      actorRole: actor.roleKey,
      action: "WORKFLOW_TRANSITION",
      resource: "policies",
      resourceId: id,
      details: { status: data.status },
    });

    return okResponse(updated);
  } catch (err) {
    return handleApiError(err);
  }
}
