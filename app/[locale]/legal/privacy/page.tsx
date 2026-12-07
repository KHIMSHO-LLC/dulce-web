import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { ENGLISH_LEGAL_LOCALES, LEGAL_LOCALES, TRANSLATED_LEGAL_LOCALES, routing, type AppLocale } from "@/i18n/routing";
import { seoForLocales } from "@/lib/seo";
import { PRIVACY_UPDATED as LAST_UPDATED } from "@/lib/legalVersions";
import { LegalChanges } from "@/components/legal/LegalChanges";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { PrivacyEs } from "@/components/legal/PrivacyEs";
import { PrivacyEn } from "@/components/legal/PrivacyEn";
import { PrivacyDe } from "@/components/legal/PrivacyDe";
import { PrivacyFr } from "@/components/legal/PrivacyFr";
import { PrivacyIt } from "@/components/legal/PrivacyIt";

/** The Spanish text prevails; the others are translations of it. */
const DOC: Record<AppLocale, () => React.JSX.Element> = { es: PrivacyEs, en: PrivacyEn, de: PrivacyDe, fr: PrivacyFr, it: PrivacyIt, fi: PrivacyEn, nl: PrivacyEn, nb: PrivacyEn, sv: PrivacyEn, ru: PrivacyEn };


export async function generateMetadata({
  params,
}: PageProps<"/[locale]/legal/privacy">): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = (hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale) as AppLocale;
  const t = await getTranslations({ locale: safeLocale, namespace: "legal.privacy" });
  return {
    title: t("title"),
    description: t("description"),
    ...seoForLocales(safeLocale, "/legal/privacy", { title: t("title"), description: t("description") }, LEGAL_LOCALES),
    ...(ENGLISH_LEGAL_LOCALES.includes(safeLocale) ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function PrivacyPage({
  params,
}: PageProps<"/[locale]/legal/privacy">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "legal" });
  const tDoc = await getTranslations({ locale, namespace: "legal.privacy" });

  return (
    <LegalLayout title={tDoc("title")} lastUpdated={t("lastUpdated", { date: LAST_UPDATED })}>
      {TRANSLATED_LEGAL_LOCALES.includes(locale as AppLocale) || ENGLISH_LEGAL_LOCALES.includes(locale as AppLocale) ? (
        <p>{t("translationNotice")}</p>
      ) : null}
      <LegalChanges doc="privacy" locale={locale as AppLocale} />
      {(() => {
        const Doc = DOC[locale as AppLocale];
        return <Doc />;
      })()}
    </LegalLayout>
  );
}
