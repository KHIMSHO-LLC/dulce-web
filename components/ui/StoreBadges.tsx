import { AppStoreBadge } from "@/components/ui/AppStoreBadge";
import { PlayBadge } from "@/components/ui/PlayBadge";
import type { StoreCampaign } from "@/lib/appStore";
import { cn } from "@/lib/utils/cn";
import type { AppLocale } from "@/i18n/routing";

/** App Store + Google Play side by side (wrap on narrow screens). */
export function StoreBadges({
  campaign,
  locale,
  className,
}: {
  campaign: StoreCampaign;
  locale: AppLocale;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <AppStoreBadge campaign={campaign} locale={locale} />
      <PlayBadge campaign={campaign} locale={locale} />
    </div>
  );
}
