import { NextResponse } from "next/server";
import { assertAdmin, unauthorized } from "@/lib/admin-guard";
import { getSiteContent, setSiteContent, type SiteContent } from "@/lib/site-content";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json(content);
}

export async function PUT(request: Request) {
  const gate = await assertAdmin(request);
  if (!gate.ok) return unauthorized();

  const body = (await request.json()) as SiteContent;
  const saved = await setSiteContent(body);
  return NextResponse.json(saved);
}
