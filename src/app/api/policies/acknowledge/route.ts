import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/rbac";
import { handleApiError, okResponse } from "@/lib/api-response";
import { recordAuditLog } from "@/lib/audit";

const ackSchema = z.object({
  policyId: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const actor = await requireAuth();
    const { policyId } = ackSchema.parse(await req.json());
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";

    const ack = await prisma.policyAcknowledgement.upsert({
      where: { policyId_userId: { policyId, userId: actor.id } },
      update: { acknowledgedAt: new Date(), ipAddress: ip },
      create: { policyId, userId: actor.id, ipAddress: ip },
    });

    await recordAuditLog({
      actorId: actor.id,
      actorEmail: actor.email,
      actorRole: actor.roleKey,
      action: "ACKNOWLEDGE",
      resource: "policies",
      resourceId: policyId,
      ipAddress: ip,
    });

    return okResponse(ack, 201);
  } catch (err) {
    return handleApiError(err);
  }
}
