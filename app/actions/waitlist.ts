"use server";

import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/server";
import { sendWaitlistConfirmation, sendWaitlistSignupToTeam } from "@/lib/email/resend";
import { env } from "@/lib/env";
import { checkRateLimit } from "@/lib/utils/ratelimit";
import { hashIp } from "@/lib/utils/hash";
import { getRequestIp } from "@/lib/utils/getRequestIp";
import { locales } from "@/i18n/routing";

const schema = z.object({
  email: z.string().email(),
  // Every site language: a locale missing here made the form refuse every
  // email from that language (fi, nl, nb, sv, ru until 2026-11-29).
  locale: z.enum(locales),
  source: z.string().max(40).optional(),
  consent: z.literal("on"),
});

export type WaitlistState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; code: "validation" | "consent" | "rate-limit" | "already-joined" | "generic" };

const ONE_DAY = 24 * 60 * 60 * 1000;

export async function joinWaitlist(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  const parsed = schema.safeParse({
    email: formData.get("email"),
    locale: formData.get("locale"),
    source: formData.get("source") || undefined,
    consent: formData.get("consent"),
  });

  if (!parsed.success) {
    const consentMissing = parsed.error.issues.some((i) => i.path[0] === "consent");
    const emailBad = parsed.error.issues.some((i) => i.path[0] === "email");
    return { status: "error", code: consentMissing && !emailBad ? "consent" : "validation" };
  }

  const ip = await getRequestIp();
  const ip_hash = hashIp(ip);

  const limit = checkRateLimit(`waitlist:${ip_hash}`, 5, ONE_DAY);
  if (!limit.ok) {
    return { status: "error", code: "rate-limit" };
  }

  const email = parsed.data.email.toLowerCase();
  const { locale } = parsed.data;
  const source = parsed.data.source ?? null;

  // Supabase is optional: production has no Supabase project (it was never
  // connected, so every sign-up failed until 2026-11-29). Each sign-up is
  // emailed to hola@dulceglucosa.com; when Supabase is configured the row is
  // also stored there, which adds the "already on the list" check.
  let stored = false;
  if (env.supabase.configured()) {
    try {
      const supabase = supabaseAdmin();
      // The table's locale check only allows es/en until migration 0002 is
      // applied; store those there and keep the visitor's real language in
      // `source` (e.g. "android:de") so the launch email can use it.
      const dbLocale = locale === "es" ? "es" : "en";
      const { error } = await supabase.from("waitlist").insert({
        email,
        locale: dbLocale,
        source: locale === dbLocale ? source : `${source ?? "web"}:${locale}`,
        ip_hash,
      });

      if (error) {
        if (error.code === "23505") {
          return { status: "error", code: "already-joined" };
        }
        console.error("[waitlist] supabase insert failed:", error.code || "unknown database error");
      } else {
        stored = true;
      }
    } catch (error) {
      console.error(
        "[waitlist] unexpected:",
        error instanceof Error ? error.name : "unknown error",
      );
    }
  }

  const forwarded = await sendWaitlistSignupToTeam(email, locale, source);
  if (!forwarded.sent && !stored) {
    // Saved nowhere: tell the visitor instead of showing a false success.
    return { status: "error", code: "generic" };
  }

  await sendWaitlistConfirmation(email, locale);

  return { status: "success" };
}
