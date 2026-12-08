"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger, prefersReducedMotion } from "@/components/motion/gsap";
import { GlucoseField } from "./GlucoseField";

/**
 * Beams, lights, vignette and grain are CSS classes (globals.css, "Atmosphere"):
 * inline styles here were written into every page's HTML (ISR reads are billed by size).
 * No CSS blur filter: a 40-100px blur over most of the viewport is re-run by the GPU on
 * every composite, which made scrolling stutter on fanless laptops.
 */

/**
 * Light per chapter. Each mood sets the beam's core and edge and the
 * counter-light; ember stays in every one so the brand never leaves the room.
 * These hues live only in the atmosphere, never on UI chrome or data.
 */
const MOODS: Record<string, { a: string; b: string; c: string }> = {
  ember: { a: "#ff8c5a", b: "#c2410c", c: "#7a1e30" },
  dusk: { a: "#b26cff", b: "#f36638", c: "#3b2a8f" },
  night: { a: "#5b74ff", b: "#e8262b", c: "#1d2766" },
  deep: { a: "#8a5cff", b: "#ff6b3d", c: "#2a1d5c" },
  range: { a: "#7fd970", b: "#f36638", c: "#1f4a2a" },
  rose: { a: "#ff5c8a", b: "#f36638", c: "#5a1640" },
  amber: { a: "#ffb238", b: "#f36638", c: "#6a2a10" },
  plum: { a: "#c45cff", b: "#ff7d52", c: "#3a1450" },
};

/**
 * The fixed field every section sits on: a live glucose chart (GlucoseField),
 * a diagonal beam and a counter-light whose colours follow the chapter in view
 * (sections declare `data-mood`), a cross light, a warm vignette and grain.
 * Every layer is fixed and pointer-transparent.
 */
export function Atmosphere() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = (mood: string) => {
      const m = MOODS[mood] ?? MOODS.ember;
      el.style.setProperty("--mood-a", m.a);
      el.style.setProperty("--mood-b", m.b);
      el.style.setProperty("--mood-c", m.c);
    };
    apply("ember");
    if (prefersReducedMotion()) return;

    const triggers: ScrollTrigger[] = [];
    const setup = () => {
      triggers.splice(0).forEach((t) => t.kill());
      document.querySelectorAll<HTMLElement>("[data-mood]").forEach((section) => {
        triggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => self.isActive && apply(section.dataset.mood ?? "ember"),
          }),
        );
      });
    };
    // Wait a beat so the page's sections have mounted.
    const id = window.setTimeout(setup, 300);
    return () => {
      window.clearTimeout(id);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="atmosphere pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Main beam, the page's light source */}
      <div className="atm-beam beam-drift absolute left-[28%] top-[-45%] h-[190%] w-[32%] origin-center" />
      {/* A thinner cross light */}
      <div className="atm-cross beam-drift-alt absolute left-[55%] top-[-30%] h-[160%] w-[17%] origin-center opacity-70" />
      {/* Counter-light low on the right, and a bloom high on the left */}
      <div className="atm-counter absolute bottom-[-30%] right-[-15%] h-[85%] w-[70%]" />
      <div className="atm-bloom absolute left-[-20%] top-[-25%] h-[70%] w-[60%] opacity-60" />
      {/* The live glucose chart */}
      <div className="absolute inset-0 opacity-90">
        <GlucoseField />
      </div>
      {/* Vignette, warm black */}
      <div className="atm-vignette absolute inset-0" />
      {/* Grain. Plain opacity, no blend mode: a blended full-screen layer
          recomposites the whole viewport whenever anything under it moves. */}
      <div className="atm-grain absolute inset-0 opacity-[0.03]" />
    </div>
  );
}
