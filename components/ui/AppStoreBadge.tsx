import { appStoreUrl, type StoreCampaign } from "@/lib/appStore";
import { cn } from "@/lib/utils/cn";
import type { AppLocale } from "@/i18n/routing";

const ARIA: Record<AppLocale, string> = {
  es: "Descargar Dulce en el App Store",
  en: "Download Dulce on the App Store",
  de: "Dulce im App Store laden",
  fr: "Télécharger Dulce dans l'App Store",
  it: "Scarica Dulce dall'App Store",
  fi: "Lataa Dulce App Storesta",
  nl: "Download Dulce in de App Store",
  nb: "Last ned Dulce fra App Store",
  sv: "Hämta Dulce i App Store",
  ru: "Загрузить Dulce в App Store",
};

type Props = {
  /** Which web placement this badge is — feeds the App Analytics `ct` token. */
  campaign: StoreCampaign;
  locale: AppLocale;
  className?: string;
  /** Renders full-width (useful inside stacked mobile CTAs). */
  fullWidth?: boolean;
  /** Fill the width it is given (StoreBadges uses this to keep both badges the same height). */
  fluid?: boolean;
};

/** Width / height of each language's artwork (from the SVG viewBox; the height is always 40). */
export const APP_STORE_BADGE_RATIO: Record<AppLocale, number> = {
  es: 2.9916, en: 2.9916, de: 2.9916, fr: 3.1627, it: 2.9916, fi: 3.5713, nl: 2.9916, nb: 2.9916, sv: 2.9916, ru: 2.9916,
};

/** Official badge file per language (Apple's artwork from tools.applemediaservices.com; never redraw it). */
const BADGE_FILE: Record<AppLocale, string> = { es: "es", en: "en", de: "de", fr: "fr", it: "it", fi: "fi", nl: "nl", nb: "nb", sv: "sv", ru: "ru" };

/**
 * Official "Download on the App Store" badge artwork (from Apple's badge
 * generator at tools.applemediaservices.com), per Apple's Marketing Guidelines:
 * https://developer.apple.com/app-store/marketing/guidelines/ — the artwork
 * itself must not be redrawn, recolored, or have its proportions changed, so
 * this renders the untouched SVG rather than a custom reconstruction. Only
 * the surrounding clear space and link behavior are ours to control.
 */
export function AppStoreBadge({ campaign, locale, className, fullWidth, fluid }: Props) {
  const aria = ARIA[locale];
  const src = `/badges/app-store-badge-${BADGE_FILE[locale]}.svg`;

  return (
    <a
      href={appStoreUrl(campaign)}
      aria-label={aria}
      className={cn(
        "inline-flex items-center transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-[10px]",
        fullWidth && "w-full justify-center",
        fluid && "min-w-0",
        className,
      )}
      style={fluid ? { flex: `${APP_STORE_BADGE_RATIO[locale]} 1 0%` } : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" aria-hidden width={Math.round(APP_STORE_BADGE_RATIO[locale] * 50)} height={50} className={fluid ? "h-auto w-full" : "h-[50px] w-auto"} />
    </a>
  );
}
