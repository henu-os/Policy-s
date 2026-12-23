import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getPortalLandingPath } from "@/lib/portals";

export const dynamic = "force-dynamic";

export default async function DashboardRedirectPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/public");
  }
  redirect(getPortalLandingPath(user.roleKey));
}
