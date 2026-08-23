import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

/** Accept session cookie OR legacy x-admin-key header. */
export async function assertAdmin(request: Request) {
  const session = await getAdminSession();
  if (session) return { ok: true as const, via: "session" as const, session };

  const adminKey = request.headers.get("x-admin-key");
  const expected = process.env.ADMIN_API_KEY || "iot-admin";
  if (adminKey && adminKey === expected) {
    return { ok: true as const, via: "api-key" as const, session: null };
  }

  return { ok: false as const };
}

export function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
