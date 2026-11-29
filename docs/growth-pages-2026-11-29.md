# New search pages and indexing: Android, Wear OS, computer (2026-11-29)

Levani's plan for website pages in the areas he owns (Android, Wear OS, Chrome), and what it takes for Google to find them. Giorgi's main SEO plan stays in `seo/PLAN.md`. This file doesn't change it.

## What people search for (Google autocomplete, 2026-11-29)

Autocomplete shows phrases people really type, but not how many. Keyword Planner wasn't available: Levani's Google account has no Ads account. Use Search Console numbers once the pages are live.

| Cluster | Real phrases (en; same in de/fr/it unless noted) | Who answers today | Our page |
| --- | --- | --- | --- |
| Libre or Dexcom on Galaxy Watch | libre 3 galaxy watch (7, 8, ultra), freestyle libre samsung watch, dexcom galaxy watch (4–9), freestyle libre smartwatch android (de/it), freestyle libre montre samsung (fr) | Reddit, YouTube, small blogs. Abbott's Libre watch app is Apple Watch only. | `wear-os-glucose` |
| Pixel Watch / Wear OS | libre 3 pixel watch, dexcom g7 pixel watch, libre 3 wear os, dexcom wear os, wear os cgm | Same | `wear-os-glucose` |
| Android widget / lock screen | libre 3 widget android, libre 3 plus widget android, dexcom widget android (samsung, g7), librelinkup widget android, dexcom on lock screen android | Forums | `android-glucose-widget` |
| Computer | dexcom follow pc / windows / desktop app / on mac, librelinkup pc / windows / para pc, libreview desktop app, cgm laptop | Nobody: there's no official app | `glucose-on-computer` |
| Health Connect | health connect libre 3, health connect dexcom g7, librelinkup health connect, google health connect glucose | Google and Abbott help pages | Later (section or guide) |
| Android alternatives | juggluco (libre 3 plus, dexcom g7), xdrip wear os | Their own sites, Reddit | Later, like `xdrip-iphone` |

Checked on Google (2026-11-29): "freestyle libre 3 galaxy watch" shows an AI overview built from Reddit, YouTube, Diabetotech and cgmmonitors.com. No app maker has a clear page, so this is the best chance. Facts checked: Abbott says its Libre watch app supports Apple Watch and not Android watches yet. Dexcom says its Android app supports Wear OS watches, and that G7 Direct to Watch is Apple Watch only.

## Pages built

| Page | Branch | Status |
| --- | --- | --- |
| `glucose-on-computer`: see Libre or Dexcom glucose on a Mac or PC (Chrome extension, LibreView/Clarity, Nightscout), 5 languages | `content/glucose-on-computer` | Ready. The Chrome extension is live in the Chrome Web Store. |
| `wear-os-glucose`: Libre or Dexcom on a Galaxy Watch or Pixel Watch, 5 languages | `content/android-guides` | **Hold until Dulce is live on Google Play.** It also removes the "Android app" block in `scripts/check-content.mts`. |
| `android-glucose-widget`: Android widgets, live notification, status bar chip, Quick Settings tile, 5 languages | `content/android-guides` | **Hold until Dulce is live on Google Play.** |

Facts in the Android pages come from the build sent to production review (1.0.12 (22), commit `fbd2b415`) and the Play listing. Chrome on a computer, Garmin and Scan aren't in that build, so the Android pages don't mention them.

Covers: the computer guide uses the extension's popup screenshot and the Wear OS guide the Play store watch image. Designed 1600×1040 covers (`scripts/covers/`) are still to do for all three. The widget guide has no screenshot of the widget itself yet: take one from a phone or emulator and add it.

## Getting the pages into Google

What already runs on its own (set up by Giorgi):
- `sitemap.xml` lists every article in every language with hreflang. New pages appear there when they deploy.
- IndexNow runs after every production deploy (`.github/workflows/indexnow.yml`), which tells Bing, and through Bing ChatGPT search and Copilot.
- `robots.txt` lets search and AI crawlers in. `llms.txt` lists the guides.

To do after each page goes live:
1. **Giorgi (or Levani once he has access): in Search Console, URL Inspection → Request indexing** for the new English URL first, then the other languages, a few a day (Google allows about 10 a day). `/chrome` isn't in Google yet (a `site:` search on 2026-11-29 found only the cookie pages), so request it too.
2. **Give Levani access to Search Console:** Giorgi adds levankh14's Google account as a user (Settings → Users and permissions, "Full" or "Restricted"). Levani can't see the property today.
3. **Links that help Google find the pages:** the Chrome Web Store listing's website field → `/chrome`. The Play listing's website field and, once live, a Google Play badge on the site (Play tracker, "After going live"). The Garmin Connect IQ listing → `/garmin`. Each store page is a strong link Google already trusts.
4. **Internal links:** done in the branches (`libreview` → computer guide; `widgets` → both Android guides; calculators' `guides` lists).
5. **After 3–4 weeks:** check Search Console for impressions on the phrases above and fix titles where many people see the page but few click.

When Android goes live, also follow the Play tracker's "After going live" website items: Play badge, FAQ, `llms.txt`, the apps comparison guide, PLAN "Ground truth" and `content/README.md` rule 1.

## Next page ideas (after the three above)

1. Health Connect and CGM: what Libre, Dexcom and Dulce read or write there (Dulce only reads).
2. Juggluco / xDrip on Android vs a LibreLinkUp-based app, an honest comparison like `xdrip-iphone`.
3. Translate the three new guides into fi, nl, nb, sv, ru once they rank in the core languages.
