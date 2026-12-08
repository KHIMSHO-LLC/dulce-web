import { NextResponse, type NextRequest } from "next/server";
import { appStoreUrl, type StoreCampaign } from "@/lib/appStore";
import { playStoreUrl } from "@/lib/play";

/**
 * One link for both phones (the QR codes on the site point here):
 * iPhone / iPad → App Store, Android → Google Play, anything else → the home page.
 * `?c=` carries the web placement, so both stores still see where the install came from.
 */
const CAMPAIGN = /^(web_[a-z]+|blog_[a-z0-9-]{1,25})$/;

export function GET(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  const c = req.nextUrl.searchParams.get("c") ?? "web_qr";
  const campaign = (CAMPAIGN.test(c) ? c : "web_qr") as StoreCampaign;
  let target: string;
  if (/android/i.test(ua)) target = playStoreUrl(campaign);
  else if (/iphone|ipad|ipod/i.test(ua)) target = appStoreUrl(campaign);
  else target = new URL("/", req.url).toString();
  return NextResponse.redirect(target, { status: 302, headers: { "Cache-Control": "no-store", Vary: "User-Agent" } });
}
