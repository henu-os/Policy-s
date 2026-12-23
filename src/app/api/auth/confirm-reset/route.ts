import crypto from "crypto";
import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { handleApiError, okResponse } from "@/lib/api-response";
import { recordAuditLog } from "@/lib/audit";

const confirmSchema = z.object({
  token: z.string().min(10),
  newPassword: z.string().min(8),
});

export async function POST(req: NextRequest) {
  try {
    const { token, newPassword } = confirmSchema.parse(await req.json());
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const record = await prisma.passwordResetToken.findUnique({
      where: { tokenHash },
      include: { user: { include: { role: true } } },
    });

    if (!record || record.usedAt !== null || record.expiresAt < new Date()) {
      return Response.json(
        { ok: false, error: { code: "INVALID_OR_EXPIRED_TOKEN", message: "Reset token is invalid or expired" } },
        { status: 400 }
      );
    }

    await prisma.$transaction([
      prisma.user.update({
        where: { id: record.userId },
        data: {
          passwordHash: hashPassword(newPassword),
          failedLoginAttempts: 0,
          lockedUntil: null,
        },
      }),
      prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      prisma.session.updateMany({
        where: { userId: record.userId, revokedAt: null },
        data: { revokedAt: new Date() },
      }),
    ]);

    await recordAuditLog({
      actorId: record.userId,
      actorEmail: record.user.email,
      actorRole: record.user.role.key,
      action: "PASSWORD_RESET_COMPLETED",
      resource: "auth",
    });

    return okResponse({ reset: true });
  } catch (err) {
    return handleApiError(err);
  }
}
