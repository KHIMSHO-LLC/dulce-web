import { playStoreUrl } from "@/lib/play";
import type { StoreCampaign } from "@/lib/appStore";
import { cn } from "@/lib/utils/cn";
import type { AppLocale } from "@/i18n/routing";

const ARIA: Record<AppLocale, string> = {
  es: "Descargar Dulce en Google Play",
  en: "Get Dulce on Google Play",
  de: "Dulce bei Google Play laden",
  fr: "Télécharger Dulce sur Google Play",
  it: "Scarica Dulce da Google Play",
  fi: "Lataa Dulce Google Playsta",
  nl: "Download Dulce op Google Play",
  nb: "Last ned Dulce fra Google Play",
  sv: "Hämta Dulce på Google Play",
  ru: "Загрузить Dulce в Google Play",
};

/** Official badge file per language (Google's artwork from play.google.com/intl/en_us/badges; never redraw it). */
const BADGE_FILE: Record<AppLocale, string> = { es: "es", en: "en", de: "de", fr: "fr", it: "it", fi: "fi", nl: "nl", nb: "nb", sv: "sv", ru: "ru" };

/** Intrinsic size of each file after trimming the transparent margin (same 3.36:1 shape in every language). */
const BADGE_SIZE: Record<AppLocale, [number, number]> = {
  es: [646, 192], en: [564, 168], de: [646, 192], fr: [646, 192], it: [646, 192],
  fi: [646, 192], nl: [646, 192], nb: [646, 192], sv: [646, 192], ru: [646, 192],
};

type Props = {
  /** Which web placement this is: same names as the App Store `ct` tokens, sent as the Play `referrer`. */
  campaign: StoreCampaign;
  locale: AppLocale;
  className?: string;
  fullWidth?: boolean;
  /** Fill the width it is given (StoreBadges uses this to keep both badges the same height). */
  fluid?: boolean;
};

/** Width / height of each language's artwork. */
export function playBadgeRatio(locale: AppLocale): number {
  const [w, h] = BADGE_SIZE[locale];
  return w / h;
}

/**
 * Official "Get it on Google Play" badge (Google's PNG per language, from
 * https://play.google.com/intl/en_us/badges/), per the badge guidelines on that page:
 * the artwork is not redrawn, recolored or stretched, it links straight to the Play listing,
 * and it is shown at the same height as the App Store badge (Google asks for the same size or
 * larger). The files only had their transparent margin trimmed so both badges line up; the
 * clear space around it comes from the surrounding gap. Norwegian uses Google's `no` file.
 * The footer carries Google's trademark line.
 */
export function PlayBadge({ campaign, locale, className, fullWidth, fluid }: Props) {
  const [w, h] = BADGE_SIZE[locale];
  return (
    <a
      href={playStoreUrl(campaign)}
      aria-label={ARIA[locale]}
      className={cn(
        "inline-flex items-center transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-[10px]",
        fullWidth && "w-full justify-center",
        fluid && "min-w-0",
        className,
      )}
      style={fluid ? { flex: `${w / h} 1 0%` } : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/badges/google-play-badge-${BADGE_FILE[locale]}.png`}
        alt=""
        aria-hidden
        width={w}
        height={h}
        className={fluid ? "h-auto w-full" : "h-[50px] w-auto"}
      />
    </a>
  );
}
