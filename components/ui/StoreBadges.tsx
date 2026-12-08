import { APP_STORE_BADGE_RATIO, AppStoreBadge } from "@/components/ui/AppStoreBadge";
import { PlayBadge, playBadgeRatio } from "@/components/ui/PlayBadge";
import type { StoreCampaign } from "@/lib/appStore";
import { cn } from "@/lib/utils/cn";
import type { AppLocale } from "@/i18n/routing";

const GAP = 10;
const MAX_H = 50;

/**
 * App Store + Google Play in one row, always the same height (both stores ask
 * for that): each badge takes a share of the row in proportion to its artwork's
 * width, so on a narrow screen they shrink together instead of wrapping into
 * two lines of different widths. At most 50 px tall.
 */
export function StoreBadges({
  campaign,
  locale,
  className,
  center,
}: {
  campaign: StoreCampaign;
  locale: AppLocale;
  className?: string;
  center?: boolean;
}) {
  const maxW = Math.round(MAX_H * (APP_STORE_BADGE_RATIO[locale] + playBadgeRatio(locale)) + GAP);
  return (
    <div className={cn("flex w-full items-center", center && "mx-auto", className)} style={{ maxWidth: maxW, gap: GAP }}>
      <AppStoreBadge campaign={campaign} locale={locale} fluid />
      <PlayBadge campaign={campaign} locale={locale} fluid />
    </div>
  );
}
