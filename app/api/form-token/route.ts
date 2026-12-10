import { NextResponse } from "next/server";
import { issueFormToken } from "@/lib/forms/token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Called by the browser when a visitor first touches a form (see useFormToken). */
export function GET() {
  const token = issueFormToken();
  if (!token) {
    return NextResponse.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  return NextResponse.json({ token }, { headers: { "Cache-Control": "no-store" } });
}
