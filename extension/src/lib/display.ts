/**
 * What to show, worked out from what is stored. Pure functions only, so the
 * badge, the tooltip and the popup all say the same thing and the rules are
 * unit-tested (test/display.test.ts).
 */

import { CHART_GAP_MS } from './chartGaps';
import type { Latest, Trend, Unit } from './relay';

/** Fixed zones, like the phone, Apple Watch, Wear OS and Garmin. The relay
 *  sends them (zoneLow / zoneHigh); these are the fallback. */
export const ZONE_LOW = 70;
export const ZONE_HIGH = 180;

export type Zone = 'low' | 'range' | 'high';

export const COLORS = {
  low: '#e8262b',
  range: '#66c45b',
  high: '#f5a524',
  old: '#8a8580',
} as const;

/** Badge text colour that stays readable on each badge colour. */
export const BADGE_TEXT = {
  low: '#ffffff',
  range: '#10210d',
  high: '#2a1a00',
  old: '#ffffff',
} as const;

export const TREND_ARROWS: Record<Trend, string> = {
  up: '↑',
  up_slow: '↗',
  flat: '→',
  down_slow: '↘',
  down: '↓',
};

export interface Stored {
  /** Secret link token. Only on this computer (chrome.storage.local). */
  token?: string;
  /** The code shown while waiting for the phone to claim it. */
  pending?: { code: string; expiresAt: number; qr: string[]; url: string };
  /** The last good answer from the relay, with the local time it arrived
   *  (without `graph`: that is kept apart, below). */
  last?: { fetchedAt: number; body: Latest };
  /** The last chart, fetched only while the popup is open. `endAt` = local
   *  time of its newest slot. Kept across the background's cheaper fetches. */
  graph?: { values: number[]; stepSec: number; endAt: number; hours: number };
  /** The last failed fetch (newer than `last` = we're showing old data). */
  lastError?: { at: number; reason: string } | null;
  /** The person picked in the popup (followers can see several). */
  pid?: string;
  /** Chart length picked in the popup. */
  hours?: 3 | 6 | 12;
  /** Don't ask the relay before this (only for non-active states). */
  nextAt?: number;
}

export type View =
  | { kind: 'unlinked' }
  | { kind: 'pending'; code: string; qr: string[]; expiresAt: number; expired: boolean }
  | { kind: 'pro_required' }
  | { kind: 'signed_out' }
  | { kind: 'waiting'; offline: boolean }
  | {
      kind: 'reading';
      valueMgdl: number;
      unit: Unit;
      trend: Trend;
      deltaMgdl: number | null;
      /** Local time of the reading (fetch time − age, so the computer's clock doesn't matter). */
      readingAt: number;
      ageMs: number;
      /** Stale or no data: grey, no trend arrow or change ("No new data"). */
      old: boolean;
      /** fresh; aging = overdue, shown with its age in amber; stale = grey, "No
       *  new data"; none = older than the app's one gap rule (15 min) and
       *  stale: no number at all, only the last value in the text. */
      freshness: Freshness;
      zone: Zone;
      offline: boolean;
    };

/** The relay sends `intervalSec` only for sources slower than a minute
 *  (dulce-relay `intervalSecFor`): none = a 1-minute source (LibreLinkUp,
 *  1-minute Nightscout), as everywhere else in Dulce. */
export const DEFAULT_INTERVAL_SEC = 60;

/** Grey after 2 × the sensor's interval + 4 min, like the app's Home card and
 *  widgets (CgmCadence): 6 min for a 1-minute source (Libre, the default when
 *  the relay sends no interval), 14 min for a 5-minute one (Dexcom, CareLink,
 *  5-minute Nightscout). */
export function oldAfterMs(intervalSec: number | undefined): number {
  const sec = intervalSec && intervalSec > 0 ? intervalSec : DEFAULT_INTERVAL_SEC;
  return 2 * sec * 1000 + 4 * 60_000;
}

export type Freshness = 'fresh' | 'aging' | 'stale' | 'none';

/** Aging after interval + 2 min (the age takes the place of "now" in amber). */
export function agingAfterMs(intervalSec: number | undefined): number {
  const sec = intervalSec && intervalSec > 0 ? intervalSec : DEFAULT_INTERVAL_SEC;
  return sec * 1000 + 2 * 60_000;
}

/** Same rules as the app's Home card (periodSec in `(tabs)/index.tsx`):
 *  aging at period + 120 s, stale at 2 × period + 240 s. Beyond that, older
 *  than the app's one chart gap rule (> 15 min, chartGaps.ts) = no data. The
 *  period is the relay's `intervalSec` (absent = 1 minute); the graph can't
 *  tell (it is always 5-minute slots). 1-minute source: 3 / 6 / 15 min;
 *  5-minute source: 7 / 14 / 15 min. */
export function freshnessOf(ageMs: number, intervalSec: number | undefined): Freshness {
  if (ageMs < oldAfterMs(intervalSec)) return ageMs >= agingAfterMs(intervalSec) ? 'aging' : 'fresh';
  return ageMs > CHART_GAP_MS ? 'none' : 'stale';
}

export function zoneOf(mgdl: number, low = ZONE_LOW, high = ZONE_HIGH): Zone {
  if (mgdl < low) return 'low';
  if (mgdl > high) return 'high';
  return 'range';
}

function decimalSeparator(locale: string): string {
  try {
    return new Intl.NumberFormat(locale).formatToParts(1.5).find((p) => p.type === 'decimal')?.value ?? '.';
  } catch {
    return '.';
  }
}

/** "123" in mg/dL; "5.6" / "5,6" in mmol/L (÷ 18, one decimal, like the app). */
export function formatValue(mgdl: number, unit: Unit, locale: string): string {
  if (unit === 'mmoll') {
    const fixed = (mgdl / 18).toFixed(1);
    const sep = decimalSeparator(locale);
    return sep === '.' ? fixed : fixed.replace('.', sep);
  }
  return String(Math.round(mgdl));
}

/** "+11" / "−3" / "±0"; "+0.6" / "−0.2" in mmol/L (like the app's formatDelta). */
export function formatDelta(deltaMgdl: number, unit: Unit, locale: string): string {
  const v = unit === 'mmoll' ? deltaMgdl / 18 : deltaMgdl;
  if (Math.abs(v) < (unit === 'mmoll' ? 0.05 : 0.5)) return '±0';
  const sign = v > 0 ? '+' : '−';
  return sign + formatValue(Math.abs(deltaMgdl), unit, locale);
}

export function unitLabel(unit: Unit): string {
  return unit === 'mmoll' ? 'mmol/L' : 'mg/dL';
}

export function viewOf(s: Stored, now: number): View {
  if (!s.token) return { kind: 'unlinked' };
  const body = s.last?.body;
  if (s.pending && body?.status !== 'active') {
    return { kind: 'pending', code: s.pending.code, qr: s.pending.qr, expiresAt: s.pending.expiresAt, expired: now >= s.pending.expiresAt };
  }
  if (!body || !s.last) return { kind: 'waiting', offline: !!s.lastError };
  const offline = !!s.lastError && s.lastError.at > s.last.fetchedAt;
  if (body.status === 'pro_required') return { kind: 'pro_required' };
  if (body.status === 'signed_out') return { kind: 'signed_out' };
  const l = body.latest;
  if (body.status !== 'active' || !l) return { kind: 'waiting', offline };
  const readingAt = s.last.fetchedAt - l.ageSec * 1000;
  const ageMs = Math.max(0, now - readingAt);
  const freshness = freshnessOf(ageMs, l.intervalSec);
  return {
    kind: 'reading',
    valueMgdl: l.valueMgdl,
    unit: body.unit ?? 'mgdl',
    trend: l.trend,
    deltaMgdl: typeof l.deltaMgdl === 'number' ? l.deltaMgdl : null,
    readingAt,
    ageMs,
    old: freshness === 'stale' || freshness === 'none',
    freshness,
    zone: zoneOf(l.valueMgdl, body.zoneLow, body.zoneHigh),
    offline,
  };
}

export interface Badge {
  text: string;
  color: string;
  textColor: string;
}

/** Toolbar badge: the value only (the badge fits about 4 characters). */
export function badgeOf(v: View, locale: string): Badge {
  if (v.kind !== 'reading') return { text: '', color: COLORS.old, textColor: BADGE_TEXT.old };
  if (v.freshness === 'none') return { text: '--', color: COLORS.old, textColor: BADGE_TEXT.old };
  const key = v.old ? 'old' : v.zone;
  return { text: formatValue(v.valueMgdl, v.unit, locale), color: COLORS[key], textColor: BADGE_TEXT[key] };
}

/** Whole minutes since the reading, for "3 min ago". */
export function ageMinutes(ageMs: number): number {
  return Math.max(0, Math.floor(ageMs / 60_000));
}
