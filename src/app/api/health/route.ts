import { prisma } from "@/lib/prisma";
import { okResponse } from "@/lib/api-response";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return okResponse({
      service: "HENU OS Corporate Hub",
      status: "healthy",
      database: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch {
    return Response.json(
      { ok: false, error: { code: "DB_UNAVAILABLE", message: "Database health check failed" } },
      { status: 503 }
    );
  }
}
