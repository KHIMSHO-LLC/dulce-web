/**
 * Pages served as plain static files instead of from Vercel's ISR store.
 *
 * Vercel keeps every prerendered App Router page in the ISR store and bills each CDN
 * miss by the page's uncompressed size (1 read unit per 8 KB, home = 37 units), and the
 * same bytes again as Fast Origin Transfer. On the Hobby plan that nearly used up both
 * limits (2026-12-22: 880K of 1M reads, 7.2 of 10 GB). Files in public/ cost neither.
 *
 * So `npm run build` copies the finished HTML to public/_pages (scripts/static-pages.mts)
 * and proxy.ts rewrites page loads there. In-site navigation (RSC requests), form posts
 * and pages not listed here go to Next.js as before. The script fails the build when this
 * list and the built pages differ, so a rewrite can never point at a missing file.
 */
import { locales, routing, type AppLocale } from "@/i18n/routing";
import { ARTICLES, isTranslated, pick } from "@/content/articles";
import { AUTHORS } from "@/content/authors";
import { HELP } from "@/content/help";
import { LEGAL_ARCHIVE } from "@/lib/legalVersions";

/** Folder under public/ the built pages are copied to. */
export const STATIC_PAGES_DIR = "_pages";

/** Pages that are re-rendered at run time (`revalidate`): never frozen into a file. */
const LIVE = new Set<string>(["/librelinkup-status"]);

function pathsFor(locale: AppLocale): string[] {
  const fixed = Object.keys(routing.pathnames).filter((p) => !p.includes("[") && !LIVE.has(p));
  return [
    ...fixed.map((p) => (p === "/" ? "" : p)),
    ...ARTICLES.filter((a) => isTranslated(a, locale)).map((a) => `/blog/${pick(a.slug, locale)}`),
    ...Object.values(AUTHORS).map((a) => `/authors/${a.slug}`),
    ...HELP.map((h) => `/help/${h.id}`),
    ...(["privacy", "terms"] as const).flatMap((doc) =>
      LEGAL_ARCHIVE[doc].map(({ version }) => `/legal/${doc}/${version}`),
    ),
  ].map((p) => `/${locale}${p}`);
}

/** Internal paths (`/en`, `/es/blog/<slug>`), as next-intl rewrites to them. */
export const STATIC_PAGES: ReadonlySet<string> = new Set(locales.flatMap(pathsFor));

/** The static file for an internal path, or null when Next.js has to answer it. */
export function staticPageFile(internalPath: string): string | null {
  const path = internalPath.length > 1 ? internalPath.replace(/\/$/, "") : internalPath;
  return STATIC_PAGES.has(path) ? `/${STATIC_PAGES_DIR}${path}.html` : null;
}
