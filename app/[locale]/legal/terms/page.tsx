import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { ENGLISH_LEGAL_LOCALES, LEGAL_LOCALES, TRANSLATED_LEGAL_LOCALES, routing, type AppLocale } from "@/i18n/routing";
import { seoForLocales } from "@/lib/seo";
import { TERMS_UPDATED as LAST_UPDATED } from "@/lib/legalVersions";
import { LegalChanges } from "@/components/legal/LegalChanges";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { TermsEs } from "@/components/legal/TermsEs";
import { TermsEn } from "@/components/legal/TermsEn";
import { TermsDe } from "@/components/legal/TermsDe";
import { TermsFr } from "@/components/legal/TermsFr";
import { TermsIt } from "@/components/legal/TermsIt";

/** The Spanish text prevails; the others are translations of it. */
const DOC: Record<AppLocale, () => React.JSX.Element> = { es: TermsEs, en: TermsEn, de: TermsDe, fr: TermsFr, it: TermsIt, fi: TermsEn, nl: TermsEn, nb: TermsEn, sv: TermsEn, ru: TermsEn };


export async function generateMetadata({
  params,
}: PageProps<"/[locale]/legal/terms">): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = (hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale) as AppLocale;
  const t = await getTranslations({ locale: safeLocale, namespace: "legal.terms" });
  return {
    title: t("title"),
    description: t("description"),
    ...seoForLocales(safeLocale, "/legal/terms", { title: t("title"), description: t("description") }, LEGAL_LOCALES),
    ...(ENGLISH_LEGAL_LOCALES.includes(safeLocale) ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function TermsPage({
  params,
}: PageProps<"/[locale]/legal/terms">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "legal" });
  const tDoc = await getTranslations({ locale, namespace: "legal.terms" });

  return (
    <LegalLayout title={tDoc("title")} lastUpdated={t("lastUpdated", { date: LAST_UPDATED })}>
      {TRANSLATED_LEGAL_LOCALES.includes(locale as AppLocale) || ENGLISH_LEGAL_LOCALES.includes(locale as AppLocale) ? (
        <p>{t("translationNotice")}</p>
      ) : null}
      <LegalChanges doc="terms" locale={locale as AppLocale} />
      {(() => {
        const Doc = DOC[locale as AppLocale];
        return <Doc />;
      })()}
    </LegalLayout>
  );
}
