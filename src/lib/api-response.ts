import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { AuthError, ForbiddenError } from "./rbac";

export function okResponse<T>(data: T, status = 200, meta?: Record<string, unknown>) {
  return NextResponse.json({ ok: true, data, ...(meta ? { meta } : {}) }, { status });
}

export function handleApiError(err: unknown) {
  if (err instanceof ZodError) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid request payload",
          issues: err.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
        },
      },
      { status: 400 }
    );
  }

  if (err instanceof AuthError || err instanceof ForbiddenError) {
    return NextResponse.json(
      {
        ok: false,
        error: { code: err.code, message: err.message },
      },
      { status: err.status }
    );
  }

  console.error("Unhandled API Error:", err);
  return NextResponse.json(
    {
      ok: false,
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected server error occurred",
      },
    },
    { status: 500 }
  );
}
