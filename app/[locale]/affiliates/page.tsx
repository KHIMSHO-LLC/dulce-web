import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { ArrowDown, Mail, Heart, Video, Users, PenLine } from "lucide-react";
import { routing, type AppLocale } from "@/i18n/routing";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { Split } from "@/components/motion/Split";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { seoFor, localizedPath, pageTitle } from "@/lib/seo";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/affiliates">): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = (hasLocale(routing.locales, locale) ? locale : routing.defaultLocale) as AppLocale;
  const t = await getTranslations({ locale: safeLocale, namespace: "affiliates" });
  const og = { title: t("title"), description: t("description") };
  return { ...og, title: pageTitle(og.title), ...seoFor(safeLocale, "/affiliates", og) };
}

type Faq = { q: string; a: string };
type Item = { title: string; body: string };

const WHO_ICONS = [Heart, Video, Users, PenLine];

/**
 * Partner / referral program: announced, not open to everyone yet. People write to hola@ and the owner sets
 * them up by hand in /partners (codes, offer, revenue share: docs/partners-guide.md). Keep the copy free of
 * fixed percentages or payout promises until the owner sets public terms.
 */
export default async function AffiliatesPage({ params }: PageProps<"/[locale]/affiliates">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as AppLocale;
  const t = await getTranslations({ locale: loc, namespace: "affiliates" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });
  const who = t.raw("who") as Item[];
  const steps = t.raw("steps") as Item[];
  const write = t.raw("write") as string[];
  const rules = t.raw("rules") as string[];
  const faqItems = t.raw("faq") as Faq[];

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("mail.subject"))}&body=${encodeURIComponent(t("mail.body"))}`;
  const pageUrl = `${SITE_URL}${localizedPath(loc, "/affiliates")}`;
  const home = `${SITE_URL}${localizedPath(loc, "/") === "/" ? "" : localizedPath(loc, "/")}`;
  const h2 = "type-display text-[clamp(2rem,4vw,3.4rem)] text-ink";
  const card = "rounded-[28px] border border-white/8 bg-glass p-7";
  const primary =
    "inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3 text-label font-semibold text-ember-ink transition-colors hover:bg-ember-hi";

  return (
    <>
      <JsonLd data={faqSchema(faqItems.map((f) => ({ question: f.q, answer: f.a })), loc)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: nav("home"), url: home },
          { name: t("nav"), url: pageUrl },
        ])}
      />

      <div className="relative z-10 pb-12 pt-28 md:pt-36">
        <Reveal className="container-page" on="intro">
          <p data-fade className="text-label font-semibold uppercase tracking-[0.14em] text-ember">
            {t("kicker")}
          </p>
          <Split as="h1" text={t("headline")} className="type-display mt-4 max-w-[14ch] text-[clamp(2.6rem,6vw,5.8rem)] text-ink" />
          <p data-fade className="mt-8 max-w-[60ch] text-[1.125rem] leading-relaxed text-soft">
            {t("lead")}
          </p>
          <div data-fade className="mt-8 flex flex-wrap items-center gap-4">
            <a href={mailto} className={primary}>
              <Mail className="h-4 w-4" strokeWidth={1.8} aria-hidden />
              {t("ctaEmail")}
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-6 py-3 text-label text-ink transition-colors hover:border-white/30"
            >
              {t("ctaHow")}
              <ArrowDown className="h-4 w-4 text-ember" strokeWidth={1.8} aria-hidden />
            </a>
          </div>
          <p data-fade className="mt-6 inline-flex items-center gap-2 text-caption text-mute">
            <span aria-hidden className="h-2 w-2 rounded-full bg-ember motion-safe:animate-pulse" />
            {t("status")}
          </p>
        </Reveal>

        <Reveal className="container-page mt-20 md:mt-28">
          <h2 data-fade className={h2}>
            {t("whoTitle")}
          </h2>
          <p data-fade className="mt-4 max-w-[60ch] text-body leading-relaxed text-soft">
            {t("whoLead")}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {who.map((w, i) => {
              const Icon = WHO_ICONS[i % WHO_ICONS.length];
              return (
                <li key={w.title} data-fade className={card}>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ember/15 text-ember">
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-[1.2rem] font-medium text-ink">{w.title}</h3>
                  <p className="mt-2 text-body leading-relaxed text-soft">{w.body}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal className="container-page mt-20 md:mt-28">
          <section id="how" aria-labelledby="how-title" className="scroll-mt-28">
            <h2 id="how-title" data-fade className={h2}>
              {t("howTitle")}
            </h2>
            <p data-fade className="mt-4 max-w-[60ch] text-body leading-relaxed text-soft">
              {t("howLead")}
            </p>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step.title} data-fade className={card}>
                  <span className="type-numeral block text-[2.6rem] leading-none text-ember">{i + 1}</span>
                  <h3 className="mt-4 text-[1.15rem] font-medium text-ink">{step.title}</h3>
                  <p className="mt-2 text-body leading-relaxed text-soft">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        <Reveal className="container-page mt-20 grid gap-4 md:mt-28 md:grid-cols-2">
          <section data-fade aria-labelledby="write-title" className={card}>
            <h2 id="write-title" className="text-[1.6rem] font-light tracking-[-0.02em] text-ink">
              {t("writeTitle")}
            </h2>
            <p className="mt-3 text-body leading-relaxed text-soft">{t("writeLead")}</p>
            <ul className="mt-5 grid gap-3">
              {write.map((n) => (
                <li key={n} className="flex gap-3 text-body leading-relaxed text-soft">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <a
                href={mailto}
                className="inline-flex items-center gap-2 text-body text-ink underline decoration-ember/60 underline-offset-4"
              >
                <Mail className="h-4 w-4 text-ember" strokeWidth={1.8} aria-hidden />
                {CONTACT_EMAIL}
              </a>
            </p>
          </section>
          <section data-fade aria-labelledby="rules-title" className={card}>
            <h2 id="rules-title" className="text-[1.6rem] font-light tracking-[-0.02em] text-ink">
              {t("rulesTitle")}
            </h2>
            <ul className="mt-5 grid gap-3">
              {rules.map((l) => (
                <li key={l} className="flex gap-3 text-body leading-relaxed text-soft">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
                  {l}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal className="container-page mt-20 md:mt-28">
          <h2 data-fade className={h2}>
            {t("faqTitle")}
          </h2>
          <div data-fade className="mt-8 max-w-3xl">
            {faqItems.map((f) => (
              <div key={f.q} className="border-t border-white/12 py-6 last:border-b">
                <h3 className="text-[1.2rem] font-light text-ink">{f.q}</h3>
                <p className="mt-2 text-body leading-relaxed text-soft">{f.a}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="container-page mt-20 text-center md:mt-28">
          <h2 data-fade className={h2}>
            {t("cta.title")}
          </h2>
          <p data-fade className="mt-4 text-body text-soft">
            {t("cta.subtitle")}
          </p>
          <div data-fade className="mt-8 flex flex-col items-center gap-4">
            <a href={mailto} className={primary}>
              <Mail className="h-4 w-4" strokeWidth={1.8} aria-hidden />
              {t("ctaEmail")}
            </a>
            <span className="text-caption text-mute">{CONTACT_EMAIL}</span>
          </div>
        </Reveal>
      </div>
    </>
  );
}
