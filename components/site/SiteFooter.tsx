import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { COMMUNITY_GROUP_URL, CONTACT_EMAIL, SECTION, SOCIAL, homeSection } from "@/lib/site";
import { supportMailto } from "@/lib/supportMailto";
import { SocialIcon } from "./SocialIcon";
import type { AppLocale } from "@/i18n/routing";
import { WordmarkRise } from "@/components/motion/WordmarkRise";
import { TOOL_COPY } from "@/lib/tools";
import { DropMark } from "./DropMark";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { PreferredSourceLink } from "./PreferredSource";
import { CookieSettingsLink } from "@/components/analytics/ConsentBanner";
import { guideHref } from "@/components/landing/Audience";

/**
 * The close: QR hand-off, every section, help and legal, the honest small
 * print, and the wordmark set huge at the bottom of the page (shown whole: the
 * cropped version read as a layout bug).
 */
export async function SiteFooter() {
  const locale = await getLocale();
  const t = await getTranslations("footer");
  const mail = await getTranslations("supportMail");
  const nav = await getTranslations("nav");
  const status = await getTranslations("llustatus");
  const pro = await getTranslations("pro");
  const audience = await getTranslations("audience");
  const helpT = await getTranslations("help");
  const sensorsT = await getTranslations("sensors");
  const garminT = await getTranslations("garmin");
  const affiliatesT = await getTranslations("affiliates");
  const year = new Date().getFullYear();
  const home = (id: string) => homeSection(locale as AppLocale, id);

  const onPage = [
    { id: SECTION.lockScreen, label: nav("sections.lockScreen") },
    { id: SECTION.alerts, label: nav("sections.alerts") },
    { id: SECTION.watch, label: nav("sections.watch") },
    { id: SECTION.family, label: nav("sections.family") },
    { id: SECTION.faq, label: nav("sections.faq") },
  ];

  // Feature guides: the article in this language, or its English page while it isn't translated.
  const features = [
    { id: "lock-screen", label: nav("sections.lockScreen") },
    { id: "apple-watch", label: nav("sections.watch") },
    { id: "widgets", label: t("widgets") },
    { id: "alerts", label: nav("sections.alerts") },
    { id: "family-sharing", label: nav("sections.family") },
  ];

  const linkClass = "text-soft transition-colors duration-200 hover:text-ink";

  return (
    <footer className="relative z-10 overflow-hidden pt-14 md:pt-20">
      <div className="container-page">
        <div className="grid gap-12 border-t border-white/10 pt-10 md:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] md:gap-8">
          <div className="flex items-start gap-4">
            <div className="shrink-0 rounded-[14px] bg-[#f6f0ea] p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/appstore-qr.svg" alt="" width={84} height={84} className="h-[84px] w-[84px]" />
            </div>
            <p className="max-w-[22ch] pt-1 text-label text-soft">{t("scan")}</p>
          </div>

          <div className="grid content-start gap-8 md:gap-10">
            <nav aria-label={t("onPage")} className="grid content-start gap-2 text-label">
              <p className="mb-1 text-mute">{t("onPage")}</p>
              {onPage.map((s) => (
                <a key={s.id} href={home(s.id)} className={linkClass}>
                  {s.label}
                </a>
              ))}
            </nav>
            <nav aria-label={t("features")} className="grid content-start gap-2 text-label">
              <p className="mb-1 text-mute">{t("features")}</p>
              {features.map((f) => (
                <a key={f.id} href={guideHref(f.id, locale as AppLocale)} className={linkClass}>
                  {f.label}
                </a>
              ))}
              <Link href="/garmin" className={linkClass}>
                {garminT("nav")}
              </Link>
            </nav>
          </div>

          <nav aria-label={t("learn")} className="grid content-start gap-2 text-label">
            <p className="mb-1 text-mute">{t("learn")}</p>
            <Link href="/who-is-dulce-for" className={linkClass}>
              {audience("nav")}
            </Link>
            <Link href="/blog" className={linkClass}>
              {nav("guides")}
            </Link>
            <a href={guideHref("glucose-apps-compared", locale as AppLocale)} className={linkClass}>
              {t("compare")}
            </a>
            <Link href="/tools/glucose-converter" className={linkClass}>
              {TOOL_COPY["/tools/glucose-converter"][locale as AppLocale].title}
            </Link>
            <Link href="/tools/a1c-calculator" className={linkClass}>
              {TOOL_COPY["/tools/a1c-calculator"][locale as AppLocale].title}
            </Link>
            <Link href="/tools/time-in-range-calculator" className={linkClass}>
              {TOOL_COPY["/tools/time-in-range-calculator"][locale as AppLocale].title}
            </Link>
            <Link href="/tools/gmi-calculator" className={linkClass}>
              {TOOL_COPY["/tools/gmi-calculator"][locale as AppLocale].title}
            </Link>
            <Link href="/tools/sensor-end-date" className={linkClass}>
              {TOOL_COPY["/tools/sensor-end-date"][locale as AppLocale].title}
            </Link>
            <Link href="/tools/cgm-glossary" className={linkClass}>
              {TOOL_COPY["/tools/cgm-glossary"][locale as AppLocale].title}
            </Link>
          </nav>

          <div className="grid content-start gap-2 text-label">
            <p className="mb-1 text-mute">{t("help")}</p>
            <Link href="/help" className={linkClass}>
              {helpT("nav")}
            </Link>
            <Link href="/sensors" className={linkClass}>
              {sensorsT("nav")}
            </Link>
            <Link href="/setup" className={linkClass}>
              {nav("setup")}
            </Link>
            <Link href="/librelinkup-status" className={linkClass}>
              {status("nav")}
            </Link>
            <Link href="/pro" className={linkClass}>
              {pro("nav")}
            </Link>
            <Link href="/affiliates" className={linkClass}>
              {affiliatesT("nav")}
            </Link>
            <a href={supportMailto(mail)} className={linkClass}>
              {CONTACT_EMAIL}
            </a>
            <a href={COMMUNITY_GROUP_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {t("group")}
            </a>
            <PreferredSourceLink compact />
            <div className="-ml-2.5 mt-1 flex gap-0.5">
              {SOCIAL.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="grid h-10 w-10 place-items-center rounded-full text-soft transition-colors hover:bg-white/8 hover:text-ink"
                >
                  <SocialIcon name={s.icon} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
            <div className="-ml-2.5 mt-2">
              <LanguageSwitcher />
            </div>
          </div>

          <div className="grid content-start gap-2 text-label">
            <p className="mb-1 text-mute">{t("legal")}</p>
            <Link href="/legal/privacy" className={linkClass}>
              {nav("privacy")}
            </Link>
            <Link href="/legal/terms" className={linkClass}>
              {nav("terms")}
            </Link>
            <Link href="/legal/disclaimer" className={linkClass}>
              {nav("disclaimer")}
            </Link>
            <Link href="/legal/cookies" className={linkClass}>
              {nav("cookies")}
            </Link>
            <Link href="/legal/impressum" className={linkClass}>
              Impressum
            </Link>
            <CookieSettingsLink className={`${linkClass} text-left`} />
          </div>
        </div>

        <div className="mt-12 grid gap-3 text-caption text-mute md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl space-y-2">
            <p>{t("disclaimer")}</p>
            <p>{t("trademarks")}</p>
          </div>
          <p className="md:text-right">
            {t("copyright", { year })}
          </p>
        </div>
      </div>

      {/* Wordmark, shown whole. Decorative: the brand is named above. */}
      <div aria-hidden data-wordmark className="relative mt-10 flex select-none items-end gap-[3vw] px-[2vw] pb-[5vw] md:mt-16">
        <DropMark className="h-[17vw] shrink-0" />
        <WordmarkRise
          text={t("wordmark")}
          className="block text-[27vw] font-light leading-[0.78] tracking-[-0.06em] text-ink/90"
          style={{ fontVariationSettings: '"wdth" 108' }}
        />
      </div>
    </footer>
  );
}
