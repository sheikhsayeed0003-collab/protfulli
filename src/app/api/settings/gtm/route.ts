import { NextResponse } from "next/server";
import { assertAdmin, unauthorized } from "@/lib/admin-guard";
import { getGtmId, setGtmId } from "@/lib/settings";

export async function GET() {
  const gtmId = await getGtmId();
  return NextResponse.json({ gtmId });
}

export async function PUT(request: Request) {
  const gate = await assertAdmin(request);
  if (!gate.ok) return unauthorized();

  const body = await request.json();
  const gtmId = typeof body.gtmId === "string" ? body.gtmId : "";
  const saved = await setGtmId(gtmId);
  return NextResponse.json({ gtmId: saved });
}
