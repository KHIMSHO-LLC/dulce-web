"use client";

import { useSyncExternalStore } from "react";
import { appStoreUrl, type StoreCampaign } from "@/lib/appStore";
import { playStoreUrl } from "@/lib/play";

const noop = () => () => {};
const isAndroid = () => /android/i.test(navigator.userAgent);

/**
 * The phone's own store, or null where both stores make sense (computer, tablet).
 * iPhone and Android go straight to their store in one tap; everywhere else a
 * "Download" opens the store picker (StoreChoice) with both badges and the QR.
 */
export function phoneStore(): "ios" | "android" | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/android/i.test(ua) && /mobile/i.test(ua)) return "android";
  if (/iphone|ipod/i.test(ua)) return "ios";
  return null;
}

/**
 * One "Download" link for everyone: the App Store link on the server and on
 * iPhone / desktop, the Google Play link on an Android device (after hydration).
 * Desktop clicks are caught by the picker; the href is the no-JS fallback.
 */
export function useStoreHref(campaign: StoreCampaign): string {
  const android = useSyncExternalStore(noop, isAndroid, () => false);
  return android ? playStoreUrl(campaign) : appStoreUrl(campaign);
}
