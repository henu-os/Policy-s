import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/rbac";
import { handleApiError, okResponse } from "@/lib/api-response";
import { generateTotpCode, generateTotpSecret, verifyTotpCode } from "@/lib/security";
import { recordAuditLog } from "@/lib/audit";

const mfaVerifySchema = z.object({
  action: z.enum(["ENROLL", "VERIFY_ENABLE", "DISABLE"]),
  code: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const actor = await requireAuth();
    const { action, code } = mfaVerifySchema.parse(await req.json());

    if (action === "ENROLL") {
      const secret = generateTotpSecret();
      await prisma.user.update({
        where: { id: actor.id },
        data: { mfaSecret: secret, mfaEnabled: false },
      });
      return okResponse({
        secret,
        otpauthUri: `otpauth://totp/HENU_OS:${encodeURIComponent(actor.email)}?secret=${secret}&issuer=HENU_OS`,
        currentCodeHintForTesting: generateTotpCode(secret),
      });
    }

    if (action === "VERIFY_ENABLE") {
      const user = await prisma.user.findUnique({ where: { id: actor.id } });
      if (!user?.mfaSecret || !code || !verifyTotpCode(user.mfaSecret, code)) {
        return Response.json(
          { ok: false, error: { code: "INVALID_MFA_CODE", message: "Invalid 6-digit TOTP code" } },
          { status: 400 }
        );
      }
      await prisma.user.update({
        where: { id: actor.id },
        data: { mfaEnabled: true },
      });
      await recordAuditLog({
        actorId: actor.id,
        actorEmail: actor.email,
        actorRole: actor.roleKey,
        action: "MFA_ENABLED",
        resource: "auth",
      });
      return okResponse({ mfaEnabled: true });
    }

    await prisma.user.update({
      where: { id: actor.id },
      data: { mfaEnabled: false, mfaSecret: null },
    });
    await recordAuditLog({
      actorId: actor.id,
      actorEmail: actor.email,
      actorRole: actor.roleKey,
      action: "MFA_DISABLED",
      resource: "auth",
    });
    return okResponse({ mfaEnabled: false });
  } catch (err) {
    return handleApiError(err);
  }
}
