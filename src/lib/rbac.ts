import { AuthenticatedUser, getCurrentUser } from "./auth";
import { recordAuditLog } from "./audit";

export class AuthError extends Error {
  status = 401;
  code = "UNAUTHORIZED";
  constructor(message = "Authentication required") {
    super(message);
  }
}

export class ForbiddenError extends Error {
  status = 403;
  code = "FORBIDDEN";
  constructor(message = "Insufficient permissions") {
    super(message);
  }
}

export function hasPermission(
  user: AuthenticatedUser | null,
  module: string,
  action: string
): boolean {
  if (!user) return false;
  if (user.roleKey === "SUPER_ADMIN") return true;
  return (
    user.permissions.includes(`${module}:${action}`) ||
    user.permissions.includes(`${module}:manage`) ||
    user.permissions.includes(`*:*`)
  );
}

export async function requireAuth(): Promise<AuthenticatedUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new AuthError("Please sign in to access HENU OS Corporate Hub");
  }
  return user;
}

export async function requirePermission(
  module: string,
  action: string
): Promise<AuthenticatedUser> {
  const user = await requireAuth();
  if (!hasPermission(user, module, action)) {
    await recordAuditLog({
      actorId: user.id,
      actorEmail: user.email,
      actorRole: user.roleKey,
      action: "ACCESS_DENIED",
      resource: module,
      details: { requiredPermission: `${module}:${action}` },
    });
    throw new ForbiddenError(`Missing permission: ${module}:${action}`);
  }
  return user;
}
