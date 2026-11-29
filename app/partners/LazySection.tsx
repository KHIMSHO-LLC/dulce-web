"use client";

/**
 * A dashboard card that does nothing until it is switched on.
 *
 * Children are a render function that gets `open`. They are not mounted until
 * the first time the section is opened, and stay mounted (hidden) after it is
 * switched off, so the fetched data stays in memory and switching back on is
 * instant. The children decide when to fetch: only while `open` is true.
 *
 * Which sections are on is remembered in localStorage under `storageKey`
 * (one JSON object of section id -> true). It is read in an effect, not in a
 * useState initializer, so the server-rendered markup matches (see AdminGate).
 */

import { useEffect, useState } from "react";

function readOpen(storageKey: string, id: string): boolean {
  try {
    const raw = window.localStorage.getItem(storageKey);
    const map = raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    return map[id] === true;
  } catch {
    return false;
  }
}

function writeOpen(storageKey: string, id: string, open: boolean) {
  try {
    const raw = window.localStorage.getItem(storageKey);
    const map = raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    if (open) map[id] = true;
    else delete map[id];
    window.localStorage.setItem(storageKey, JSON.stringify(map));
  } catch {
    // storage blocked: the switch still works, it just isn't remembered
  }
}

export function LazySection({
  id,
  storageKey,
  title,
  subtitle,
  children,
}: {
  id: string;
  storageKey: string;
  title: string;
  subtitle?: string;
  children: (open: boolean) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);

  useEffect(() => {
    if (readOpen(storageKey, id)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpen(true);
      setEverOpened(true);
    }
  }, [storageKey, id]);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) setEverOpened(true);
    writeOpen(storageKey, id, next);
  };

  return (
    <section className="rounded-[var(--radius-card-lg)] border border-border-subtle bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-headline font-bold text-foreground">{title}</h2>
          {subtitle ? <p className="mt-0.5 text-caption text-muted">{subtitle}</p> : null}
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={open}
          aria-label={`${open ? "Hide" : "Show"} ${title}`}
          onClick={toggle}
          className="flex shrink-0 items-center gap-2 text-label font-semibold text-foreground"
        >
          <span>{open ? "On" : "Off"}</span>
          <span
            className={`relative h-6 w-11 rounded-full transition-colors ${open ? "bg-accent" : "bg-border-subtle"}`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${open ? "left-[22px]" : "left-0.5"}`}
            />
          </span>
        </button>
      </div>
      {everOpened ? <div className={open ? "mt-4" : "hidden"}>{children(open)}</div> : null}
    </section>
  );
}
