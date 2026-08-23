import { NextResponse } from "next/server";
import { getGtmId, setGtmId } from "@/lib/settings";

export async function GET() {
  const gtmId = await getGtmId();
  return NextResponse.json({ gtmId });
}

export async function PUT(request: Request) {
  const adminKey = request.headers.get("x-admin-key");
  const expected = process.env.ADMIN_API_KEY || "iot-admin";
  if (adminKey !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const gtmId = typeof body.gtmId === "string" ? body.gtmId : "";
  const saved = await setGtmId(gtmId);
  return NextResponse.json({ gtmId: saved });
}
