import type { ScreenLocale } from "@/components/screens/strings";

/**
 * Dulce in the car with Android Auto: real captures with sample data from
 * Google's car system on an emulator, cropped to Dulce's own parts (no car
 * maker's interface). Copy lives in messages `home.more.androidAuto`.
 * The widget has no place in a car yet: Google has announced widgets for
 * Android Auto but not released them, so its caption has to say so.
 */
export const carShots = (locale: ScreenLocale) => ({
  screen: { src: `/guides/android-auto/car-${locale}.webp`, width: 1740, height: 787 },
  card: { src: `/guides/android-auto/card-${locale}.webp`, width: 1010, height: 260 },
  widget: { src: `/guides/android-auto/widget-${locale}.webp`, width: 518, height: 288 },
});
