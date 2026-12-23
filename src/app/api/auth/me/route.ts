import { getCurrentUser } from "@/lib/auth";
import { handleApiError, okResponse } from "@/lib/api-response";

export async function GET() {
  try {
    const user = await getCurrentUser();
    return okResponse({ user });
  } catch (err) {
    return handleApiError(err);
  }
}
