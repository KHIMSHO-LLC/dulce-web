"use client";

/**
 * A partner's (influencer's) own read-only page: how many people used their
 * code, how many became paying subscribers, and what they've earned.
 *
 * The link is /partners/stats#<CODE>.<viewToken>, made in the admin dashboard
 * ("Create partner link"). The fragment never leaves the browser except as the
 * bearer token to the relay's GET /ref/partner, which only answers for that
 * one code. No admin login here: see (admin)/layout.tsx for the admin side.
 */

import { useCallback, useEffect, useState } from "react";
import { ApiError, UnauthorizedError, fetchPartnerStats, type PartnerStats, type PartnerStoreStats } from "../api";

type Lang = "es" | "en";

const TEXT = {
  es: {
    title: "Tu código de Dulce",
    loading: "Cargando…",
    refresh: "Actualizar",
    badLink: "Este enlace no es válido o ha sido sustituido. Pide a Dulce un enlace nuevo.",
    error: "No se han podido cargar los datos. Inténtalo de nuevo en un momento.",
    paused: "Este código está en pausa: ahora mismo nadie puede canjearlo.",
    earningsTitle: "Ganancias",
    owed: "Pendiente de pago",
    earned: "Ganado en total",
    paid: "Pagado hasta ahora",
    lastPaid: "Último pago",
    never: "Aún ninguno",
    percentNote: "Tu acuerdo es un porcentaje: Dulce calcula el importe con los ingresos reales.",
    funnelTitle: "Personas",
    claims: "Han introducido tu código",
    trials: "Han empezado la prueba gratis",
    paying: "Se han suscrito (primer pago)",
    retained: "Siguen el segundo mes",
    cancelled: "Han cancelado la renovación",
    renewals: "Renovaciones pagadas",
    refunds: "Reembolsos",
    revenueTitle: "Ingresos",
    gross: "Han pagado (con impuestos)",
    netTotal: "Dulce recibe (sin comisión de la tienda ni impuestos)",
    total: "Total",
    store: { ios: "iPhone", android: "Android", other: "Otros" },
    rule: "Tu acuerdo",
    perPaying: (a: string) => `${a} por cada persona que se suscribe`,
    perRetained: (a: string) => `${a} por cada persona que sigue suscrita el segundo mes`,
    percent: (p: number) => `${p} % de los ingresos`,
    revshare: (p: number, m: number, y: number) =>
      `${p} % de lo que Dulce recibe de cada persona (tras la comisión de App Store o Google Play y los impuestos): sus primeros ${m} pagos mensuales${y ? ` y ${y === 1 ? "su primer pago anual" : `sus primeros ${y} pagos anuales`}` : ""}`,
    hello: (n: string) => `Hola, ${n}`,
    monthsTitle: "Por mes",
    month: "Mes",
    payments: "Pagos",
    net: "Dulce recibe",
    share: "Tu parte",
    since: (d: string) => `Código activo desde el ${d}.`,
    howItWorks:
      "Las cifras se actualizan cuando App Store o Google Play confirman un cambio en la suscripción. Si alguien empieza con una prueba gratis, aparece como suscrito cuando termina la prueba. Los reembolsos se descuentan. Las descargas no se cuentan: una persona cuenta desde que introduce tu código, y solo si es su primera suscripción a Dulce (no cuenta quien ya tuvo antes una prueba o una suscripción). Los importes se muestran en euros; si cobras en otra moneda, se convierten al cambio del día del pago.",
  },
  en: {
    title: "Your Dulce code",
    loading: "Loading…",
    refresh: "Refresh",
    badLink: "This link isn't valid or has been replaced. Ask Dulce for a new one.",
    error: "Couldn't load the numbers. Try again in a moment.",
    paused: "This code is paused: nobody can redeem it right now.",
    earningsTitle: "Earnings",
    owed: "Waiting to be paid",
    earned: "Earned in total",
    paid: "Paid so far",
    lastPaid: "Last payment",
    never: "None yet",
    percentNote: "Your deal is a percentage: Dulce works out the amount from actual revenue.",
    funnelTitle: "People",
    claims: "Entered your code",
    trials: "Started the free trial",
    paying: "Subscribed (first payment)",
    retained: "Stayed for a second month",
    cancelled: "Turned off renewal",
    renewals: "Renewals paid",
    refunds: "Refunds",
    revenueTitle: "Revenue",
    gross: "Paid by your people (incl. tax)",
    netTotal: "Dulce receives (after store fee and tax)",
    total: "Total",
    store: { ios: "iPhone", android: "Android", other: "Other" },
    rule: "Your deal",
    perPaying: (a: string) => `${a} for every person who subscribes`,
    perRetained: (a: string) => `${a} for every person still subscribed in their second month`,
    percent: (p: number) => `${p}% of revenue`,
    revshare: (p: number, m: number, y: number) =>
      `${p}% of what Dulce receives from each person (after the App Store or Google Play fee and taxes): their first ${m} monthly payments${y ? ` and ${y === 1 ? "their first yearly payment" : `their first ${y} yearly payments`}` : ""}`,
    hello: (n: string) => `Hi ${n}`,
    monthsTitle: "By month",
    month: "Month",
    payments: "Payments",
    net: "Dulce receives",
    share: "Your share",
    since: (d: string) => `Code active since ${d}.`,
    howItWorks:
      "Numbers update when the App Store or Google Play confirms a subscription change. If someone starts with a free trial, they show as subscribed when the trial ends. Refunds are taken off. Downloads aren't counted: a person counts from the moment they enter your code, and only if it's their first Dulce subscription (someone who had a Dulce trial or subscription before doesn't count). Amounts are shown in euros; if you're paid in another currency, they're converted at the rate on the payment day.",
  },
} as const;

function readFragment(): { code: string; token: string } | null {
  const raw = decodeURIComponent(window.location.hash.replace(/^#/, ""));
  const dot = raw.indexOf(".");
  if (dot <= 0) return null;
  const code = raw.slice(0, dot).toUpperCase();
  const token = raw.slice(dot + 1);
  return /^[A-Z0-9]{2,20}$/.test(code) && /^[a-f0-9]{16,}$/.test(token) ? { code, token } : null;
}

function Stat({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3 border-b border-border-subtle last:border-0">
      <span className="text-label text-muted">{label}</span>
      <span className={`tabular-nums ${strong ? "text-headline font-bold text-foreground" : "text-body font-semibold text-foreground"}`}>
        {value}
      </span>
    </div>
  );
}

type StoreKey = Exclude<keyof PartnerStoreStats, "store">;

/** One figure as iPhone | Android | Total. A store column reads "—" when the
 *  relay did not send that figure per store (older relays). */
function SplitRow({
  label,
  total,
  field,
  stores,
  fmt,
  strong,
}: {
  label: string;
  total: number;
  field: StoreKey;
  stores: { ios?: PartnerStoreStats; android?: PartnerStoreStats; other?: PartnerStoreStats };
  fmt: (n: number) => string;
  strong?: boolean;
}) {
  const cell = (s?: PartnerStoreStats) => {
    const v = s?.[field];
    return typeof v === "number" ? fmt(v) : "—";
  };
  const num = `py-2.5 text-right tabular-nums ${strong ? "font-bold text-foreground" : "text-foreground"}`;
  return (
    <tr className="border-t border-border-subtle">
      <td className="py-2.5 pr-2 text-muted">{label}</td>
      <td className={num}>{cell(stores.ios)}</td>
      <td className={num}>{cell(stores.android)}</td>
      {stores.other ? <td className={num}>{cell(stores.other)}</td> : null}
      <td className={`${num} font-semibold`}>{fmt(total)}</td>
    </tr>
  );
}

function SplitHead({ ios, android, other, total }: { ios: string; android: string; other?: string; total: string }) {
  return (
    <thead>
      <tr className="text-caption text-muted">
        <th className="py-1.5 font-semibold" />
        <th className="py-1.5 text-right font-semibold">{ios}</th>
        <th className="py-1.5 text-right font-semibold">{android}</th>
        {other ? <th className="py-1.5 text-right font-semibold">{other}</th> : null}
        <th className="py-1.5 text-right font-semibold">{total}</th>
      </tr>
    </thead>
  );
}

export default function PartnerStatsPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [link, setLink] = useState<{ code: string; token: string } | null | undefined>(undefined);
  const [data, setData] = useState<PartnerStats | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "badLink" | "error">("loading");

  useEffect(() => {
    // Reading the browser-only fragment and language is this effect's purpose.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLang(navigator.language.toLowerCase().startsWith("es") ? "es" : "en");
    setLink(readFragment());
    const onHashChange = () => {
      setData(null);
      setLink(readFragment());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const load = useCallback(async (l: { code: string; token: string }) => {
    setState("loading");
    try {
      setData(await fetchPartnerStats(l.code, l.token));
      setState("ready");
    } catch (err) {
      setState(err instanceof UnauthorizedError || (err instanceof ApiError && err.status === 400) ? "badLink" : "error");
    }
  }, []);

  useEffect(() => {
    if (link === undefined) return;
    if (link === null) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState("badLink");
      return;
    }
    void load(link);
  }, [link, load]);

  const t = TEXT[lang];
  const locale = lang === "es" ? "es-ES" : "en-GB";
  const eur = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" }).format(n);
  const date = (ms: number) => new Date(ms).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" });

  let rule = "";
  if (data) {
    if (data.payout.type === "per_paying") rule = t.perPaying(eur(data.payout.amount));
    else if (data.payout.type === "per_retained") rule = t.perRetained(eur(data.payout.amount));
    else if (data.payout.type === "revshare")
      rule = t.revshare(data.payout.amount, data.payout.monthlyPayments ?? 6, data.payout.yearlyPayments ?? 1);
    else rule = t.percent(data.payout.amount);
  }
  const isPercent = data?.payout.type === "percent";
  const stores = {
    ios: data?.byStore?.find((x) => x.store === "ios"),
    android: data?.byStore?.find((x) => x.store === "android"),
    // A claim from a phone whose platform is not known yet: own column, so the
    // columns always add up to the total.
    other: data?.byStore?.find((x) => x.store === "other"),
  };
  const count = (n: number) => String(n);
  const head = <SplitHead ios={t.store.ios} android={t.store.android} other={stores.other ? t.store.other : undefined} total={t.total} />;
  const paidAmount =
    data && data.earned.amount !== null && data.owed.amount !== null ? data.earned.amount - data.owed.amount : null;

  return (
    <div className="min-h-screen bg-warm-gradient px-4 py-10">
      <div className="mx-auto w-full max-w-lg">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-label font-semibold text-muted">{data?.name ? t.hello(data.name) : t.title}</p>
            <h1 className="mt-1 font-mono text-display font-bold tracking-wider text-foreground">
              {data?.code ?? link?.code ?? "—"}
            </h1>
          </div>
          {link ? (
            <button
              type="button"
              onClick={() => void load(link)}
              disabled={state === "loading"}
              className="h-10 px-4 rounded-[var(--radius-button-sm)] border border-border-subtle bg-card text-label font-semibold text-foreground hover:bg-accent-soft disabled:opacity-50 transition-colors"
            >
              {state === "loading" ? t.loading : t.refresh}
            </button>
          ) : null}
        </div>

        {state === "badLink" || state === "error" ? (
          <div className="mt-8 rounded-[var(--radius-card)] border border-state-low/30 bg-state-low/10 p-5 text-label text-foreground">
            {state === "badLink" ? t.badLink : t.error}
          </div>
        ) : null}

        {data ? (
          <>
            {data.status !== "active" ? (
              <div className="mt-6 rounded-[var(--radius-card)] border border-state-slightly-low/30 bg-state-slightly-low/10 p-4 text-label text-foreground">
                {t.paused}
              </div>
            ) : null}

            <section className="mt-8 bg-card rounded-[var(--radius-card-lg)] border border-border-subtle p-6">
              <h2 className="text-label font-bold uppercase tracking-wider text-muted">{t.earningsTitle}</h2>
              {isPercent ? (
                <p className="py-3 text-label text-muted">{t.percentNote}</p>
              ) : (
                <table className="mt-2 w-full text-left text-label">
                  {head}
                  <tbody>
                    <SplitRow label={t.owed} total={data.owed.amount ?? 0} field="owed" stores={stores} fmt={eur} strong />
                    <SplitRow label={t.earned} total={data.earned.amount ?? 0} field="share" stores={stores} fmt={eur} />
                  </tbody>
                </table>
              )}
              <div className="mt-2">
                {isPercent ? null : <Stat label={t.paid} value={eur(paidAmount ?? 0)} />}
                <Stat label={t.lastPaid} value={data.paidThrough ? date(data.paidThrough) : t.never} />
              </div>
            </section>

            <section className="mt-4 bg-card rounded-[var(--radius-card-lg)] border border-border-subtle p-6">
              <h2 className="text-label font-bold uppercase tracking-wider text-muted">{t.funnelTitle}</h2>
              <table className="mt-2 w-full text-left text-label">
                {head}
                <tbody>
                  <SplitRow label={t.claims} total={data.stats.claims} field="claims" stores={stores} fmt={count} />
                  <SplitRow label={t.trials} total={data.stats.trials} field="trials" stores={stores} fmt={count} />
                  <SplitRow label={t.paying} total={data.stats.paying} field="paying" stores={stores} fmt={count} strong />
                  <SplitRow label={t.retained} total={data.stats.retained} field="retained" stores={stores} fmt={count} />
                  <SplitRow label={t.cancelled} total={data.stats.cancelled} field="cancelled" stores={stores} fmt={count} />
                  {data.stats.renewals !== undefined ? (
                    <SplitRow label={t.renewals} total={data.stats.renewals} field="renewals" stores={stores} fmt={count} />
                  ) : null}
                  {data.stats.refunds !== undefined ? (
                    <SplitRow label={t.refunds} total={data.stats.refunds} field="refunds" stores={stores} fmt={count} />
                  ) : null}
                </tbody>
              </table>
            </section>

            {data.revenue ? (
              <section className="mt-4 bg-card rounded-[var(--radius-card-lg)] border border-border-subtle p-6">
                <h2 className="text-label font-bold uppercase tracking-wider text-muted">{t.revenueTitle}</h2>
                <table className="mt-2 w-full text-left text-label">
                  {head}
                  <tbody>
                    <SplitRow label={t.gross} total={data.revenue.grossEur} field="grossEur" stores={stores} fmt={eur} />
                    <SplitRow label={t.netTotal} total={data.revenue.netEur} field="netEur" stores={stores} fmt={eur} />
                    <SplitRow label={t.payments} total={data.revenue.payments} field="payments" stores={stores} fmt={count} />
                  </tbody>
                </table>
              </section>
            ) : null}

            {data.months && data.months.length ? (
              <section className="mt-4 bg-card rounded-[var(--radius-card-lg)] border border-border-subtle p-6">
                <h2 className="text-label font-bold uppercase tracking-wider text-muted">{t.monthsTitle}</h2>
                <table className="mt-2 w-full text-left text-label">
                  <thead>
                    <tr className="text-caption text-muted">
                      <th className="py-1.5 font-semibold">{t.month}</th>
                      <th className="py-1.5 text-right font-semibold">{t.payments}</th>
                      {data.payout.type === "revshare" ? (
                        <th className="py-1.5 text-right font-semibold">{t.net}</th>
                      ) : null}
                      <th className="py-1.5 text-right font-semibold">{t.share}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...data.months].reverse().map((m) => (
                      <tr key={m.month} className="border-t border-border-subtle">
                        <td className="py-2 text-foreground">
                          {new Date(`${m.month}-01T00:00:00Z`).toLocaleDateString(locale, { month: "long", year: "numeric", timeZone: "UTC" })}
                        </td>
                        <td className="py-2 text-right tabular-nums text-foreground">{m.payments}</td>
                        {data.payout.type === "revshare" ? (
                          <td className="py-2 text-right tabular-nums text-muted">{eur(m.netEur ?? 0)}</td>
                        ) : null}
                        <td className="py-2 text-right font-semibold tabular-nums text-foreground">{eur(m.share)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ) : null}

            <section className="mt-4 bg-card rounded-[var(--radius-card-lg)] border border-border-subtle p-6">
              <h2 className="text-label font-bold uppercase tracking-wider text-muted">{t.rule}</h2>
              <p className="mt-2 text-body font-semibold text-foreground">{rule}</p>
              <p className="mt-1 text-label text-muted">{t.since(date(data.createdAt))}</p>
            </section>

            <p className="mt-6 text-caption text-muted">{t.howItWorks}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
