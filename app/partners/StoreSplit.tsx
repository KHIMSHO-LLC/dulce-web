/**
 * Every figure of one referral code as iPhone | Android | Total (admin side).
 * The relay splits by store (App Store = iPhone, Google Play = Android); the
 * store rows add up to the totals. "Other" (no store known, e.g. a claim from a
 * device that never registered) only shows when it holds something.
 */

import type { PartnerStoreStats, RefCode } from "./api";
import { eur } from "./format";

type Field = Exclude<keyof PartnerStoreStats, "store">;

interface Row {
  label: string;
  field: Field;
  total: number | null;
  money?: boolean;
  strong?: boolean;
}

export function storeRow(c: RefCode, store: PartnerStoreStats["store"]): PartnerStoreStats | undefined {
  return c.byStore?.find((s) => s.store === store);
}

/** "iPhone 3 · Android 1" for a KPI hint; empty when the relay sent no split. */
export function splitHint(codes: RefCode[], field: Field, money = false): string {
  if (!codes.some((c) => c.byStore?.length)) return "";
  let ios = 0;
  let android = 0;
  for (const c of codes) {
    ios += Number(storeRow(c, "ios")?.[field] ?? 0);
    android += Number(storeRow(c, "android")?.[field] ?? 0);
  }
  const f = (n: number) => (money ? eur(n) : String(n));
  return `iPhone ${f(ios)} · Android ${f(android)}`;
}

export function StoreSplitTable({ c }: { c: RefCode }) {
  if (!c.byStore?.length) {
    return <p className="mt-3 text-caption text-muted">iPhone / Android split: the relay has not sent it yet.</p>;
  }
  const other = storeRow(c, "other");
  const cols: PartnerStoreStats["store"][] = other ? ["ios", "android", "other"] : ["ios", "android"];
  const name = { ios: "iPhone", android: "Android", other: "Other" } as const;
  const rows: Row[] = [
    { label: "Entered code", field: "claims", total: c.stats.claims },
    { label: "Started trial", field: "trials", total: c.stats.trials },
    { label: "Paying", field: "paying", total: c.stats.paying, strong: true },
    { label: "Paid 2nd time", field: "retained", total: c.stats.retained },
    { label: "Cancelled", field: "cancelled", total: c.stats.cancelled },
    { label: "Payments", field: "payments", total: c.revenue?.payments ?? null },
    { label: "Renewals", field: "renewals", total: c.stats.renewals ?? null },
    { label: "Refunds", field: "refunds", total: c.stats.refunds ?? null },
    { label: "Paid (gross)", field: "grossEur", total: c.revenue?.grossEur ?? null, money: true },
    { label: "Dulce received (net)", field: "netEur", total: c.revenue?.netEur ?? null, money: true },
    { label: "Partner earned", field: "share", total: c.earned?.amount ?? null, money: true, strong: true },
    { label: "Owed now", field: "owed", total: c.owed.amount, money: true },
  ];
  const fmt = (v: unknown, money?: boolean) => (typeof v === "number" ? (money ? eur(v) : String(v)) : "—");
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[420px] text-left text-label">
        <thead>
          <tr className="text-caption text-muted">
            <th className="py-1.5 font-semibold">iPhone / Android</th>
            {cols.map((k) => (
              <th key={k} className="py-1.5 text-right font-semibold">{name[k]}</th>
            ))}
            <th className="py-1.5 text-right font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.field} className="border-t border-border-subtle">
              <td className="py-1.5 pr-2 text-muted">{r.label}</td>
              {cols.map((k) => (
                <td key={k} className={`py-1.5 text-right tabular-nums text-foreground ${r.strong ? "font-bold" : ""}`}>
                  {fmt(storeRow(c, k)?.[r.field], r.money)}
                </td>
              ))}
              <td className="py-1.5 text-right font-semibold tabular-nums text-foreground">{fmt(r.total, r.money)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
