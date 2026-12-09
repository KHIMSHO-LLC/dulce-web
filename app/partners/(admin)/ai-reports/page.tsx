"use client";

/**
 * AI reports tab (route /partners/ai-reports): answers of the app's AI texts
 * (Ask Dulce) that a user flagged with "Report this answer".
 *
 * Rows come from GET /ref/admin/ai-reports (relay routes/ai.ts). Each holds
 * what the user chose to send: the question and the answer, with the device's
 * log tag (not its id, and never the glucose numbers the AI was given). The
 * relay deletes a report after 90 days; "Done" deletes it now. Every new
 * report is also mailed to hola@ by the relay.
 */

import { useCallback, useEffect, useState } from "react";
import { UnauthorizedError, deleteAiReport, fetchAiReports, type AiReport } from "../../api";
import { useAdmin } from "../../AdminGate";
import { dateTime } from "../../format";

const KIND: Record<string, string> = {
  ask: "Ask Dulce",
  night: "Night review",
  patterns: "What repeats",
  why: "Why?",
};

export default function AiReportsPage() {
  const { adminKey, onUnauthorized } = useAdmin();
  const [reports, setReports] = useState<AiReport[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fail = useCallback(
    (err: unknown) => {
      if (err instanceof UnauthorizedError) onUnauthorized();
      else setError(err instanceof Error ? err.message : "Something went wrong.");
    },
    [onUnauthorized],
  );

  const load = useCallback(
    async (key: string) => {
      setLoading(true);
      setError(null);
      try {
        setReports(await fetchAiReports(key));
      } catch (err) {
        fail(err);
      } finally {
        setLoading(false);
      }
    },
    [fail],
  );

  useEffect(() => {
    // Fetch-on-mount; setState happens past the await inside `load`.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load(adminKey);
  }, [adminKey, load]);

  const done = async (r: AiReport) => {
    if (!window.confirm("Delete this report? It can't be brought back.")) return;
    setBusy(r.id);
    setError(null);
    try {
      await deleteAiReport(adminKey, r.id);
      setReports((prev) => (prev ? prev.filter((x) => x.id !== r.id) : prev));
    } catch (err) {
      fail(err);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-display font-bold tracking-tight text-foreground">AI reports</h1>
          <p className="mt-1 max-w-2xl text-label text-muted">
            AI answers that people flagged in the app. Each report holds the question and the answer
            they sent, nothing else. Reports are deleted after 90 days, or now with Done.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load(adminKey)}
          disabled={loading}
          className="h-10 px-4 rounded-[var(--radius-button-sm)] border border-border-subtle bg-card text-foreground font-semibold hover:bg-accent-soft disabled:opacity-50 transition-colors"
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      {error ? (
        <div className="mt-6 rounded-[var(--radius-card)] border border-state-low/30 bg-state-low/10 p-4 text-label text-state-low">
          {error}
        </div>
      ) : null}

      {reports === null ? (
        <p className="mt-8 text-label text-muted">{loading ? "Loading…" : ""}</p>
      ) : reports.length === 0 ? (
        <div className="mt-8 rounded-[var(--radius-card)] border border-border-subtle bg-card p-6">
          <p className="text-label text-foreground font-semibold">No reports</p>
          <p className="mt-1 text-label text-muted">Nobody has reported an AI answer.</p>
        </div>
      ) : (
        <>
          <p className="mt-8 text-caption uppercase tracking-wide text-muted">
            {reports.length} {reports.length === 1 ? "report" : "reports"}
          </p>
          <ul className="mt-3 space-y-4">
            {reports.map((r) => (
              <li
                key={r.id}
                className="rounded-[var(--radius-card)] border border-border-subtle bg-card p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-caption text-muted tabular-nums">
                    {dateTime(r.at)} · {KIND[r.kind] ?? r.kind} · {r.lang} · device {r.tag}
                  </p>
                  <button
                    type="button"
                    onClick={() => void done(r)}
                    disabled={busy === r.id}
                    className="h-8 px-3 rounded-[var(--radius-button-sm)] border border-border-subtle text-label font-semibold text-foreground hover:bg-accent-soft disabled:opacity-50 transition-colors"
                  >
                    {busy === r.id ? "Deleting…" : "Done"}
                  </button>
                </div>
                {r.question ? (
                  <>
                    <p className="mt-4 text-caption uppercase tracking-wide text-muted">Question</p>
                    <p className="mt-1 text-label text-foreground whitespace-pre-wrap break-words">
                      {r.question}
                    </p>
                  </>
                ) : null}
                <p className="mt-4 text-caption uppercase tracking-wide text-muted">Answer</p>
                <p className="mt-1 text-label text-foreground whitespace-pre-wrap break-words">
                  {r.text}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
