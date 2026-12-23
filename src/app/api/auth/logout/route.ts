import { getCurrentUser, revokeCurrentSession } from "@/lib/auth";
import { handleApiError, okResponse } from "@/lib/api-response";
import { recordAuditLog } from "@/lib/audit";

export async function POST() {
  try {
    const user = await getCurrentUser();
    await revokeCurrentSession();
    if (user) {
      await recordAuditLog({
        actorId: user.id,
        actorEmail: user.email,
        actorRole: user.roleKey,
        action: "LOGOUT",
        resource: "auth",
      });
    }
    return okResponse({ loggedOut: true });
  } catch (err) {
    return handleApiError(err);
  }
}
