import Image from "next/image";
import type { ReactNode } from "react";
import { Info, TriangleAlert } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { ARTICLES } from "@/content/articles";
import type { StoreCampaign } from "@/lib/appStore";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { cn } from "@/lib/utils/cn";

/** A screenshot or picture with a caption. Images live in /public/guides. */
export function Figure({
  src,
  alt,
  caption,
  width = 1400,
  height = 3034,
  narrow = true,
  bare = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  /** Phone screenshots read best narrow; set false for wide images. */
  narrow?: boolean;
  /** Device mockups (transparent PNG/WebP with their own frame): no border or rounded corners. */
  bare?: boolean;
}) {
  return (
    <figure className={cn("my-10", narrow && "max-w-[320px]")}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={narrow ? "320px" : "(min-width: 768px) 680px, 100vw"}
        className={cn("h-auto w-full", !bare && "rounded-[22px] border border-white/8")}
      />
      {caption ? <figcaption className="mt-3 text-caption leading-relaxed text-mute">{caption}</figcaption> : null}
    </figure>
  );
}

/** A highlighted note. `warning` is for safety-relevant information. */
export function Callout({ type = "note", children }: { type?: "note" | "warning"; children: ReactNode }) {
  const Icon = type === "warning" ? TriangleAlert : Info;
  return (
    <aside
      className={cn(
        "my-8 flex gap-3 rounded-[18px] border px-5 py-4 [&_p]:mt-0 [&_p+p]:mt-2",
        type === "warning" ? "border-ember/35 bg-ember/10" : "border-white/10 bg-glass",
      )}
    >
      <Icon className={cn("mt-1 h-4 w-4 shrink-0", type === "warning" ? "text-ember" : "text-mute")} aria-hidden />
      <div>{children}</div>
    </aside>
  );
}

/** Store-neutral copy: the official App Store and Google Play badges sit under it. No trial length (14 days on iOS, 7 on Android). */
const CTA_COPY: Record<AppLocale, { title: string; body: string }> = {
  es: {
    title: "Descarga Dulce",
    body: "Dulce es gratis en iPhone y Android. Las funciones Pro tienen una prueba gratis.",
  },
  en: {
    title: "Get Dulce",
    body: "Dulce is free on iPhone and Android. Pro features come with a free trial.",
  },
  de: {
    title: "Hol dir Dulce",
    body: "Dulce ist kostenlos für iPhone und Android. Pro-Funktionen kannst du kostenlos testen.",
  },
  fr: {
    title: "Télécharge Dulce",
    body: "Dulce est gratuit sur iPhone et Android. Les fonctions Pro ont un essai gratuit.",
  },
  it: {
    title: "Scarica Dulce",
    body: "Dulce è gratis su iPhone e Android. Le funzioni Pro hanno una prova gratuita.",
  },
  fi: {
    title: "Lataa Dulce",
    body: "Dulce on ilmainen iPhonelle ja Androidille. Pro-ominaisuuksia voi kokeilla maksutta.",
  },
  nl: {
    title: "Download Dulce",
    body: "Dulce is gratis op iPhone en Android. Pro-functies kun je gratis proberen.",
  },
  nb: {
    title: "Last ned Dulce",
    body: "Dulce er gratis på iPhone og Android. Pro-funksjonene kan du prøve gratis.",
  },
  sv: {
    title: "Hämta Dulce",
    body: "Dulce är gratis på iPhone och Android. Pro-funktionerna kan du prova gratis.",
  },
  ru: {
    title: "Скачайте Dulce",
    body: "Dulce бесплатно на iPhone и Android. Функции Pro можно попробовать бесплатно.",
  },
};

/** The install call to action: official store badges. Placed mid-article and at the end. */
export function AppCta({ locale, campaign, title }: { locale: AppLocale; campaign: StoreCampaign; title?: string }) {
  const copy = CTA_COPY[locale];
  return (
    <aside className="my-10 rounded-[24px] border border-ember/25 bg-ember/[0.07] p-6 md:p-7">
      {/* "!" because the PROSE wrapper styles every <p> and <a> (orange, underlined links). */}
      <p className="!mt-0 !text-[1.15rem] font-medium !leading-snug !text-ink">{title ?? copy.title}</p>
      <p className="!mt-1 !text-label !leading-relaxed !text-soft">{copy.body}</p>
      <StoreBadges campaign={campaign} locale={locale} className="mt-5 [&_a]:!no-underline" />
    </aside>
  );
}

/** Link to another article by id; resolves the slug for the current language. */
export function ArticleLink({ locale, to, children }: { locale: AppLocale; to: string; children: ReactNode }) {
  const target = ARTICLES.find((a) => a.id === to);
  if (!target) throw new Error(`ArticleLink: unknown article "${to}"`);
  const slug = target.slug[locale];
  // fi/nl/nb/sv/ru articles can link to a guide that isn't translated yet: send them to the English one.
  if (!slug) return <a href={`/blog/${target.slug.en}`} hrefLang="en">{children}</a>;
  return (
    <Link href={{ pathname: "/blog/[slug]", params: { slug } }}>
      {children}
    </Link>
  );
}

/** Link to a non-article page of the site. */
export function PageLink({
  to,
  children,
}: {
  locale: AppLocale;
  to:
    | "/setup"
    | "/tools/glucose-converter"
    | "/tools/a1c-calculator"
    | "/legal/disclaimer"
    | "/librelinkup-status"
    | "/tools/sensor-end-date"
    | "/tools/time-in-range-calculator"
    | "/tools/gmi-calculator"
    | "/tools/cgm-glossary"
    | "/sensors"
    | "/garmin"
    | "/chrome"
    | "/pro";
  children: ReactNode;
}) {
  return (
    <Link href={to}>
      {children}
    </Link>
  );
}

/** Numbered how-to steps. Each child <Step> is one step. */
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="!list-none !pl-0 [counter-reset:step]">{children}</ol>;
}

export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="relative mt-6 pl-12 [counter-increment:step] before:absolute before:left-0 before:top-0 before:flex before:h-8 before:w-8 before:items-center before:justify-center before:rounded-full before:bg-ember/15 before:text-label before:font-semibold before:text-ember before:content-[counter(step)]">
      <p className="!mt-0 font-medium text-ink">{title}</p>
      <div className="[&>p:first-child]:!mt-1">{children}</div>
    </li>
  );
}
