import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword } from "@/lib/auth";
import { requireAuth } from "@/lib/rbac";
import { handleApiError, okResponse } from "@/lib/api-response";
import { recordAuditLog } from "@/lib/audit";

const resetSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z.string().min(8),
});

export async function POST(req: NextRequest) {
  try {
    const actor = await requireAuth();
    const { currentPassword, newPassword } = resetSchema.parse(await req.json());

    const user = await prisma.user.findUnique({ where: { id: actor.id } });
    if (!user || !verifyPassword(currentPassword, user.passwordHash)) {
      return Response.json(
        { ok: false, error: { code: "INVALID_PASSWORD", message: "Current password is incorrect" } },
        { status: 400 }
      );
    }

    await prisma.user.update({
      where: { id: actor.id },
      data: { passwordHash: hashPassword(newPassword) },
    });

    await recordAuditLog({
      actorId: actor.id,
      actorEmail: actor.email,
      actorRole: actor.roleKey,
      action: "PASSWORD_RESET",
      resource: "auth",
      resourceId: actor.id,
    });

    return okResponse({ reset: true });
  } catch (err) {
    return handleApiError(err);
  }
}
