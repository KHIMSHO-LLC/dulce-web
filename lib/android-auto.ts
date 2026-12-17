import type { ScreenLocale } from "@/components/screens/strings";

/**
 * Dulce on the car screen with Android Auto: the real screen with sample data,
 * captured in Google's car host on an emulator and cropped to Dulce's own area
 * (no car maker's interface). Copy lives in messages `home.more.androidAuto`.
 */
export const carShot = (locale: ScreenLocale) => ({
  src: `/guides/android-auto/car-${locale}.webp`,
  width: 1740,
  height: 787,
});
