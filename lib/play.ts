/**
 * Single source of truth for the Google Play listing (Android phone app + its Wear OS app),
 * live on Google Play production since 2026-12-08.
 *
 * The App Store links carry a `ct` campaign token (lib/appStore.ts); the Google Play
 * equivalent is the `referrer` parameter, which Play passes to the install referrer and
 * shows in Play Console › Statistics as `utm_source` / `utm_campaign`. The same
 * placement names are used, so both stores can be compared per placement.
 */
import type { StoreCampaign } from "@/lib/appStore";

export const PLAY_PACKAGE = "com.dulceglucosa.app";

/** Plain listing URL (JSON-LD, llms.txt). */
export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}`;

export function playStoreUrl(campaign?: StoreCampaign): string {
  const url = new URL(PLAY_STORE_URL);
  if (campaign) {
    url.searchParams.set("referrer", `utm_source=dulceglucosa.com&utm_medium=web&utm_campaign=${campaign}`);
  }
  return url.toString();
}
