"use client";

import { startTransition, useActionState, useEffect, useId, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2, Loader2 } from "lucide-react";
import { joinWaitlist, type WaitlistState } from "@/app/actions/waitlist";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";
import { useFormToken } from "./useFormToken";

const initial: WaitlistState = { status: "idle" };

export function WaitlistForm({
  source = "hero",
  variant = "stacked",
}: {
  source?: string;
  variant?: "stacked" | "inline";
}) {
  const t = useTranslations("waitlist");
  const locale = useLocale();
  const emailId = useId();
  const consentId = useId();

  const [state, formAction, pending] = useActionState(joinWaitlist, initial);
  const sentSignupEvent = useRef(false);
  const formToken = useFormToken();

  useEffect(() => {
    if (state.status !== "success" || sentSignupEvent.current) return;
    const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    if (!gtag) return; // Analytics is optional and only loaded after consent where required.
    sentSignupEvent.current = true;
    gtag("event", "sign_up", {
      method: "android_waitlist",
      source_campaign: source,
      page_language: locale,
    });
  }, [locale, source, state.status]);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-card)] bg-state-in-range/10 border border-state-in-range/30 p-5 flex items-start gap-3"
      >
        <CheckCircle2 className="h-5 w-5 text-state-in-range flex-shrink-0 mt-0.5" />
        <p className="text-label font-semibold text-state-in-range">{t("success")}</p>
      </div>
    );
  }

  const errorMessage =
    state.status === "error"
      ? {
          "validation": t("errors.invalidEmail"),
          "consent": t("errors.consentRequired"),
          "rate-limit": t("errors.rateLimit"),
          "already-joined": t("errors.alreadyJoined"),
          "generic": t("errors.generic"),
        }[state.code]
      : null;

  return (
    <form
      action={formAction}
      // Submitting through onSubmit keeps what the visitor typed when the server
      // answers with an error; a bare form action resets the fields after every
      // submit, so the email and the tick vanished next to the error message.
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        data.set("ft", await formToken.ensure());
        startTransition(() => formAction(data));
      }}
      onFocusCapture={formToken.prepare}
      onPointerDownCapture={formToken.prepare}
      className="space-y-3"
      noValidate
    >
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="source" value={source} />

      {/* Honeypot for bots: off-screen and skipped by keyboard and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className={cn(variant === "inline" ? "flex flex-col sm:flex-row gap-2" : "space-y-2")}>
        <div className="flex-1">
          <label htmlFor={emailId} className="sr-only">
            {t("email.label")}
          </label>
          <input
            id={emailId}
            type="email"
            name="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder={t("email.placeholder")}
            aria-invalid={state.status === "error" ? true : undefined}
            className={cn(
              "h-12 w-full rounded-full border border-white/12 bg-white/[0.04] px-5",
              "text-body text-ink placeholder:text-mute",
              "transition-colors focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/25",
            )}
          />
        </div>
        <Button type="submit" size="md" disabled={pending}>
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {t("submitting")}
            </>
          ) : (
            t("submit")
          )}
        </Button>
      </div>

      <label
        htmlFor={consentId}
        className="flex cursor-pointer select-none items-start gap-2.5 text-caption text-soft"
      >
        <input
          id={consentId}
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 flex-shrink-0 rounded-[4px] border border-white/20 accent-[#f36638]"
        />
        <span className="leading-relaxed">
          {t.rich("consent", {
            privacy: (chunks) => (
              <Link
                href="/legal/privacy"
                className="text-accent hover:text-accent-hover underline underline-offset-2"
              >
                {chunks}
              </Link>
            ),
          })}
        </span>
      </label>

      {errorMessage && (
        <p
          role="alert"
          className="text-label font-semibold text-state-low"
        >
          {errorMessage}
        </p>
      )}
    </form>
  );
}
