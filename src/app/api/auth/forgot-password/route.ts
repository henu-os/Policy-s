import crypto from "crypto";
import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { handleApiError, okResponse } from "@/lib/api-response";
import { recordAuditLog } from "@/lib/audit";

const reqSchema = z.object({
  email: z.string().email(),
});

export async function POST(req: NextRequest) {
  try {
    const { email } = reqSchema.parse(await req.json());
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: { role: true },
    });

    if (!user) {
      // Do not leak user existence
      return okResponse({ requested: true });
    }

    const rawToken = crypto.randomBytes(24).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    await prisma.passwordResetToken.create({
      data: { userId: user.id, tokenHash, expiresAt },
    });

    await recordAuditLog({
      actorId: user.id,
      actorEmail: user.email,
      actorRole: user.role.key,
      action: "PASSWORD_RESET_TOKEN_ISSUED",
      resource: "auth",
    });

    return okResponse({
      requested: true,
      expiresAt,
      ...(process.env.NODE_ENV !== "production" ? { devResetToken: rawToken } : {}),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
