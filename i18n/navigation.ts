import { createElement, type ComponentProps } from "react";
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

const nav = createNavigation(routing);

export const { redirect, usePathname, useRouter, getPathname } = nav;

/**
 * next-intl's Link with viewport prefetch OFF by default.
 *
 * Next.js prefetches every link that scrolls into view; on Vercel each prefetch that
 * misses the CDN is billed as ISR reads (8 KB units). One visit to /blog fired 74
 * prefetches (~600 KB), which pushed the free Hobby limit of 1M ISR reads a month
 * (2026-12-08: 21K units in 12 h). A click still navigates client-side; it just
 * fetches the page then. Pass `prefetch` explicitly to opt one link back in.
 */
export function Link({ prefetch = false, ...rest }: ComponentProps<typeof nav.Link>) {
  return createElement(nav.Link, { prefetch, ...rest });
}
