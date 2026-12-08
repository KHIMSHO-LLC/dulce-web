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

/** Small top line + big store name, the way store badges read in each language. */
const LINES: Record<AppLocale, [string, string]> = {
  es: ["Disponible en", "Google Play"],
  en: ["Get it on", "Google Play"],
  de: ["Jetzt bei", "Google Play"],
  fr: ["Disponible sur", "Google Play"],
  it: ["Disponibile su", "Google Play"],
  fi: ["Hanki se", "Google Playsta"],
  nl: ["Ontdek het op", "Google Play"],
  nb: ["Last ned på", "Google Play"],
  sv: ["Ladda ned på", "Google Play"],
  ru: ["Доступно в", "Google Play"],
};

type Props = {
  /** Which web placement this is: same names as the App Store `ct` tokens, sent as the Play `referrer`. */
  campaign: StoreCampaign;
  locale: AppLocale;
  className?: string;
  fullWidth?: boolean;
};

/**
 * "Get it on Google Play" button, drawn in the site's style to sit next to the
 * App Store badge (same 50 px height, black, thin grey border). The repo holds no
 * official Google Play badge artwork, so this does not imitate it: plain text and a
 * simple play shape, no Google logo.
 */
export function PlayBadge({ campaign, locale, className, fullWidth }: Props) {
  const [top, name] = LINES[locale];
  return (
    <a
      href={playStoreUrl(campaign)}
      aria-label={ARIA[locale]}
      className={cn(
        "inline-flex h-[50px] items-center gap-2.5 rounded-[10px] border border-[#a6a6a6] bg-black pl-3 pr-4 text-white",
        "transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
        fullWidth && "w-full justify-center",
        className,
      )}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor">
        <path d="M5 3.2c0-.9 1-1.5 1.8-1l13.4 7.8c.8.5.8 1.6 0 2.1L6.8 19.9c-.8.5-1.8-.1-1.8-1V3.2Z" />
      </svg>
      <span aria-hidden className="flex flex-col items-start leading-none">
        <span className="text-[0.625rem] font-medium uppercase tracking-[0.04em]">{top}</span>
        <span className="mt-0.5 whitespace-nowrap text-[1.25rem] font-medium tracking-[-0.01em]">{name}</span>
      </span>
    </a>
  );
}
