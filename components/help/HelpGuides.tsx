import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import NextLink from "next/link";
import { Link } from "@/i18n/navigation";
import { getArticle, isTranslated, pick } from "@/content/articles";
import { articlePath } from "@/lib/articles";

/** The main pages and guides every help page links to (in the visitor's language where translated). */
const PAGES = ["/sensors", "/setup", "/garmin", "/chrome", "/who-is-dulce-for", "/pro"] as const;
const GUIDES = ["lock-screen", "apple-watch", "family-sharing", "alerts", "carplay"] as const;

export async function HelpGuides({ locale, className }: { locale: AppLocale; className?: string }) {
  const t = await getTranslations({ locale, namespace: "help" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const sensors = await getTranslations({ locale, namespace: "sensors" });
  const garmin = await getTranslations({ locale, namespace: "garmin" });
  const chrome = await getTranslations({ locale, namespace: "chrome" });
  const audience = await getTranslations({ locale, namespace: "audience" });
  const pro = await getTranslations({ locale, namespace: "pro" });
  const pageLabel: Record<(typeof PAGES)[number], string> = {
    "/sensors": sensors("nav"),
    "/setup": nav("setup"),
    "/garmin": garmin("nav"),
    "/chrome": chrome("nav"),
    "/who-is-dulce-for": audience("nav"),
    "/pro": pro("nav"),
  };
  const guides = GUIDES.map((id) => getArticle(id)).filter((a) => a !== undefined);

  return (
    <section className={className} aria-labelledby="help-guides">
      <h2 id="help-guides" className="text-[1.15rem] font-medium text-ink">
        {t("guidesTitle")}
      </h2>
      <ul className="mt-3 grid gap-x-6 gap-y-2 text-label sm:grid-cols-2">
        {PAGES.map((p) => (
          <li key={p}>
            <Link href={p} className="flex items-center gap-2 text-soft hover:text-ink">
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ember" aria-hidden />
              {pageLabel[p]}
            </Link>
          </li>
        ))}
        {guides.map((a) => {
          const lang = isTranslated(a, locale) ? locale : "en";
          return (
            <li key={a.id}>
              {/* Plain path: next-intl's Link with locale="en" would add an /en prefix that 308s. */}
              <NextLink href={articlePath(a, lang)} prefetch={false} hrefLang={lang} className="flex items-center gap-2 text-soft hover:text-ink">
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ember" aria-hidden />
                {pick(a.title, lang)}
              </NextLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
