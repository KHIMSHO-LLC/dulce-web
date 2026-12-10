"use client";

import { useCallback, useRef } from "react";

const MIN_WAIT_MS = 3_200; // server refuses a token younger than 3 s
const REFRESH_AFTER_MS = 90 * 60 * 1000; // server refuses one older than 2 h

/**
 * Fetches the signed form token on first interaction (the pages are static, so the
 * token can't be in the HTML). `ensure()` resolves with a token the server will
 * accept, waiting the few ms still missing if the visitor submits very fast
 * (browser autofill + click), or "" if the token could not be fetched.
 */
export function useFormToken() {
  const current = useRef<{ token: string; at: number } | null>(null);
  const pending = useRef<Promise<void> | null>(null);

  const load = useCallback(() => {
    if (pending.current) return pending.current;
    pending.current = fetch("/api/form-token", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { token?: string } | null) => {
        if (j?.token) current.current = { token: j.token, at: Date.now() };
      })
      .catch(() => undefined)
      .finally(() => {
        pending.current = null;
      });
    return pending.current;
  }, []);

  /** Call from onFocus / onPointerDown / onChange of the form. */
  const prepare = useCallback(() => {
    const c = current.current;
    if (!c || Date.now() - c.at > REFRESH_AFTER_MS) void load();
  }, [load]);

  const ensure = useCallback(async (): Promise<string> => {
    let c = current.current;
    if (!c || Date.now() - c.at > REFRESH_AFTER_MS) {
      await load();
      c = current.current;
    }
    if (!c) return "";
    const wait = MIN_WAIT_MS - (Date.now() - c.at);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    return c.token;
  }, [load]);

  return { prepare, ensure };
}
