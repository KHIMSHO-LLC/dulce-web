"use client";

import { useLocale, useTranslations } from "next-intl";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { gsap } from "@/components/motion/gsap";
import type { StoreCampaign } from "@/lib/appStore";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils/cn";

/**
 * The store picker's content, on the cream card: title, both official badges
 * (untouched artwork, same height) and one QR code that opens the right store
 * on either phone (/get). Used by the pill nav and the hero Download button.
 */
export function StoreChoice({ campaign, className }: { campaign: StoreCampaign; className?: string }) {
  const t = useTranslations("nav");
  const locale = useLocale() as AppLocale;
  return (
    <div className={className}>
      <p data-item className="text-[1.45rem] font-light leading-tight tracking-[-0.02em] text-[#1b1714]">
        {t("storesTitle")}
      </p>
      <p data-item className="mt-1 text-label text-[#6b6058]">
        {t("storesSub")}
      </p>
      <div data-badges className="mt-5 [perspective:700px]">
        <StoreBadges campaign={campaign} locale={locale} />
      </div>
      <div data-item className="mt-5 flex items-center gap-4 border-t border-[#1b1714]/10 pt-4">
        <div className="relative shrink-0 overflow-hidden rounded-[12px] bg-white p-2 shadow-[inset_0_0_0_1px_rgba(27,23,20,0.08)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/get-qr.svg" alt="" width={72} height={72} className="block h-[72px] w-[72px]" />
          <span
            data-scan
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-7 opacity-0",
              "bg-[linear-gradient(180deg,rgba(243,102,56,0)_0%,rgba(243,102,56,0.38)_70%,rgba(243,102,56,0.9)_100%)]",
            )}
          />
        </div>
        <p className="text-label leading-snug text-[#4a413a]">{t("storesScan")}</p>
      </div>
    </div>
  );
}

/**
 * The picker's entrance, added to a timeline at `at`: the lines rise in, the two
 * badges flip up out of the card one after the other, then a scan line sweeps
 * the QR once, as if a phone just read it.
 */
export function addStoreChoiceIn(tl: gsap.core.Timeline, root: HTMLElement, at: number) {
  const items = root.querySelectorAll<HTMLElement>("[data-item]");
  const badges = root.querySelectorAll<HTMLElement>("[data-badges] a");
  const scan = root.querySelector<HTMLElement>("[data-scan]");
  gsap.set(items, { autoAlpha: 0, y: 14 });
  gsap.set(badges, { autoAlpha: 0, rotateX: -78, y: 26, scale: 0.92, transformOrigin: "50% 100%" });
  tl.to(items, { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.05, ease: "power3.out" }, at).to(
    badges,
    { autoAlpha: 1, rotateX: 0, y: 0, scale: 1, duration: 0.75, stagger: 0.09, ease: "expo.out" },
    at + 0.06,
  );
  if (scan) {
    tl.fromTo(scan, { y: -28, autoAlpha: 0 }, { y: 88, autoAlpha: 1, duration: 0.85, ease: "power2.inOut" }, at + 0.3).to(
      scan,
      { autoAlpha: 0, duration: 0.25 },
      at + 1.05,
    );
  }
  return tl;
}
