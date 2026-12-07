/**
 * When the TV sounds. Only for the phone's own alert limits (the relay sends
 * `lowLine` / `highLine` only while that phone's notifications are on; a side
 * without a line never sounds), and only on a current reading: an old one is
 * grey "No new data", never an alarm. Pure (tvAlarm.test.mts).
 */

import type { View } from "@/extension/src/lib/display";
import type { Latest } from "@/extension/src/lib/relay";

export type Alarm = "low" | "high" | null;

export function alarmOf(view: View, body: Pick<Latest, "lowLine" | "highLine"> | undefined): Alarm {
  if (view.kind !== "reading" || view.old) return null;
  if (typeof body?.lowLine === "number" && view.valueMgdl < body.lowLine) return "low";
  if (typeof body?.highLine === "number" && view.valueMgdl > body.highLine) return "high";
  return null;
}
