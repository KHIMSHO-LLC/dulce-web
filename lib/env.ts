import { createHash } from "node:crypto";

/**
 * Server-side environment access. Throws early if a required var is missing
 * at runtime — never bundled into client output.
 */
function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function optional(name: string): string | undefined {
  return process.env[name] || undefined;
}

/** First server secret that is set. Mail cannot work without RESEND_API_KEY, so one is always there in production. */
function serverSecret(): string | undefined {
  return (
    optional("FORM_TOKEN_SECRET") ||
    optional("RESEND_API_KEY") ||
    optional("CRON_SECRET") ||
    optional("SUPABASE_SERVICE_ROLE_KEY")
  );
}

export const env = {
  supabase: {
    url: () => required("SUPABASE_URL"),
    serviceRoleKey: () => required("SUPABASE_SERVICE_ROLE_KEY"),
    configured: () =>
      Boolean(optional("SUPABASE_URL") && optional("SUPABASE_SERVICE_ROLE_KEY")),
  },
  resend: {
    apiKey: () => optional("RESEND_API_KEY"),
    from: () => process.env.RESEND_FROM || "Dulce <hola@dulceglucosa.com>",
  },
  ratelimit: {
    // Never a constant string: without RATELIMIT_SALT it is derived from another server secret.
    salt: () => {
      const explicit = optional("RATELIMIT_SALT");
      if (explicit) return explicit;
      const base = serverSecret();
      return base ? createHash("sha256").update(`ratelimit-salt:${base}`).digest("hex") : "unset";
    },
  },
  /** HMAC key for signed form tokens; undefined = tokens cannot be issued (forms fail closed). */
  formTokenSecret: () => serverSecret(),
};
