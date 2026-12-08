"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { StoreCampaign } from "@/lib/appStore";
import { phoneStore, useStoreHref } from "@/components/site/useStoreHref";
import { StoreChoice, addStoreChoiceIn } from "@/components/site/StoreChoice";
import { gsap, prefersReducedMotion } from "@/components/motion/gsap";
import { cn } from "@/lib/utils/cn";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The ember action. On a phone it goes straight to that phone's store. On a
 * computer or tablet it opens the store picker above the button: the cream card
 * blooms out of the button as a circle, the badges flip up and the QR is
 * scanned once. Escape, a click outside or the button again closes it.
 */
export function DownloadButton({
  label,
  campaign,
  className,
  size = "lg",
}: {
  label: string;
  campaign: StoreCampaign;
  className?: string;
  size?: "md" | "lg";
}) {
  const href = useStoreHref(campaign);
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLAnchorElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useIsoLayoutEffect(() => {
    const c = card.current;
    const b = btn.current;
    if (!c || !b) return;
    // The circle grows from the middle of the button, which sits under the card.
    const ox = b.offsetWidth / 2;
    const oy = c.offsetHeight + 14 + b.offsetHeight / 2;
    const from = `circle(0px at ${ox}px ${oy}px)`;
    const to = `circle(${Math.hypot(c.offsetWidth, oy) + 20}px at ${ox}px ${oy}px)`;
    gsap.set(c, { autoAlpha: 0, clipPath: from });
    const timeline = gsap
      .timeline({ paused: true })
      .set(c, { autoAlpha: 1 }, 0)
      .to(c, { clipPath: to, duration: 0.7, ease: "expo.out" }, 0)
      .fromTo(c, { y: 10 }, { y: 0, duration: 0.6, ease: "expo.out" }, 0);
    addStoreChoiceIn(timeline, c, 0.12);
    if (prefersReducedMotion()) timeline.timeScale(4);
    tl.current = timeline;
    return () => {
      timeline.kill();
    };
  }, []);

  useEffect(() => {
    const timeline = tl.current;
    if (!timeline) return;
    if (open) timeline.timeScale(prefersReducedMotion() ? 4 : 1).play();
    else timeline.timeScale(prefersReducedMotion() ? 4 : 2.2).reverse();
  }, [open]);

  const close = useCallback((focusButton: boolean) => {
    setOpen(false);
    if (focusButton) btn.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const focus = window.setTimeout(() => card.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true }), 350);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) close(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.clearTimeout(focus);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open, close]);

  return (
    <div ref={wrap} className="relative">
      <a
        ref={btn}
        href={href}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          if (phoneStore()) return; // a phone: straight to its store
          e.preventDefault();
          setOpen((v) => !v);
        }}
        className={cn(
          "group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-ember font-semibold text-ember-ink",
          "shadow-[var(--shadow-cta-rest)] transition-[background-color,transform,box-shadow] duration-200 ease-[var(--ease-out-expo)]",
          "hover:bg-ember-hi active:translate-y-px active:shadow-[var(--shadow-cta-press)]",
          size === "lg" ? "h-12 pl-6 pr-5 text-body" : "h-10 pl-4 pr-3.5 text-label",
          className,
        )}
      >
        {label}
        <ArrowUpRight
          className={cn(
            "h-4 w-4 transition-transform duration-500 ease-[var(--ease-out-expo)]",
            open ? "-rotate-45" : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
          )}
          strokeWidth={2}
          aria-hidden
        />
      </a>
      <div
        ref={card}
        id={id}
        role="dialog"
        aria-label={t("storesTitle")}
        inert={!open}
        className="invisible absolute bottom-[calc(100%+14px)] left-0 z-50 w-[min(372px,calc(100vw-2.5rem))] rounded-[28px] p-6 opacity-0 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.8)]"
        style={{ background: "linear-gradient(180deg, #f8f2ec 0%, #e8dfd5 100%)" }}
      >
        <StoreChoice campaign={campaign} />
      </div>
    </div>
  );
}
