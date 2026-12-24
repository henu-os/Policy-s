import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSession, verifyPassword } from "@/lib/auth";
import { handleApiError, okResponse } from "@/lib/api-response";
import { recordAuditLog } from "@/lib/audit";
import { getPortalLandingPath } from "@/lib/portals";
import { checkLoginRateLimit, verifyCsrfOrigin, verifyTotpCode } from "@/lib/security";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  loginType: z.enum(["CLIENT", "TEAM"]).optional(),
  mfaCode: z.string().optional(),
});

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

export async function POST(req: NextRequest) {
  try {
    if (!verifyCsrfOrigin(req)) {
      return Response.json(
        { ok: false, error: { code: "CSRF_REJECTED", message: "Cross-origin request rejected" } },
        { status: 403 }
      );
    }

    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const ua = req.headers.get("user-agent") || undefined;

    if (!checkLoginRateLimit(ip)) {
      return Response.json(
        { ok: false, error: { code: "RATE_LIMITED", message: "Too many login requests. Try again shortly." } },
        { status: 429 }
      );
    }

    const body = loginSchema.parse(await req.json());
    const user = await prisma.user.findUnique({
      where: { email: body.email.toLowerCase() },
      include: { role: true },
    });

    if (!user) {
      await prisma.loginHistory.create({
        data: { email: body.email, ipAddress: ip, userAgent: ua, status: "FAILED" },
      });
      return Response.json(
        { ok: false, error: { code: "INVALID_CREDENTIALS", message: "Invalid email or password" } },
        { status: 401 }
      );
    }

    if (user.status !== "ACTIVE") {
      await prisma.loginHistory.create({
        data: { userId: user.id, email: user.email, ipAddress: ip, userAgent: ua, status: "LOCKED" },
      });
      return Response.json(
        { ok: false, error: { code: "ACCOUNT_INACTIVE", message: "Account is suspended or inactive" } },
        { status: 403 }
      );
    }

    // Enforce separation between CLIENT LOGIN and HENU OS TEAM LOGIN
    if (body.loginType === "CLIENT" && user.role.key !== "CLIENT") {
      return Response.json(
        {
          ok: false,
          error: {
            code: "PORTAL_MISMATCH",
            message: "Please use HENU OS TEAM LOGIN for team or administrator accounts.",
          },
        },
        { status: 403 }
      );
    }
    if (
      body.loginType === "TEAM" &&
      ["CLIENT", "PUBLIC_VIEWER"].includes(user.role.key)
    ) {
      return Response.json(
        {
          ok: false,
          error: {
            code: "PORTAL_MISMATCH",
            message: "Please use CLIENT LOGIN for client accounts.",
          },
        },
        { status: 403 }
      );
    }

    if (user.lockedUntil && user.lockedUntil > new Date()) {
      await prisma.loginHistory.create({
        data: { userId: user.id, email: user.email, ipAddress: ip, userAgent: ua, status: "LOCKED" },
      });
      return Response.json(
        { ok: false, error: { code: "ACCOUNT_LOCKED", message: "Account temporarily locked due to repeated failed attempts" } },
        { status: 423 }
      );
    }

    if (!verifyPassword(body.password, user.passwordHash)) {
      const nextFails = user.failedLoginAttempts + 1;
      const shouldLock = nextFails >= MAX_FAILED_ATTEMPTS;

      await prisma.user.update({
        where: { id: user.id },
        data: {
          failedLoginAttempts: nextFails,
          ...(shouldLock ? { lockedUntil: new Date(Date.now() + LOCKOUT_MS) } : {}),
        },
      });

      await prisma.loginHistory.create({
        data: {
          userId: user.id,
          email: user.email,
          ipAddress: ip,
          userAgent: ua,
          status: shouldLock ? "LOCKED" : "FAILED",
          isSuspicious: shouldLock,
        },
      });

      await recordAuditLog({
        actorId: user.id,
        actorEmail: user.email,
        actorRole: user.role.key,
        action: shouldLock ? "ACCOUNT_LOCKED" : "LOGIN_FAILED",
        resource: "auth",
        ipAddress: ip,
      });

      return Response.json(
        {
          ok: false,
          error: {
            code: shouldLock ? "ACCOUNT_LOCKED" : "INVALID_CREDENTIALS",
            message: shouldLock
              ? "Account locked for 15 minutes after 5 failed attempts"
              : "Invalid email or password",
          },
        },
        { status: shouldLock ? 423 : 401 }
      );
    }

    // MFA enforcement if enabled
    if (user.mfaEnabled && user.mfaSecret) {
      if (!body.mfaCode || !verifyTotpCode(user.mfaSecret, body.mfaCode)) {
        await prisma.loginHistory.create({
          data: { userId: user.id, email: user.email, ipAddress: ip, userAgent: ua, status: "MFA_REQUIRED" },
        });
        return Response.json(
          {
            ok: false,
            error: {
              code: "MFA_REQUIRED",
              message: "Valid 6-digit MFA code required",
            },
          },
          { status: 401 }
        );
      }
    }

    // Suspicious IP detection
    const isNewIp = Boolean(user.lastLoginIp && user.lastLoginIp !== ip);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLoginIp: ip,
      },
    });

    await prisma.loginHistory.create({
      data: {
        userId: user.id,
        email: user.email,
        ipAddress: ip,
        userAgent: ua,
        status: "SUCCESS",
        isSuspicious: isNewIp,
      },
    });

    await createSession(user.id, ip, ua);

    await recordAuditLog({
      actorId: user.id,
      actorEmail: user.email,
      actorRole: user.role.key,
      action: isNewIp ? "SUSPICIOUS_LOGIN_NEW_IP" : "LOGIN",
      resource: "auth",
      ipAddress: ip,
    });

    return okResponse({
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      roleKey: user.role.key,
      roleName: user.role.name,
      landingPath: getPortalLandingPath(user.role.key),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
