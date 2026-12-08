"use client";

import { useSyncExternalStore } from "react";
import { appStoreUrl, type StoreCampaign } from "@/lib/appStore";
import { playStoreUrl } from "@/lib/play";

const noop = () => () => {};
const isAndroid = () => /android/i.test(navigator.userAgent);

/**
 * One "Download" link for everyone: the App Store link on the server and on
 * iPhone / desktop, the Google Play link on an Android device (after hydration).
 */
export function useStoreHref(campaign: StoreCampaign): string {
  const android = useSyncExternalStore(noop, isAndroid, () => false);
  return android ? playStoreUrl(campaign) : appStoreUrl(campaign);
}
