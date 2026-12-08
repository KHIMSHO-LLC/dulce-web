import { cn } from "@/lib/utils/cn";
import { ScreenCanvas } from "./ScreenCanvas";
import type { ScreenName } from "./draw";
import type { ScreenLocale } from "./strings";

/**
 * A flat phone or watch around one depicted screen: the static stand-in for
 * the 3D stage (reduced motion, no WebGL) and the visual inside cards.
 */
export function DeviceFrame({
  name,
  locale,
  label,
  className,
  kind = "phone",
  progress,
}: {
  name: ScreenName;
  locale: ScreenLocale;
  label: string;
  className?: string;
  kind?: "phone" | "watch";
  progress?: number;
}) {
  return (
    <div
      className={cn(
        "dev-frame",
        kind === "phone" ? "dev-phone" : "dev-watch",
        className,
      )}
    >
      <div className={kind === "phone" ? "dev-screen-phone" : "dev-screen-watch"}>
        <ScreenCanvas name={name} locale={locale} label={label} progress={progress} />
      </div>
    </div>
  );
}
