import { describe, expect, it } from 'vitest';
import { COLORS, badgeOf, formatDelta, formatValue, freshnessOf, oldAfterMs, viewOf, zoneOf } from '../src/lib/display';
import type { Stored } from '../src/lib/display';
import type { Latest } from '../src/lib/relay';

const MIN = 60_000;
const NOW = 1_800_000_000_000;

function active(latest: Partial<NonNullable<Latest['latest']>> = {}, extra: Partial<Latest> = {}): Latest {
  return {
    status: 'active',
    unit: 'mgdl',
    zoneLow: 70,
    zoneHigh: 180,
    latest: { valueMgdl: 123, trend: 'flat', timestamp: 0, ageSec: 60, intervalSec: 60, ...latest },
    ...extra,
  };
}

describe('values', () => {
  it('mg/dL is a whole number', () => {
    expect(formatValue(123.4, 'mgdl', 'en')).toBe('123');
  });
  it('mmol/L divides by 18 with one decimal and the locale separator', () => {
    expect(formatValue(101, 'mmoll', 'en')).toBe('5.6');
    expect(formatValue(101, 'mmoll', 'de')).toBe('5,6');
    expect(formatValue(184, 'mmoll', 'en')).toBe('10.2');
  });
  it('deltas', () => {
    expect(formatDelta(11, 'mgdl', 'en')).toBe('+11');
    expect(formatDelta(-3, 'mgdl', 'en')).toBe('−3');
    expect(formatDelta(0.2, 'mgdl', 'en')).toBe('±0');
    expect(formatDelta(11, 'mmoll', 'en')).toBe('+0.6');
    expect(formatDelta(-4, 'mmoll', 'fr')).toBe('−0,2');
    expect(formatDelta(0.5, 'mmoll', 'en')).toBe('±0');
  });
});

describe('zones', () => {
  it('fixed 70 / 180: below 70 low, above 180 high', () => {
    expect(zoneOf(69)).toBe('low');
    expect(zoneOf(70)).toBe('range');
    expect(zoneOf(180)).toBe('range');
    expect(zoneOf(181)).toBe('high');
  });
});

describe('old readings', () => {
  it('2 × interval + 4 min, like the app; no interval = a 1-minute source', () => {
    expect(oldAfterMs(60)).toBe(6 * MIN);
    expect(oldAfterMs(300)).toBe(14 * MIN);
    expect(oldAfterMs(undefined)).toBe(6 * MIN);
    expect(oldAfterMs(0)).toBe(6 * MIN);
  });

  // What the relay sends per source (dulce-relay intervalSecFor: only > 60 s).
  it.each([
    ['LibreLinkUp (1 min, no intervalSec)', undefined, 6],
    ['Nightscout 1 min (no intervalSec)', undefined, 6],
    ['Dexcom Share (5 min)', 300, 14],
    ['CareLink (5 min)', 300, 14],
    ['Nightscout 5 min', 300, 14],
  ] as const)('%s: fresh just before %i min, old just after', (_name, intervalSec, minutes) => {
    // A reading 0 s old when fetched; looked at `minutes` later (± 1 s).
    const s: Stored = { token: 't', last: { fetchedAt: NOW, body: active({ ageSec: 0, intervalSec }) } };
    expect(viewOf(s, NOW + minutes * MIN - 1000)).toMatchObject({ kind: 'reading', old: false });
    expect(viewOf(s, NOW + minutes * MIN + 1000)).toMatchObject({ kind: 'reading', old: true });
  });
});

describe('freshness (app Home card: aging, stale, then the 15 min gap)', () => {
  const at = (min: number, sec: number | undefined) => freshnessOf(min * MIN, sec);
  it('1-minute source: aging 3, stale 6, no data after 15 min', () => {
    expect([at(2.9, undefined), at(3, undefined), at(5.9, undefined), at(6, undefined), at(15, undefined), at(15.1, undefined)]).toEqual([
      'fresh', 'aging', 'aging', 'stale', 'stale', 'none',
    ]);
  });
  it('5-minute source: aging 7, stale 14, no data after 15 min (a 10 min old Dexcom reading is only aging)', () => {
    expect([at(6.9, 300), at(7, 300), at(10, 300), at(13.9, 300), at(14, 300), at(15, 300), at(15.1, 300)]).toEqual([
      'fresh', 'aging', 'aging', 'aging', 'stale', 'stale', 'none',
    ]);
  });
  it('a 10-minute source: aging from 12 min, stale only from 24 min, which is already past the gap rule', () => {
    expect([at(11.9, 600), at(12, 600), at(14, 600), at(24, 600)]).toEqual(['fresh', 'aging', 'aging', 'none']);
  });
  it('the owner case: Libre, reading 10 min old = stale (grey, no arrow), badge grey', () => {
    const s: Stored = { token: 't', last: { fetchedAt: NOW - 10 * MIN, body: active({ ageSec: 0, valueMgdl: 112, deltaMgdl: 2 }) } };
    const v = viewOf(s, NOW);
    expect(v).toMatchObject({ kind: 'reading', freshness: 'stale', old: true });
    expect(badgeOf(v, 'en')).toMatchObject({ text: '112', color: COLORS.old });
  });
  it('no data: badge shows dashes', () => {
    const s: Stored = { token: 't', last: { fetchedAt: NOW - 20 * MIN, body: active({ ageSec: 0 }) } };
    expect(badgeOf(viewOf(s, NOW), 'en')).toMatchObject({ text: '--', color: COLORS.old });
  });
});

describe('viewOf', () => {
  it('no token: unlinked', () => {
    expect(viewOf({}, NOW).kind).toBe('unlinked');
  });

  it('a shown code, then expired', () => {
    const s: Stored = { token: 't', pending: { code: 'ABCDEF', qr: [], url: '', expiresAt: NOW + MIN } };
    expect(viewOf(s, NOW)).toMatchObject({ kind: 'pending', expired: false });
    expect(viewOf(s, NOW + 2 * MIN)).toMatchObject({ kind: 'pending', expired: true });
  });

  it('a reading: age from the fetch time, not the computer clock vs the sensor', () => {
    const s: Stored = { token: 't', last: { fetchedAt: NOW - 2 * MIN, body: active({ ageSec: 60 }) } };
    const v = viewOf(s, NOW);
    expect(v).toMatchObject({ kind: 'reading', valueMgdl: 123, zone: 'range', old: false, offline: false });
    if (v.kind === 'reading') expect(v.ageMs).toBe(3 * MIN);
  });

  it('goes old (grey) past the threshold', () => {
    const s: Stored = { token: 't', last: { fetchedAt: NOW - 6 * MIN, body: active({ ageSec: 60 }) } };
    expect(viewOf(s, NOW)).toMatchObject({ kind: 'reading', old: true });
  });

  it('offline when the last fetch failed after the last good one', () => {
    const s: Stored = {
      token: 't',
      last: { fetchedAt: NOW - 2 * MIN, body: active() },
      lastError: { at: NOW - MIN, reason: 'network' },
    };
    expect(viewOf(s, NOW)).toMatchObject({ kind: 'reading', offline: true });
  });

  it('Pro ended, signed out, no reading yet', () => {
    const base = { token: 't' };
    expect(viewOf({ ...base, last: { fetchedAt: NOW, body: { status: 'pro_required' } } }, NOW).kind).toBe('pro_required');
    expect(viewOf({ ...base, last: { fetchedAt: NOW, body: { status: 'signed_out' } } }, NOW).kind).toBe('signed_out');
    expect(viewOf({ ...base, last: { fetchedAt: NOW, body: { status: 'active', latest: null } } }, NOW).kind).toBe('waiting');
  });

  it('once linked, an old pending code no longer shows', () => {
    const s: Stored = {
      token: 't',
      pending: { code: 'ABCDEF', qr: [], url: '', expiresAt: NOW + MIN },
      last: { fetchedAt: NOW, body: active() },
    };
    expect(viewOf(s, NOW).kind).toBe('reading');
  });
});

describe('badge', () => {
  const reading = (valueMgdl: number, unit: 'mgdl' | 'mmoll' = 'mgdl', fetchedAgoMin = 0) =>
    viewOf({ token: 't', last: { fetchedAt: NOW - fetchedAgoMin * MIN, body: active({ valueMgdl, ageSec: 0 }, { unit }) } }, NOW);

  it('value and zone colour', () => {
    expect(badgeOf(reading(123), 'en')).toMatchObject({ text: '123', color: COLORS.range });
    expect(badgeOf(reading(60), 'en')).toMatchObject({ text: '60', color: COLORS.low });
    expect(badgeOf(reading(250), 'en')).toMatchObject({ text: '250', color: COLORS.high });
  });
  it('mmol/L fits (4 characters at most)', () => {
    expect(badgeOf(reading(184, 'mmoll'), 'en').text).toBe('10.2');
    expect(badgeOf(reading(400, 'mmoll'), 'en').text.length).toBeLessThanOrEqual(4);
  });
  it('grey when old', () => {
    expect(badgeOf(reading(123, 'mgdl', 30), 'en').color).toBe(COLORS.old);
  });
  it('empty without a reading', () => {
    expect(badgeOf({ kind: 'unlinked' }, 'en').text).toBe('');
  });
});
