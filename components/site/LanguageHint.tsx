"use client";

import { useLocale } from "next-intl";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { defaultLocale, locales, type AppLocale } from "@/i18n/routing";
import { LOCALE_COOKIE, rememberLocale } from "@/lib/localeCookie";

/**
 * English pages are the x-default and never redirect by the browser's language
 * (proxy.ts). Instead, a visitor whose browser prefers another site language and
 * who never picked one in the switcher gets this small, dismissible link to the
 * same page in that language (the page's own hreflang link). Each line is written
 * in the language it offers, so no message file is needed.
 */
const OFFER: Record<Exclude<AppLocale, "en">, string> = {
  es: "Ver esta página en español",
  de: "Diese Seite auf Deutsch ansehen",
  fr: "Voir cette page en français",
  it: "Vedi questa pagina in italiano",
  fi: "Näytä tämä sivu suomeksi",
  nl: "Bekijk deze pagina in het Nederlands",
  nb: "Se denne siden på norsk",
  sv: "Visa sidan på svenska",
  ru: "Открыть эту страницу на русском",
};

const DISMISSED = "dulce:langHint";

function browserLocale(): AppLocale | null {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = tag.toLowerCase().split("-")[0];
    const lang = base === "no" || base === "nn" ? "nb" : base;
    if ((locales as readonly string[]).includes(lang)) return lang as AppLocale;
  }
  return null;
}

export function LanguageHint() {
  const locale = useLocale();
  const [offer, setOffer] = useState<{ lang: Exclude<AppLocale, "en">; href: string } | null>(null);

  useEffect(() => {
    if (locale !== defaultLocale) return;
    try {
      if (localStorage.getItem(DISMISSED)) return;
    } catch {
      return;
    }
    if (document.cookie.split("; ").some((c) => c.startsWith(`${LOCALE_COOKIE}=`))) return;
    const lang = browserLocale();
    if (!lang || lang === defaultLocale) return;
    const alt = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${lang}"]`);
    if (!alt) return;
    // Reading the browser and the DOM is only possible after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOffer({ lang, href: new URL(alt.href).pathname });
  }, [locale]);

  if (!offer) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISSED, "1");
    } catch {}
    setOffer(null);
  };

  return (
    <div
      lang={offer.lang}
      className="fixed inset-x-0 top-[max(1rem,env(safe-area-inset-top))] z-[70] mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-white/10 bg-ground/90 py-1.5 pl-4 pr-1.5 text-label text-soft shadow-lg backdrop-blur"
    >
      <a
        href={offer.href}
        onClick={() => rememberLocale(offer.lang)}
        className="font-medium text-ink underline-offset-4 hover:text-ember hover:underline"
      >
        {OFFER[offer.lang]}
      </a>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Close"
        className="flex h-8 w-8 items-center justify-center rounded-full text-mute hover:text-ink"
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
