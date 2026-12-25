import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { env } from "@/lib/env";

/**
 * Stateless form token: `<issuedAtMs>.<hmac>`. The pages are static and cached,
 * so the token is fetched by the browser from /api/form-token when the visitor
 * first touches a form, never rendered into the HTML. A submit must carry a
 * token that is at least MIN_AGE_MS old and at most MAX_AGE_MS old.
 * It is a speed bump for scripts that post straight to the action, not a captcha:
 * a script can fetch a token, but then has to wait and is still rate limited.
 */
export const MIN_AGE_MS = 3_000;
export const MAX_AGE_MS = 2 * 60 * 60 * 1000;

function sign(issuedAt: string): string | null {
  const secret = env.formTokenSecret();
  if (!secret) return null;
  return createHmac("sha256", secret).update(`form-token:v1:${issuedAt}`).digest("hex");
}

export function issueFormToken(now = Date.now()): string | null {
  const issuedAt = String(now);
  const mac = sign(issuedAt);
  return mac ? `${issuedAt}.${mac}` : null;
}

export function verifyFormToken(token: unknown, now = Date.now()): boolean {
  if (typeof token !== "string" || token.length > 128) return false;
  const [issuedAt, mac, extra] = token.split(".");
  if (!issuedAt || !mac || extra !== undefined || !/^\d{10,16}$/.test(issuedAt)) return false;
  const expected = sign(issuedAt);
  if (!expected) return false;
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  const age = now - Number(issuedAt);
  return age >= MIN_AGE_MS && age <= MAX_AGE_MS;
}
