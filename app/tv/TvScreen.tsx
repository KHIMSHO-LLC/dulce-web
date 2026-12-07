"use client";

/**
 * dulceglucosa.com/tv: the glucose reading on a TV's own browser (Android TV,
 * Samsung, LG, Fire TV, any big screen), linked to the phone with a code like
 * the Chrome extension (relay kind 'browser'; the phone claims it in Settings ›
 * Chrome on a computer). No store app, nothing to install.
 *
 * The rules are the extension's own pure files (extension/src/lib: relay
 * calls, what to show, staleness by the source's cadence, chart), so every
 * Dulce screen agrees. Only the TV parts live here: big layout, polling while
 * open, alarm sound for the phone's low / high alert limits, wake lock.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { RELAY_URL } from "@/lib/relay";
import { fetchLatest, pairStart, unlinkSelf } from "@/extension/src/lib/relay";
import { applyLatest, applyPair, latestRequest } from "@/extension/src/lib/sync";
import {
  COLORS,
  TREND_ARROWS,
  ageMinutes,
  formatDelta,
  formatValue,
  unitLabel,
  viewOf,
  type Stored,
  type View,
} from "@/extension/src/lib/display";
import { chartSvg, qrSvg } from "@/extension/src/lib/chart";
import { helpHref, pickLang, textsFor, type Texts } from "./tvText";
import { alarmOf, type Alarm } from "./tvAlarm";

const STORE_KEY = "dulce-tv";
/** While linked: ask once a minute (a paid phone's reading is ≤ 1 min old at the relay). */
const ACTIVE_POLL_MS = 60_000;
/** While the code is on screen: often, so the TV switches as soon as the phone claims it. */
const PENDING_POLL_MS = 4_000;
/** The chart is 5-minute slots: a fresh one every 5 minutes is enough. */
const GRAPH_EVERY_MS = 5 * 60_000;
const SILENCE_MS = 30 * 60_000;
const HOURS = [3, 6, 12] as const;

// Older TV browsers lack AbortSignal.timeout (used by the relay calls).
if (typeof AbortSignal !== "undefined" && !("timeout" in AbortSignal)) {
  (AbortSignal as unknown as { timeout: (ms: number) => AbortSignal }).timeout = (ms: number) => {
    const c = new AbortController();
    setTimeout(() => c.abort(), ms);
    return c.signal;
  };
}

function load(): Stored {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || "{}") as Stored;
  } catch {
    return {};
  }
}
function save(s: Stored) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(s));
  } catch {
    /* private mode: works until reload */
  }
}

/** Short beeps through Web Audio (needs one button press first: autoplay rules). */
function useBeeper() {
  const ctx = useRef<AudioContext | null>(null);
  const [on, setOn] = useState(false);
  const enable = useCallback(() => {
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx.current = ctx.current ?? new AC();
      void ctx.current.resume();
      setOn(true);
    } catch {
      setOn(false);
    }
  }, []);
  const beep = useCallback((count: number, freq: number) => {
    const c = ctx.current;
    if (!c) return;
    for (let i = 0; i < count; i++) {
      const t = c.currentTime + i * 0.35;
      const o = c.createOscillator();
      const g = c.createGain();
      o.frequency.value = freq;
      o.type = "sine";
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.6, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      o.connect(g).connect(c.destination);
      o.start(t);
      o.stop(t + 0.3);
    }
  }, []);
  return { on, enable, beep };
}

function ageText(T: Texts, ageMs: number): string {
  const m = ageMinutes(ageMs);
  if (m < 1) return T.t("ageNow");
  if (m < 60) return T.t("ageMinutes", String(m));
  return T.t("ageHours", String(Math.floor(m / 60)));
}

export default function TvScreen() {
  // Client-only (TvClient loads this with ssr: false): storage and language are here at once.
  const [s, setS] = useState<Stored | null>(() => load());
  const [now, setNow] = useState(() => Date.now());
  const [T] = useState<Texts>(() => textsFor(pickLang(navigator.language)));
  const [silencedUntil, setSilencedUntil] = useState(0);
  const [confirmUnlink, setConfirmUnlink] = useState(false);
  const [pairError, setPairError] = useState(false);
  const sRef = useRef<Stored>(s ?? {});
  const lastGraphAt = useRef(0);
  const busy = useRef(false);
  /** Goes up whenever the link changes (new code, unlink): an answer for an
   *  older link is dropped, so a poll that was on its way never asks for a
   *  second code or overwrites the new link. */
  const epoch = useRef(0);
  const gettingCode = useRef(false);
  const { on: soundOn, enable: enableSound, beep } = useBeeper();

  const commit = useCallback((next: Stored) => {
    sRef.current = next;
    save(next);
    setS(next);
  }, []);

  const getCode = useCallback(async () => {
    if (gettingCode.current) return;
    gettingCode.current = true;
    const e = ++epoch.current;
    const r = await pairStart(RELAY_URL).finally(() => {
      gettingCode.current = false;
    });
    if (e !== epoch.current) return;
    const ch = applyPair(r, Date.now());
    if (!ch || ch.clear) {
      setPairError(true);
      return;
    }
    setPairError(false);
    lastGraphAt.current = 0;
    commit({ hours: sRef.current.hours, ...ch.patch });
  }, [commit]);

  const poll = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      const cur = sRef.current;
      const t = Date.now();
      if (!cur.token || (cur.pending && t >= cur.pending.expiresAt && cur.last?.body.status !== "active")) {
        // No link yet, or the code ran out unclaimed: a fresh code, by itself (nobody may be at the TV).
        await getCode();
        return;
      }
      const withGraph = !cur.pending && t - lastGraphAt.current >= GRAPH_EVERY_MS;
      const req = latestRequest({ ...cur, hours: cur.hours ?? 3 }, t, withGraph);
      if (!req) return;
      const e = epoch.current;
      const r = await fetchLatest(RELAY_URL, req);
      if (e !== epoch.current || sRef.current.token !== cur.token) return;
      const ch = applyLatest(sRef.current, r, Date.now());
      if (ch.clear) {
        // Removed on the phone: show a new code.
        commit({ hours: sRef.current.hours });
        await getCode();
        return;
      }
      if (withGraph && r.kind === "ok" && r.body.graph) lastGraphAt.current = t;
      commit({ ...sRef.current, ...ch.patch });
    } finally {
      busy.current = false;
    }
  }, [commit, getCode]);

  // Polling: fast while the code shows, once a minute when linked.
  const pending = !!s?.pending;
  const linked = !!s?.token;
  useEffect(() => {
    if (!s) return;
    void poll();
    const id = setInterval(() => void poll(), pending || !linked ? PENDING_POLL_MS : ACTIVE_POLL_MS);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, linked, s === null, poll]);

  // Clock + ages.
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 10_000);
    return () => clearInterval(id);
  }, []);

  // Keep the screen on where the browser allows it.
  useEffect(() => {
    let lock: { release: () => Promise<void> } | null = null;
    const ask = async () => {
      try {
        const wl = (navigator as unknown as { wakeLock?: { request: (k: "screen") => Promise<{ release: () => Promise<void> }> } }).wakeLock;
        if (wl && document.visibilityState === "visible") lock = await wl.request("screen");
      } catch {
        /* not allowed here */
      }
    };
    void ask();
    const onVis = () => {
      if (document.visibilityState === "visible") {
        void ask();
        void poll();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      void lock?.release().catch(() => {});
    };
  }, [poll]);

  const view: View | null = s ? viewOf(s, now) : null;
  const body = s?.last?.body;
  const alarm: Alarm = view ? alarmOf(view, body) : null;
  const silenced = now < silencedUntil;

  // Alarm sound: low every 5 s (3 beeps), high every 30 s (1 beep), until silenced.
  useEffect(() => {
    if (!alarm || !soundOn || Date.now() < silencedUntil) return;
    const play = () => (alarm === "low" ? beep(3, 880) : beep(1, 660));
    play();
    const id = setInterval(play, alarm === "low" ? 5_000 : 30_000);
    return () => clearInterval(id);
  }, [alarm, soundOn, silencedUntil, beep]);

  const setHours = (h: 3 | 6 | 12) => {
    lastGraphAt.current = 0;
    commit({ ...sRef.current, hours: h });
    void poll();
  };
  const nextPerson = () => {
    const people = body?.people ?? [];
    if (people.length < 2) return;
    const i = people.findIndex((p) => p.pid === (sRef.current.pid ?? body?.pid));
    const next = people[(i + 1) % people.length]!;
    lastGraphAt.current = 0;
    commit({ ...sRef.current, pid: next.pid, last: undefined, graph: undefined });
    void poll();
  };
  const unlink = async () => {
    if (!confirmUnlink) {
      setConfirmUnlink(true);
      setTimeout(() => setConfirmUnlink(false), 5_000);
      return;
    }
    setConfirmUnlink(false);
    // Forget it here first (no poll uses the old token after this), then tell
    // the relay so the phone keeps no dead entry, then show a new code.
    epoch.current++;
    const token = sRef.current.token;
    commit({ hours: sRef.current.hours });
    if (token) await unlinkSelf(RELAY_URL, token);
    if (!sRef.current.token) await getCode();
  };
  const fullscreen = () => {
    const el = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (el.requestFullscreen) void el.requestFullscreen().catch(() => {});
    else el.webkitRequestFullscreen?.();
  };

  if (!s || !view) return <main className="tv-root" />;

  const clock = new Intl.DateTimeFormat(T.lang.replace("_", "-"), { hour: "numeric", minute: "2-digit" }).format(now);

  return (
    <main className={`tv-root${alarm && !silenced ? ` tv-alarm tv-alarm-${alarm}` : ""}`}>
      <header className="tv-top">
        <span className="tv-brand">Dulce</span>
        {body?.name ? <span className="tv-name">{body.name}</span> : null}
        <span className="tv-clock">{clock}</span>
      </header>

      {view.kind === "unlinked" || view.kind === "pending" ? (
        <section className="tv-link">
          <div className="tv-link-text">
            <h1>{T.tv("linkTv")}</h1>
            <ol>
              <li>{T.t("linkStep1")}</li>
              <li>{T.t("linkStep2")}</li>
            </ol>
            {view.kind === "pending" ? <div className="tv-code">{view.code.slice(0, 3)} {view.code.slice(3)}</div> : null}
            {pairError ? <p className="tv-muted">{T.t("cantReach")}</p> : view.kind === "unlinked" ? <p className="tv-muted">{T.t("gettingCode")}</p> : null}
            {view.kind === "pending" ? (
              <p className="tv-muted">{T.t("codeExpiresIn", String(Math.max(1, Math.round((view.expiresAt - now) / 60_000))))}</p>
            ) : null}
            <p className="tv-muted">{T.t("linkNeedsPro")}</p>
          </div>
          {view.kind === "pending" && view.qr.length ? (
            <div className="tv-qr" dangerouslySetInnerHTML={{ __html: qrSvg(view.qr, 320) }} />
          ) : null}
        </section>
      ) : view.kind === "reading" ? (
        <Reading T={T} view={view} s={s} alarm={silenced ? null : alarm} />
      ) : (
        <section className="tv-state">
          <h1>
            {view.kind === "pro_required" ? T.t("proRequiredTitle") : view.kind === "signed_out" ? T.t("signedOutTitle") : T.t("waitingTitle")}
          </h1>
          <p className="tv-muted">
            {view.kind === "pro_required" ? T.t("proRequiredText") : view.kind === "signed_out" ? T.t("signedOutText") : view.offline ? T.t("cantReach") : T.t("waitingText")}
          </p>
        </section>
      )}

      <footer className="tv-bar">
        {alarm && soundOn && !silenced ? (
          <button className="tv-btn tv-btn-strong" onClick={() => setSilencedUntil(Date.now() + SILENCE_MS)}>
            {T.tv("silence")}
          </button>
        ) : null}
        {linked && !pending ? (
          <button className={`tv-btn${soundOn ? " tv-btn-on" : ""}`} onClick={enableSound} aria-pressed={soundOn}>
            {soundOn ? `🔔 ${T.tv("soundIsOn")}` : `🔕 ${T.tv("soundTurnOn")}`}
          </button>
        ) : null}
        {view.kind === "reading"
          ? HOURS.map((h) => (
              <button key={h} className={`tv-btn${(s.hours ?? 3) === h ? " tv-btn-on" : ""}`} onClick={() => setHours(h)}>
                {T.t("chartHours", String(h))}
              </button>
            ))
          : null}
        {(body?.people?.length ?? 0) > 1 ? (
          <button className="tv-btn" onClick={nextPerson}>
            {T.tv("person")}: {body?.name ?? T.t("me")}
          </button>
        ) : null}
        <button className="tv-btn" onClick={fullscreen}>
          {T.tv("fullscreen")}
        </button>
        {linked && !pending ? (
          <button className="tv-btn" onClick={() => void unlink()}>
            {confirmUnlink ? T.tv("pressAgain") : T.tv("unlinkTv")}
          </button>
        ) : null}
        <a className="tv-btn" href={helpHref(T.lang)} target="_blank" rel="noopener">
          {T.tv("howItWorks")}
        </a>
        <span className="tv-note">{T.tv("tvNote")}</span>
      </footer>
    </main>
  );
}

function Reading({ T, view, s, alarm }: { T: Texts; view: Extract<View, { kind: "reading" }>; s: Stored; alarm: Alarm }) {
  const locale = T.lang.replace("_", "-");
  const body = s.last?.body;
  const color = view.old ? COLORS.old : COLORS[view.zone];
  const none = view.freshness === "none";
  const value = none ? "--" : formatValue(view.valueMgdl, view.unit, locale);
  const g = s.graph;
  // Same shape as the chart area (full width × 34vh), 640 units wide, so the
  // chart fills the screen and its labels scale with it.
  const chartH = Math.round(640 * ((window.innerHeight * 0.34) / Math.max(1, window.innerWidth * 0.92)));
  const chart =
    g && g.values.some((v) => v > 0)
      ? chartSvg({
          values: g.values,
          stepSec: g.stepSec,
          endAt: g.endAt,
          hours: s.hours ?? 3,
          unit: view.unit,
          locale,
          targetLow: body?.targetLow,
          targetHigh: body?.targetHigh,
          lowLine: body?.lowLine,
          highLine: body?.highLine,
          zoneLow: body?.zoneLow,
          zoneHigh: body?.zoneHigh,
          width: 640,
          height: Math.max(120, Math.min(260, chartH)),
        })
      : "";
  let line: string;
  if (none) line = `${T.t("noNewData")} · ${T.t("lastReading", `${formatValue(view.valueMgdl, view.unit, locale)} ${unitLabel(view.unit)}`)}`;
  else if (view.old) line = `${ageText(T, view.ageMs)} · ${T.t("noNewData")}`;
  else line = ageText(T, view.ageMs);
  return (
    <section className="tv-reading">
      <div className="tv-now">
        <div className="tv-value" style={{ color }}>
          {value}
          {!view.old ? <span className="tv-arrow">{TREND_ARROWS[view.trend]}</span> : null}
        </div>
        <div className="tv-sub">
          <span>{unitLabel(view.unit)}</span>
          {!view.old && view.deltaMgdl != null ? <span>{formatDelta(view.deltaMgdl, view.unit, locale)}</span> : null}
          <span className={view.freshness === "aging" ? "tv-aging" : undefined}>{line}</span>
          {view.offline ? <span className="tv-aging">{T.t("offline")}</span> : null}
          {alarm ? <span className={`tv-pill tv-pill-${alarm}`}>{alarm === "low" ? T.tv("low") : T.tv("high")}</span> : null}
        </div>
      </div>
      {chart ? <div className="tv-chart" dangerouslySetInnerHTML={{ __html: chart }} /> : null}
    </section>
  );
}
