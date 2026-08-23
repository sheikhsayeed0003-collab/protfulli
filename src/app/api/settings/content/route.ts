import { NextResponse } from "next/server";
import { getSiteContent, setSiteContent, type SiteContent } from "@/lib/site-content";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json(content);
}

export async function PUT(request: Request) {
  const adminKey = request.headers.get("x-admin-key");
  const expected = process.env.ADMIN_API_KEY || "iot-admin";
  if (adminKey !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as SiteContent;
  const saved = await setSiteContent(body);
  return NextResponse.json(saved);
}
