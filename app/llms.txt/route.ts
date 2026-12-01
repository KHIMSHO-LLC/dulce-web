/**
 * /llms.txt (llmstxt.org): a plain-Markdown summary of Dulce for AI assistants
 * and answer engines, with links to the pages. Facts only, matching the
 * released app (PRODUCT.md, content/README.md rule 1); update the key facts
 * when a feature ships. Tool and guide lists are generated from lib/tools.ts
 * and content/articles.ts, so they never go stale. The path contains a dot, so
 * the next-intl proxy leaves it alone.
 */
import { ARTICLES, isTranslated, pick } from "@/content/articles";
import { locales, type AppLocale } from "@/i18n/routing";
import { articleUrl } from "@/lib/articles";
import { GARMIN_STORE } from "@/lib/garmin";
import { markdownPath } from "@/lib/markdown";
import { PRO_PRICES } from "@/lib/pricing";
import { APP_STORE_URL } from "@/lib/schema";
import { absoluteUrl, localizedPath } from "@/lib/seo";
import { COMMUNITY_GROUP_URL, CONTACT_EMAIL, SOCIAL } from "@/lib/site";
import { TOOLS, TOOL_COPY } from "@/lib/tools";

export const dynamic = "force-static";

const LANGUAGE: Record<AppLocale, string> = { es: "Spanish", en: "English", de: "German", fr: "French", it: "Italian", fi: "Finnish", nl: "Dutch", nb: "Norwegian", sv: "Swedish", ru: "Russian" };

const url = (locale: AppLocale, path: Parameters<typeof localizedPath>[1]) => absoluteUrl(localizedPath(locale, path));

function guides(locale: AppLocale): string {
  return ARTICLES.filter((a) => isTranslated(a, locale)).map(
    (a) =>
      `- [${pick(a.title, locale)}](${articleUrl(a, locale)}): ${pick(a.description, locale)} ([Markdown](${absoluteUrl(markdownPath(a, locale))}))`,
  ).join("\n");
}

function tools(locale: AppLocale): string {
  return TOOLS.map(({ path }) => `- [${TOOL_COPY[path][locale].title}](${url(locale, path)}): ${TOOL_COPY[path][locale].description}`).join(
    "\n",
  );
}

export function GET() {
  const others = locales.filter((l) => l !== "en");
  const body = `# Dulce

> Dulce is an iPhone and Apple Watch app that shows real-time glucose from FreeStyle Libre 2 and Libre 3 (via LibreLinkUp), Dexcom G6, G7 and ONE+ (via Dexcom Share), Medtronic Simplera, Guardian, Instinct and MiniMed 780G (via CareLink) and any sensor on the user's own Nightscout site, where people already look: the Lock Screen (Live Activity), Dynamic Island, widgets, StandBy and a native Apple Watch app, with custom low/high alerts, real-time family sharing and dose import from NFC smart insulin pens (NovoPen 6, NovoPen Echo Plus). Made by a founder who lives with type 1 diabetes, for people with diabetes anywhere in the world. Available in Spanish, English, German, French, Italian, Dutch, Finnish, Swedish, Danish, Norwegian, Russian and Georgian. Free download; Dulce Pro adds the Live Activity updated every minute, the Apple Watch app, family sharing and more, with a 14-day free trial. Not a medical device.

Also known as: "Dulce glucosa", "Dulce: Glucosa de un vistazo" (Spanish App Store name), "Dulce: Glucose at a Glance" (English), "Dulce: Blutzucker im Blick" (German), "Dulce : Glycémie en direct" (French), "Dulce: Glicemia sott'occhio" (Italian). Website: dulceglucosa.com.

## Key facts

- Platform: iPhone (iOS 17 or later) and Apple Watch. Android is not available yet (waitlist on the site).
- Sensors (since app version 1.0.4): FreeStyle Libre 2 and Libre 3 through the user's LibreLinkUp account (Abbott's follower app, not LibreLink); Dexcom G6, G7 and ONE+ through the wearer's own Dexcom account with Share turned on (Dexcom Share). Libre readings arrive every minute (up to 1,440 a day), Dexcom readings every 5 minutes.
- Lock Screen Live Activity and Dynamic Island, updated by Dulce's server with every new reading with Dulce Pro, even with the app closed.
- Home Screen, Lock Screen and StandBy widgets (free). Apple Watch app with complications in every shape (Pro).
- Garmin watches (Pro, or following someone with Pro): a watch app with glance and complication, a watch face and a workout data field in the Garmin Connect IQ Store, for Garmin watches with Connect IQ 3.1 or later (the data field also on Edge bike computers). Linked with a 6-character code in Dulce, Settings › Garmin watch. Needs the Garmin Connect app running on the phone nearby; about every minute while the watch app is open, every 5 minutes in the background (Garmin's limit). Display only: no alerts from the watch. The data field can save glucose into the activity so it shows in Garmin Connect. Connect IQ Store listings: watch app ${GARMIN_STORE.app}, watch face ${GARMIN_STORE.face}, data field ${GARMIN_STORE.field}.
- Alerts: low and high with custom thresholds, rapid change, predictive low, quiet hours, and a critical alert for severe lows (55 mg/dL or less) that comes through quiet hours and snoozes and, on iPhone, rings even on silent and in Do Not Disturb (an iOS critical alert the user can turn off). Other alerts are regular notifications and follow the iPhone's silent switch and Focus settings.
- Family following: the person wearing the sensor invites as many followers as they like by link or code (Pro, 14-day free trial; free for followers). Followers don't need a sensor, just an iPhone and the free app. They see glucose in real time with their own alerts and quiet hours, and can send short notification messages that the wearer answers with a one-tap "I'm OK". Access can be revoked at any time.
- Logbook (carbs, insulin bolus/basal, glucose) and Trends (time in range, average glucose and GMI over 7, 14, 30 or 90 days) are free. Apple Health is optional and part of Dulce Pro: Dulce reads glucose, insulin and carbs, and saves the sensor glucose there.
- Price: free download; Dulce Pro is a monthly or yearly subscription with a 14-day free trial. United States prices: ${PRO_PRICES.monthly.toFixed(2)} US dollars a month or ${PRO_PRICES.yearly.toFixed(2)} US dollars a year. In other countries the App Store shows the price in the local currency.
- Apple Family Sharing: Dulce Pro bought on iPhone works with Apple Family Sharing, so up to 5 other people in the buyer's Apple family group get Pro on their own iPhones at no extra cost (iPhone only; Google Play purchases are not shared). Following someone's glucose in Dulce is a separate feature and always free for the follower.
- Privacy: no ads, glucose data is never sold or used for advertising, GDPR-based privacy policy.
- Dulce is not a medical device, does not give dosing advice and does not replace the sensor's own alarms. It is independent and not affiliated with Abbott or Dexcom.
- App Store: ${APP_STORE_URL}
- Contact: ${CONTACT_EMAIL}
${SOCIAL.map((s) => `- ${s.name}: ${s.url}`).join("\n")}
- Community (Facebook group): ${COMMUNITY_GROUP_URL}

## Who it's for

Dulce never asks what type of diabetes someone has: it shows what a supported sensor measures. Overview: https://dulceglucosa.com/who-is-dulce-for

- Parents and caregivers of children with type 1 diabetes, who follow from their own iPhone. Dulce is used by the adult: under 14 a parent follows under their own responsibility; from 14 to 18 with a parent's consent. It is not a children's app.
- Older adults and the sons and daughters who look out for them: the number on the Lock Screen and in StandBy, with no app to learn.
- People at work who can't keep opening an app: Lock Screen, Apple Watch and the CarPlay card.
- People newly diagnosed with type 1, at any age.
- Partners and caregivers, no limit on followers per person.
- Any type of diabetes with a supported sensor: type 1, LADA, type 2 with or without insulin, gestational, MODY, type 3c.
- Owners of dogs and cats with diabetes whose vet uses a glucose sensor (off-label in animals): from version 1.0.7, pet mode (Settings, Targets & units, Who is Dulce for?, A pet) uses the vet's target range, line colours and critical-low level. Dulce never suggests a range for an animal.

## Help

- [Sensors](${url("en", "/sensors")}): every sensor Dulce works with (FreeStyle Libre 2/3 via LibreLinkUp, Dexcom G6/G7/ONE+ via Dexcom Share, Medtronic Simplera/Guardian/Instinct/MiniMed 780G via CareLink, Nightscout), how each connects, what you need first, how often a reading arrives, and the set-up steps (Spanish: ${url("es", "/sensors")})
- [Garmin](${url("en", "/garmin")}): Dulce on Garmin watches: watch app, glance, complication, watch face and data field, how to link, what you need, which watches work (Spanish: ${url("es", "/garmin")})
- [Set up LibreLinkUp](${url("en", "/setup")}): LibreLink vs LibreLinkUp and the 4 steps to connect Dulce (Spanish: ${url("es", "/setup")})
- [LibreLinkUp status](${url("en", "/librelinkup-status")}): whether LibreLinkUp is working right now, measured by Dulce's server (Spanish: ${url("es", "/librelinkup-status")})
- [Free vs Pro](${url("en", "/pro")}): what each plan includes and how the trial works
- [Partner program](${url("en", "/affiliates")}): the partner and referral program Dulce is building (personal link or code, a share of Pro payments); not open to everyone yet, write to hola@dulceglucosa.com to take part
- [Home page and FAQ](${url("en", "/")}): what Dulce does, with answers to common questions (Spanish: ${absoluteUrl("/")})

## Free tools

${tools("en")}

## Guides

${guides("en")}

${others.map((l) => `## Guides in ${LANGUAGE[l]}\n\n${guides(l)}`).join("\n\n")}

## Optional

- [Full text of the setup guide, FAQ, Pro page, calculators and every guide (Markdown)](${absoluteUrl("/llms-full.txt")})
- [Medical disclaimer](${url("en", "/legal/disclaimer")}) (Spanish: ${url("es", "/legal/disclaimer")})
- [Privacy policy](${url("en", "/legal/privacy")}) (Spanish: ${url("es", "/legal/privacy")})
`;
  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
