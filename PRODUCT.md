# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People anywhere in the world living with type 1 diabetes who wear a continuous glucose monitor (FreeStyle Libre or Dexcom) and want to see their glucose without opening an app. Dulce is not limited to any country or language group. Also the people around them: parents of children with T1D, partners and family who follow someone's glucose from their own iPhone. Segments since 2026-11-05 (hub `/who-is-dulce-for`, map in `seo/segments.md`): parents, older adults and their families, people at work, the newly diagnosed, partners and caregivers, sport and driving, and every sensor user whatever the diagnosis (LADA, type 2, gestational, MODY, type 3c). Visitors arrive on a laptop or phone, often from search or a shared invite link, and leave by installing the iPhone app.

## Product Purpose

dulceglucosa.com is the single landing page for Dulce, a free iOS app (iPhone + Apple Watch) that shows real-time CGM glucose where the person is already looking: the Lock Screen Live Activity and Dynamic Island, StandBy, home-screen widgets, the Apple Watch, and the phones of family members who follow them. Since 2026-12-08 Dulce is also on Google Play (Android phone + Wear OS). Success for the site is an App Store install (tracked per placement with the `ct` campaign token) or a Google Play install (same placement names in the Play `referrer`, `lib/play.ts`).

## Positioning

Made by someone who lives with T1D, for people with T1D wherever they live. Never state where the business or founder is based (no "Made in Spain", no country in legal or marketing copy). Spanish is the site's default language, not the target audience: never describe Dulce as being for Spanish speakers, Spain or any one region. The app began as the founder's personal fix (the number on the lock screen instead of unlocking and waiting on a spinner) and grew into family following. The mechanism: glucose is pushed to every Apple surface live, so nobody has to open an app to know the number.

## Operating Context

- Glucose comes from the sensor's own sharing account: LibreLinkUp (not LibreLink), Dexcom Share, Medtronic CareLink or the user's Nightscout site. `/sensors` lists every sensor with its set-up steps; `/setup` explains LibreLink vs LibreLinkUp and stays at that fixed path because the app deep-links to it.
- Followers join through invite links `https://dulceglucosa.com/f/<code>` (universal links via `/.well-known/apple-app-site-association`); codes expire after 24 hours.
- Used all day in glances, and at night (low alerts, StandBy on the nightstand).
- `/partners` is an internal referral and usage dashboard talking to the Dulce relay; it is not part of the public site.

## Capabilities and Constraints

- Live today: FreeStyle Libre 2, 2 Plus, 3 and 3 Plus via LibreLinkUp, Apple Health (Dulce Pro: reads glucose, insulin and carbs, and saves the sensor's glucose every 5 min from 1.0.7; insulin and carbs are never written), Apple Watch app with complications, Lock Screen Live Activity and Dynamic Island, home-screen widgets, low/high alerts with custom limits (low 55 to 400 mg/dL, high 80 to 500; defaults 70 and 180), rapid change and predictive low alerts (both free, predictive low off by default), quiet hours and a stronger alarm for very low glucose, logbook (carbs, insulin, glucose, quick slider), trends over 7/14/30/90 days (time in range, average, GMI), followers by invite link (no follower limit since 2026-11-10) with nudges and a one-tap "I'm OK" reply, revocable anytime, NFC smart insulin pens (NovoPen 6, NovoPen Echo Plus; free), the CarPlay and Apple Watch Smart Stack card (iOS 26, Pro), pet mode (1.0.7).
- Live since 1.0.4 (2026-10-27): Dexcom G6, G7 and ONE+ via Dexcom Share.
- Live since 1.0.6 (2026-11-05): Medtronic Simplera, Guardian, Instinct and MiniMed 780G via CareLink, and your own Nightscout site (read only; https URL and token; free, like every sensor).
- Live since 2026-12-08: Android on Google Play (1.0.12, Android 9 or later, with a Wear OS app: live notification, home screen widgets, alerts, family following, Wear OS app, Tile and complications). Not on Android: Lock Screen Live Activity, Dynamic Island, CarPlay, Apple Watch, meal photo scan, chart history. The Android waitlist form (`components/forms/WaitlistForm.tsx`) is no longer shown on any page; its code and retention cron stay.
- Android Auto (Pro): glucose, trend arrow, 3-hour chart and today's numbers on the car screen, and an optional small card without sound for lows and highs. The free "Glucose for the car" widget works in the phone's widget list, but cars can't show it until Google releases widgets for Android Auto (announced 2026, not out on 2026-12-17): always say so next to it. The website text for it goes live only once the app version with it is in production on Google Play; add the date and version here then. Write "with Android Auto" as a plain fact, never in a product name or with Google's logo.
- The app UI is available in Spanish, English, German, French, Italian, Dutch, Finnish, Swedish, Danish, Norwegian, Russian and Georgian (the last seven from 1.0.6), plus Japanese and Korean (from 1.0.7). The site is English at `/` and Spanish, German, French and Italian at `/es`, `/de`, `/fr`, `/it` (Spanish was at `/` until 2026-11-03). Finnish (`/fi`) and Dutch (`/nl`) since 2026-11-04: site text, calculators, setup and status pages, plus the guides translated so far; their legal pages show the English text (noindex). Norwegian (`/nb`), Swedish (`/sv`) and Russian (`/ru`) the same way since 2026-11-05 (no guides translated yet). First visits to pages without a per-language slug follow the browser language.
- Pricing: free download; Dulce Pro (Apple Watch, family sharing and more) with a 14-day free trial. The site states the US prices only (US$3.99 a month, US$29.99 a year), always from `lib/pricing.ts`, always labelled as United States prices in US dollars and next to the note that the App Store shows the price in the visitor's currency. Never type a price into message files or components.
- The app runs on iOS 17 or later, but widgets and the Live Activity live in an extension built for iOS 18 (dulce-app `targets/GlucoseWidget`, deploymentTarget 18.0), so on iOS 17 there are no widgets or Live Activity. Dynamic Island needs iPhone 14 Pro or later; the CarPlay / Smart Stack card needs iOS 26 (checked 2026-11-10).
- Not a medical device. It does not diagnose, treat or replace the CGM's own alarms or the care team's judgment.
- The site is one landing page plus the functional routes that must keep working: `/setup`, `/legal/*`, `/f/<code>`, `/.well-known/*`, `/partners`. Retired marketing routes redirect into sections of the landing page.

## Brand Commitments

- Name: Dulce. Logo: the coral glucose drop with a green edge and white wave (`public/dulce-logo.png`).
- Voice: a peer who lives with T1D, calm and precise, never sensational about highs or lows. In Spanish copy use "DT1" / "diabetes tipo 1", not the English "T1D".
- Visual world shared with the promo film in the sibling `dulce/` project (`dulce/DESIGN.md`): warm-black ground, ember (#F36638) for brand and action, glucose state colours (green in range, amber high, crimson low) reserved for glucose data, Archivo variable type.
- Official Apple App Store badge artwork only, unaltered.

## Evidence on Hand

- Real app screenshots (App Store marketing frames, English UI): `public/screenshots/*.png`; watch face renders `public/screenshots/watch-*.png`.
- App Store listing: https://apps.apple.com/app/id6770694596 (2 ratings as of 2026-10-12, v1.0.2).
- Founder story (Giorgio, lives with T1D) from the previous About page copy.
- Claims carried over from the previous site copy, written by the founder (keep unless the founder withdraws them): Dulce does not sell data and has no ads; GDPR compliance (see the privacy policy); stale data over 15 minutes is shown plainly on the Watch, never as a fresh number; contact replies within 48 working hours, from a person.
- Not on hand and never to be fabricated: user counts, testimonials beyond the real App Store review, press, clinical or accuracy data, partnerships, any price other than the Pro prices in `lib/pricing.ts`.

### When the price changes

1. Edit `lib/pricing.ts` (`PRO_PRICES`). It feeds the Pro page pricing block and FAQ and the JSON-LD offers (`appOffers` in `lib/schema.ts`).
   The llms.txt files (`lib/llms.ts`) carry no prices on purpose.
2. Edit the Dulce cell of the "Price" row in the 9 comparison article files `content/articles/glucose-apps-compared/{en,de,es,fr,it,nl,sv,fi,nb}.mdx` (MDX cannot import the constant). Leave the competitor's numbers alone.
3. Check that no other file has a hardcoded Dulce price (`grep -rn "3,99\|3\.99\|29,99\|29\.99" app components content lib messages`); the partner form example uses its own sample figure.

## Product Principles

1. Glanceable first: the value is knowing the number without opening anything.
2. Health data is serious: calm and exact, no hype about lows or highs, no claims the product cannot back.
3. For everyone, peer-built: speak as someone who lives with T1D, not as a clinic, to readers in any country.
4. Family is a user too: followers and caregivers get first-class space.
5. Honest about what Dulce is: a companion display and logging tool, not a medical device.

## Accessibility & Inclusion

Visitors include people checking the site at night, older family members and people with low vision: keep body text at AA contrast or better on the dark ground, honour reduced motion fully (no scroll-driven 3D, static screens instead), and never rely on colour alone to convey glucose state (pair with numbers and words).
