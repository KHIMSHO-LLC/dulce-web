"use client";

/**
 * Sources tab (route /partners/sources) — where downloads come from.
 *
 * Every section is a LazySection: closed by default, and its fetch only runs
 * while it is switched on (App Store reports can take 10-20 s the first time).
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  UnauthorizedError,
  fetchAppStoreCampaigns,
  fetchAppStoreCountries,
  fetchAppStoreSources,
  type CampaignsData,
  type CountriesData,
  type CountryRow,
  type SourcesData,
  type SourcesDays,
  type SourcesResult,
} from "../../api";
import { useAdmin } from "../../AdminGate";
import { LazySection } from "../../LazySection";
import { flag, pct } from "../../format";

const STORAGE_KEY = "dulce_admin_sources_open";
const RANGES: SourcesDays[] = [7, 30, 90];

type Fetcher<T> = (key: string, days: SourcesDays, fresh?: boolean) => Promise<SourcesResult<T>>;

/**
 * Fetches only while `open`. Answers are kept per range, so switching off and
 * on (or flipping back to a range already seen) shows the data at once.
 */
function useLazyData<T>(fetcher: Fetcher<T>, days: SourcesDays, open: boolean) {
  const { adminKey, onUnauthorized } = useAdmin();
  const [cache, setCache] = useState<Record<number, Extract<SourcesResult<T>, { ok: true }>>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Only the newest request may change `loading` / `error`; `pending` stops a
  // second automatic load of a range that is already on its way.
  const latest = useRef(0);
  const pending = useRef<number | null>(null);
  const hasData = cache[days] !== undefined;

  const load = useCallback(
    async (fresh: boolean) => {
      const id = ++latest.current;
      pending.current = days;
      setLoading(true);
      setError(null);
      try {
        const res = await fetcher(adminKey, days, fresh);
        if (res.ok) setCache((c) => ({ ...c, [days]: res }));
        else if (id === latest.current) setError(res.error);
      } catch (err) {
        if (err instanceof UnauthorizedError) {
          onUnauthorized();
          return;
        }
        if (id === latest.current) setError(err instanceof Error ? err.message : "Unknown error.");
      } finally {
        if (id === latest.current) {
          setLoading(false);
          pending.current = null;
        }
      }
    },
    [adminKey, days, fetcher, onUnauthorized],
  );

  useEffect(() => {
    if (open && !hasData && pending.current !== days) {
      void load(false);
    }
  }, [open, hasData, days, load]);

  return { result: cache[days], loading, error, refresh: () => void load(true) };
}

function Status<T>({
  state,
  children,
}: {
  state: ReturnType<typeof useLazyData<T>>;
  children: (data: T) => React.ReactNode;
}) {
  const { result, loading, error, refresh } = state;
  const notSetUp = error === "app_store_not_configured";
  return (
    <div>
      {notSetUp ? (
        <p className="text-label text-muted">App Store key not set up on the relay yet.</p>
      ) : error ? (
        <div className="rounded-[var(--radius-card)] border border-state-low/30 bg-state-low/10 p-3 text-label text-state-low">
          {error}{" "}
          <button type="button" onClick={refresh} className="font-semibold underline">
            Retry
          </button>
        </div>
      ) : null}
      {loading && !result ? (
        <p className="text-label text-muted">
          Loading… First load can take a while; later loads are cached.
        </p>
      ) : null}
      {result ? (
        <>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-caption text-muted">
            <span>
              {(result.data as { from?: string }).from} to {(result.data as { to?: string }).to} · fetched{" "}
              {new Date(result.fetchedAt).toLocaleString("en-GB", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              className="font-semibold text-accent hover:underline disabled:opacity-50"
            >
              {loading ? "Refreshing…" : "Refresh"}
            </button>
          </div>
          {children(result.data)}
        </>
      ) : null}
    </div>
  );
}

const th = "px-3 py-2 text-right";
const td = "px-3 py-2 text-right tabular-nums";

const TYPE_LABELS: Record<string, string> = {
  "App referrer": "Another app (mostly Facebook)",
  "App Store search": "App Store search",
  "Web referrer": "Websites",
  "App Store browse": "App Store browsing / featured",
};
const typeLabel = (t: string) => TYPE_LABELS[t] ?? t;

function SourcesBody({ data }: { data: SourcesData }) {
  const top = [...data.countries].sort((a, b) => b.count - a.count).slice(0, 15);
  const types = data.types.map((t) => t.type);
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-label">
          <thead className="text-caption uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2 text-left">Source</th>
              <th className={th}>Downloads</th>
              <th className={th}>Share</th>
              <th className="px-3 py-2 w-1/3" />
            </tr>
          </thead>
          <tbody>
            {data.types.map((t) => (
              <tr key={t.type} className="border-t border-border-subtle">
                <td className="px-3 py-2 text-left">{typeLabel(t.type)}</td>
                <td className={td}>{t.count}</td>
                <td className={td}>{pct(t.count, data.total)}</td>
                <td className="px-3 py-2">
                  <div className="h-2 rounded-full bg-border-subtle">
                    <div
                      className="h-2 rounded-full bg-accent"
                      style={{ width: `${data.total ? Math.round((t.count / data.total) * 100) : 0}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-6 text-label font-bold text-foreground">By country</h3>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-label">
          <thead className="text-caption uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2 text-left">Country</th>
              <th className={th}>Total</th>
              {types.map((t) => (
                <th key={t} className={th}>
                  {typeLabel(t)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {top.map((c) => (
              <tr key={c.cc} className="border-t border-border-subtle">
                <td className="px-3 py-2 text-left">
                  {flag(c.cc)} {c.cc}
                </td>
                <td className={`${td} font-semibold`}>{c.count}</td>
                {types.map((t) => (
                  <td key={t} className={td}>
                    {c.byType?.[t] ?? 0}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

const APP_NAMES: Record<string, string> = {
  "com.facebook.Facebook": "Facebook",
  "com.burbn.instagram": "Instagram",
  "com.zhiliaoapp.musically": "TikTok",
  "com.google.Gmail": "Gmail",
  "net.whatsapp.WhatsApp": "WhatsApp",
};
const sourceName = (s: string | null) => (s ? (APP_NAMES[s] ?? s) : "—");

const LANGS: Record<string, string> = {
  sv: "Swedish",
  de: "German",
  pt: "Portuguese",
  it: "Italian",
  el: "Greek",
  bg: "Bulgarian",
  hr: "Croatian",
  fr: "French",
  en: "English",
  es: "Spanish",
};

/** A guess at what a link tag means; the raw tag is always shown next to it. */
function campaignLabel(tag: string): string | null {
  if (!tag.startsWith("fb_groups_")) return null;
  const parts = tag.slice("fb_groups_".length).split("_");
  const lang = LANGS[parts[parts.length - 1]];
  const middle = parts.slice(0, -1).join("_");
  const kind = middle.includes("dexcom") ? " (Dexcom)" : "";
  return `Facebook groups${kind}${lang ? `, ${lang}` : ""}`;
}

function CampaignsBody({ data }: { data: CampaignsData }) {
  const rows = [...data.campaigns].sort((a, b) => b.count - a.count);
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-label">
          <thead className="text-caption uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2 text-left">Tag</th>
              <th className="px-3 py-2 text-left">Source</th>
              <th className={th}>Downloads</th>
              <th className="px-3 py-2 text-left">Top countries</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const label = r.campaign ? campaignLabel(r.campaign) : null;
              const top = Object.entries(r.countries ?? {})
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(([cc, n]) => `${flag(cc) || cc} ${n}`)
                .join(" · ");
              return (
                <tr key={`${r.campaign}-${r.source}-${i}`} className="border-t border-border-subtle">
                  <td className="px-3 py-2 text-left">
                    <span className="font-semibold">{r.campaign ?? "(no tag)"}</span>
                    {label ? <span className="block text-caption text-muted">{label}</span> : null}
                  </td>
                  <td className="px-3 py-2 text-left">{sourceName(r.source)}</td>
                  <td className={`${td} font-semibold`}>{r.count}</td>
                  <td className="px-3 py-2 text-left whitespace-nowrap">{top || "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-caption text-muted">
        Apple only names a source when it brought 5 or more downloads, so these add up to less than the
        &quot;Another app&quot; total.
      </p>
    </>
  );
}

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

function CountriesBody({ data }: { data: CountriesData }) {
  const [all, setAll] = useState(false);
  const names = useMemo(() => {
    try {
      return new Intl.DisplayNames(["en"], { type: "region" });
    } catch {
      return null;
    }
  }, []);
  const nameOf = (cc: string) => {
    if (!/^[A-Za-z]{2}$/.test(cc)) return cc;
    let n: string | undefined;
    try {
      n = names?.of(cc.toUpperCase());
    } catch {
      n = undefined;
    }
    return `${flag(cc)} ${n ?? cc}`;
  };
  const rows: CountryRow[] = all ? data.rows : data.rows.slice(0, 25);
  const line = (label: React.ReactNode, r: Omit<CountryRow, "cc">, bold: boolean) => (
    <tr className={`border-t border-border-subtle ${bold ? "font-bold" : ""}`}>
      <td className="px-3 py-2 text-left">{label}</td>
      <td className={td}>{r.downloads}</td>
      <td className={td}>{r.redownloads}</td>
      <td className={td}>{r.trials}</td>
      <td className={td}>{r.paying}</td>
      <td className={td}>{usd(r.revenueUsd)}</td>
    </tr>
  );
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-label">
          <thead className="text-caption uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2 text-left">Country</th>
              <th className={th}>First downloads</th>
              <th className={th}>Re-downloads</th>
              <th className={th}>New trials</th>
              <th className={th}>New paying</th>
              <th className={th}>Revenue (USD)</th>
            </tr>
          </thead>
          <tbody>
            {line("Total", data.total, true)}
            {rows.map((r) => (
              <tr key={r.cc} className="border-t border-border-subtle">
                <td className="px-3 py-2 text-left">{nameOf(r.cc)}</td>
                <td className={td}>{r.downloads}</td>
                <td className={td}>{r.redownloads}</td>
                <td className={td}>{r.trials}</td>
                <td className={td}>{r.paying}</td>
                <td className={td}>{usd(r.revenueUsd)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.rows.length > 25 ? (
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          className="mt-3 text-label font-semibold text-accent hover:underline"
        >
          {all ? "Show top 25" : `Show all ${data.rows.length}`}
        </button>
      ) : null}
      <p className="mt-3 text-caption text-muted">
        Downloads: App Store sales reports ({data.salesFrom} to {data.salesTo}). Trials, paying and revenue:
        RevenueCat (revenue in USD, after refunds as RevenueCat reports it).
      </p>
    </>
  );
}

function SourcesSection({ days, open }: { days: SourcesDays; open: boolean }) {
  const state = useLazyData<SourcesData>(fetchAppStoreSources, days, open);
  return <Status state={state}>{(d) => <SourcesBody data={d} />}</Status>;
}
function CampaignsSection({ days, open }: { days: SourcesDays; open: boolean }) {
  const state = useLazyData<CampaignsData>(fetchAppStoreCampaigns, days, open);
  return <Status state={state}>{(d) => <CampaignsBody data={d} />}</Status>;
}
function CountriesSection({ days, open }: { days: SourcesDays; open: boolean }) {
  const state = useLazyData<CountriesData>(fetchAppStoreCountries, days, open);
  return <Status state={state}>{(d) => <CountriesBody data={d} />}</Status>;
}

export default function SourcesPage() {
  const [days, setDays] = useState<SourcesDays>(30);
  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-display font-bold tracking-tight text-foreground">Sources</h1>
          <p className="mt-1 text-label text-muted">
            Where downloads come from. Nothing loads until you switch a section on.
          </p>
        </div>
        <div className="flex gap-1" role="group" aria-label="Range">
          {RANGES.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDays(d)}
              aria-pressed={days === d}
              className={`h-10 px-4 rounded-[var(--radius-button-sm)] border border-border-subtle font-semibold transition-colors ${
                days === d ? "bg-accent text-white" : "bg-card text-foreground hover:bg-accent-soft"
              }`}
            >
              {d} days
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <LazySection id="sources" storageKey={STORAGE_KEY} title="How people found the app">
          {(open) => <SourcesSection days={days} open={open} />}
        </LazySection>
        <LazySection id="campaigns" storageKey={STORAGE_KEY} title="Facebook posts and other links">
          {(open) => <CampaignsSection days={days} open={open} />}
        </LazySection>
        <LazySection id="countries" storageKey={STORAGE_KEY} title="Countries">
          {(open) => <CountriesSection days={days} open={open} />}
        </LazySection>
      </div>
    </div>
  );
}
