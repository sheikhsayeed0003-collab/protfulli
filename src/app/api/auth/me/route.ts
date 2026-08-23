import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { isMongoConfigured } from "@/lib/mongodb";

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json({
    authenticated: Boolean(session),
    user: session
      ? { email: session.email, name: session.name }
      : null,
    mongo: isMongoConfigured(),
  });
}
