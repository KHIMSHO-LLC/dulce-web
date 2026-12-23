/**
 * The llms.txt family (llmstxt.org): plain-Markdown summaries of Dulce for AI
 * assistants and answer engines.
 *
 * - /llms.txt: English index (facts + links), kept under ~22 KB, with one line per
 *   other language pointing at /llms-<locale>.txt.
 * - /llms-<locale>.txt: the same facts with links to that language's pages and guides.
 * - /llms-full.txt (English) and /llms-full-<locale>.txt: full site text per language.
 *
 * Facts only, matching the RELEASED app (PRODUCT.md, content/README.md rule 1): update
 * the facts when a feature ships. No prices here (they differ by country; the Pro page
 * has the US ones). Page, tool and guide lists are generated from the messages,
 * lib/tools.ts, content/help.ts and content/articles.ts, so they never go stale.
 * Routes live in app/llms*.txt/route.ts (the paths contain a dot, so the next-intl
 * proxy leaves them alone).
 */
import { ARTICLES, isTranslated, pick } from "@/content/articles";
import { HELP, helpLocale } from "@/content/help";
import { locales, type AppLocale } from "@/i18n/routing";
import { articleUrl } from "@/lib/articles";
import { GARMIN_STORE } from "@/lib/garmin";
import { CHROME_STORE_URL } from "@/lib/chrome";
import { MESSAGES, articleMarkdown, markdownPath, sitePagesMarkdown, toolMarkdown } from "@/lib/markdown";
import { PLAY_STORE_URL } from "@/lib/play";
import { APP_STORE_URL } from "@/lib/schema";
import { absoluteUrl, localizedPath } from "@/lib/seo";
import { COMMUNITY_GROUP_URL, CONTACT_EMAIL, SOCIAL } from "@/lib/site";
import { TOOLS, TOOL_COPY } from "@/lib/tools";

export const LANGUAGE: Record<AppLocale, string> = {
  es: "Spanish",
  en: "English",
  de: "German",
  fr: "French",
  it: "Italian",
  fi: "Finnish",
  nl: "Dutch",
  nb: "Norwegian",
  sv: "Swedish",
  ru: "Russian",
};

/** dulce-app src/locales on the released build (1.0.19): 21 locales. */
const APP_LANGUAGES =
  "English, Spanish (Spain and Latin America), Portuguese (Brazil and Portugal), German, French, Italian, Dutch, Danish, Swedish, Norwegian, Finnish, Estonian, Russian, Bulgarian, Greek, Croatian, Georgian, Japanese and Korean";

const WEBSITE_LANGUAGES = locales.map((l) => LANGUAGE[l]).join(", ");

export const OTHER_LOCALES = locales.filter((l) => l !== "en");

export const llmsPath = (locale: AppLocale) => (locale === "en" ? "/llms.txt" : `/llms-${locale}.txt`);
export const llmsFullPath = (locale: AppLocale) => (locale === "en" ? "/llms-full.txt" : `/llms-full-${locale}.txt`);

const url = (locale: AppLocale, path: Parameters<typeof localizedPath>[1], params?: Record<string, string>) =>
  absoluteUrl(localizedPath(locale, path, params));

/** The quotable summary that opens every llms file. */
const SUMMARY = `> Dulce is an iPhone and Android app that shows real-time glucose from a continuous glucose monitor (CGM) where people already look: the iPhone Lock Screen (Live Activity), Dynamic Island, widgets and StandBy, Apple Watch, CarPlay, the Android live notification, widgets and Wear OS watches, Garmin and round Amazfit watches, a TV and a browser on a Mac or PC.
> It reads FreeStyle Libre through LibreLinkUp (a reading every minute), Dexcom through Dexcom Share (every 5 minutes), Medtronic through CareLink (every 5 minutes) and any sensor on the user's own Nightscout site (every 1 or 5 minutes). Newer connections: Medtrum, Eversense, LinX and twiist, each through a separate follower or second account.
> Family members follow on their own phones with their own low and high alerts; followers are free and need no sensor.
> Dulce is free to download; Dulce Pro adds the every-minute Live Activity, the Apple Watch app, family sharing and more, with a 14-day free trial.
> There is no account: for FreeStyle Libre the sensor password stays on the phone, and glucose data is never sold or used for ads.
> It is made by a solo developer who lives with type 1 diabetes. Dulce is not a medical device and is not affiliated with Abbott, Dexcom, Medtronic or any other sensor maker.`;

const KEY_FACTS = `## Key facts

- Platform: iPhone (iOS 17 or later; widgets and the Live Activity need iOS 18) and Apple Watch (watchOS). App Store: ${APP_STORE_URL}
- Android: Dulce is on Google Play for phones on Android 9 or later, with a Wear OS app (Wear OS 3 or later) installed from the same listing: ${PLAY_STORE_URL}. It has a live notification with the glucose, home screen widgets, low and high alerts, family following, and on the watch an app, a Tile and watch face complications. The Lock Screen Live Activity, Dynamic Island, CarPlay, Apple Watch, meal photo scan and the year of chart history are iPhone only.
- Sources: FreeStyle Libre 2, 2 Plus, 3 and 3 Plus through the user's LibreLinkUp account (Abbott's follower app, not LibreLink), a reading every minute. Dexcom G6, G7 and ONE+ through the wearer's Dexcom account with Share on (Dexcom Share), every 5 minutes. Medtronic Simplera, Guardian, Instinct and MiniMed 780G through CareLink, every 5 minutes. Nightscout: any sensor the user uploads to their own Nightscout site, every 1 or 5 minutes. Setup for every sensor: ${url("en", "/sensors")}
- Newer sources, free to connect like the others:
  - Medtrum TouchCare Nano through EasyView with a follower account (EasyFollow), about every 2 minutes. With a Medtrum pump, the last bolus and the active insulin the pump reports can show too. Guide: ${articleUrlById("medtrum", "en")}
  - Eversense 365 and E3 through Eversense NOW with a follower account invited to My Circle, every 5 minutes. Guide: ${articleUrlById("eversense", "en")}
  - LinX (AiDEX X) through a second LinX account that the wearer shares with, used only for Dulce.
  - twiist through a twiist follower account, the kind the twiist insiight app uses.
  - Sign in with the follower or second account, never the wearer's own. Dulce is independent, and the makers can change these services at any time.
- iPhone: Lock Screen Live Activity and Dynamic Island (updated by Dulce's server with every new reading with Dulce Pro, even with the app closed), Home Screen, Lock Screen and StandBy widgets (free).
- Apple Watch: app with complications in every shape (Pro).
- CarPlay: the Live Activity appears on the CarPlay Dashboard and in the Apple Watch Smart Stack (iOS 26, Pro). Guide: ${articleUrlById("carplay", "en")}
- Garmin (Pro, or following someone with Pro): a watch app with glance and complication, a watch face and a workout data field in the Connect IQ Store, for watches with Connect IQ 3.1 or later (the data field also on Edge bike computers). Display only, no alerts on the watch. Page: ${url("en", "/garmin")}. Listings: watch app ${GARMIN_STORE.app}, watch face ${GARMIN_STORE.face}, data field ${GARMIN_STORE.field}
- Amazfit (Pro, or following someone with Pro): an app from the Zepp app's store for round Amazfit watches with Zepp OS 3 or later (for example Balance, GTR 4, Falcon, T-Rex Ultra), with the reading, trend arrow, a 3-hour chart and a shortcut card. Linked with a code in Settings › Garmin or Amazfit watch. Display only, no alerts and no watch face, and the phone must be nearby. Guide: ${articleUrlById("amazfit-glucose", "en")}
- Mac or PC: the Dulce for Chrome extension (also Edge and Brave) shows the glucose from the Dulce app on the browser toolbar, linked once with a code from the phone. Page: ${url("en", "/chrome")}. Chrome Web Store: ${CHROME_STORE_URL}
- TV: open https://dulceglucosa.com/tv in a smart TV's browser (Android TV, Samsung, LG, Fire TV, any big screen) and link it once with a code from the phone (Pro, or following someone with Pro). Large reading with trend arrow, a 3 to 12 hour chart, grey "No new data" when readings stop, and a sound for lows and highs at the phone's alert limits while the page is open. No app to install. Apple TV has no browser: show the phone's screen with AirPlay instead. Guide: ${articleUrlById("glucose-on-tv", "en")}
- Alerts: low and high with custom limits, an optional Very high alert (a second level with its own sound and reminder), rapid change, predictive low, quiet hours, and a critical alert for severe lows that comes through quiet hours.
- Family following: invite as many followers as you like by link or code (Pro for the person sharing, free for followers). Followers see glucose in real time with their own alerts and can send short messages answered with a one-tap "I'm OK". The person sharing can set sharing hours for each follower (days, times and an end date), and access can be revoked at any time.
- Following several people (beta): one iPhone can follow up to three people, each with their own sensor (FreeStyle Libre, Dexcom, Medtronic or Nightscout can be mixed): an "Everyone" view with a card and a chart line per person in their own colour, low and high alerts switched per person, and on iOS 18 or later everyone in one Live Activity on the Lock Screen, Dynamic Island and Apple Watch Smart Stack. Guide: ${articleUrlById("follow-several-people", "en")}
- Logbook (carbs, insulin, glucose) and Trends (time in range, average glucose and GMI over 7 to 90 days) are free. NFC smart insulin pens (NovoPen 6, NovoPen Echo Plus) are free.
- Food: scan the barcode of a packaged food in a new entry and Dulce fills in the carbs from Open Food Facts, or take a photo of the plate for an estimate (iPhone).
- PDF report for a doctor's appointment, up to 90 days, from the Trends tab (Pro). Guide: ${articleUrlById("glucose-report-for-doctor", "en")}
- Ask Dulce: optional AI texts, off until the user agrees, that answer questions about the user's own numbers. They describe data, can be wrong, and never suggest a dose.
- Year recap: "Your year in glucose", a short look back made from the readings on the phone.
- Plans: free download; Dulce Pro is a monthly or yearly subscription with a 14-day free trial, and works with Apple Family Sharing. Free vs Pro: ${url("en", "/pro")}
- Privacy: no account, no ads, glucose data never sold. For FreeStyle Libre the app signs in on the phone and the password never leaves it.
- Languages: the app is in 21 languages (${APP_LANGUAGES}); this website in 10 (${WEBSITE_LANGUAGES}).
- Not a medical device: no dosing advice, does not replace the sensor's own alarms.
- Contact: ${CONTACT_EMAIL}. Community (Facebook group): ${COMMUNITY_GROUP_URL}
${SOCIAL.map((s) => `- ${s.name}: ${s.url}`).join("\n")}`;

function articleUrlById(id: string, locale: AppLocale): string {
  const a = ARTICLES.find((x) => x.id === id)!;
  return articleUrl(a, isTranslated(a, locale) ? locale : "en");
}

/** Title + URL only, to keep the index under ~22 KB; the full text is in the llms-full files. */
function guides(locale: AppLocale): string {
  return ARTICLES.filter((a) => isTranslated(a, locale))
    .map((a) => `- [${pick(a.title, locale)}](${articleUrl(a, locale)})`)
    .join("\n");
}

function tools(locale: AppLocale): string {
  return TOOLS.map(({ path }) => `- [${TOOL_COPY[path][locale].title}](${url(locale, path)}): ${TOOL_COPY[path][locale].description}`).join(
    "\n",
  );
}

function help(locale: AppLocale): string {
  const text = helpLocale(locale);
  const note = text !== locale ? " (in English)" : "";
  return HELP.map(
    (h) => `- [${h.title[text]}](${url(locale, "/help/[slug]", { slug: h.id })})${note}: ${h.description[text]}`,
  ).join("\n");
}

async function pages(locale: AppLocale): Promise<string> {
  const m = (await MESSAGES[locale]()) as unknown as Record<string, Record<string, string>>;
  const page = (path: Parameters<typeof localizedPath>[1], ns: string) =>
    `- [${m[ns].title}](${url(locale, path)}): ${m[ns].description}`;
  return [
    `- [${m.metadata.defaultTitle}](${url(locale, "/")}): ${m.metadata.defaultDescription}`,
    page("/sensors", "sensors"),
    page("/setup", "setup"),
    page("/garmin", "garmin"),
    page("/chrome", "chrome"),
    `- [CarPlay](${articleUrlById("carplay", locale)}): ${pick(ARTICLES.find((a) => a.id === "carplay")!.description, isTranslated(ARTICLES.find((a) => a.id === "carplay")!, locale) ? locale : "en")}`,
    page("/pro", "pro"),
    page("/who-is-dulce-for", "audience"),
    page("/librelinkup-status", "llustatus"),
    `- [${m.help.title}](${url(locale, "/help")}): ${m.help.description}`,
    page("/affiliates", "affiliates"),
  ].join("\n");
}

const WHO_FOR = `## Who it's for

Dulce never asks what type of diabetes someone has: it shows what a supported sensor measures. Overview: ${url("en", "/who-is-dulce-for")}

- Parents and caregivers of a child with type 1 diabetes, who follow from their own iPhone. The app is used by the adult: under 14 a parent follows under their own responsibility; from 14 to 18 with a parent's consent.
- Older adults and the family who look out for them: the number on the Lock Screen and in StandBy, with no app to learn.
- People at work who can't keep opening an app: Lock Screen, Apple Watch, Garmin and CarPlay.
- People newly diagnosed, partners and carers (no limit on followers).
- Any type of diabetes with a supported sensor: type 1, LADA, type 2 with or without insulin, gestational, MODY, type 3c.
- Owners of dogs and cats with diabetes whose vet uses a glucose sensor (off-label in animals): pet mode uses the vet's target range. Dulce never suggests a range for an animal.`;

/**
 * Answers in the words people use when they ask an AI assistant, each pointing at
 * the guide that backs it. English index only. Facts must match KEY_FACTS and the
 * released app; add a line when a guide answers a new common question.
 */
const COMMON_QUESTIONS = () => `## Common questions

- **How can I see my FreeStyle Libre 3 or Libre 3 Plus glucose on the iPhone Lock Screen?** Dulce reads them through LibreLinkUp and shows a Live Activity on the Lock Screen and Dynamic Island, updated about every minute (Pro). Guides: ${articleUrlById("lock-screen", "en")} and ${articleUrlById("libre-3-plus", "en")}
- **What is the FreeStyle Libre 3 Plus and how long does it last?** Up to 15 days (Libre 3: 14), 60-minute warm-up, a reading to the phone every minute, works with several insulin pumps in the US. Guide: ${articleUrlById("libre-3-plus", "en")}
- **How do I get FreeStyle Libre on my Apple Watch?** Dulce has an Apple Watch app and complications for every watch face, fed through LibreLinkUp (Pro). Guide: ${articleUrlById("apple-watch", "en")}
- **How long does a Dexcom G7 last, and can I see it on the Lock Screen or Apple Watch?** G7: 10 days plus a 12-hour grace period; G7 15 Day: 15 days plus 12 hours. The G7 app doesn't put the number on the Lock Screen; Dulce does through Dexcom Share, plus an Apple Watch app and CarPlay (Pro). Guide: ${articleUrlById("dexcom-g7", "en")}
- **What is a good alternative to Dexcom Follow or Sugarmate on iPhone?** Dulce reads the same Dexcom Share data and adds the Lock Screen, Apple Watch and CarPlay. Comparison: ${articleUrlById("dexcom-follow-alternative", "en")}
- **How can parents follow a child's glucose, or two children at once?** Each child's phone invites the parent from Dulce; followers are free and get their own alerts. One iPhone can follow up to three people (beta), even with different sensors. Guides: ${articleUrlById("child-glucose", "en")} and ${articleUrlById("follow-several-people", "en")}
- **Does Dulce work with Eversense?** Yes, with Eversense 365 and E3, through Eversense NOW. You need a second account that follows the person wearing the sensor. The wearer's own account doesn't work. Guide: ${articleUrlById("eversense", "en")}
- **Does Dulce work with Medtrum?** Yes, with the TouchCare Nano, through EasyView and a follower account (EasyFollow). Guide: ${articleUrlById("medtrum", "en")}
- **Can I see my glucose on an Amazfit watch?** Yes, on round models with Zepp OS 3 or later. The watch doesn't measure glucose: the Dulce app on it shows the reading from your CGM (Pro). Guide: ${articleUrlById("amazfit-glucose", "en")}
- **Can I show glucose on a TV?** Yes. Open dulceglucosa.com/tv in the TV's browser and link it with a code from the Dulce app (Pro). There is nothing to install. On Apple TV, mirror the iPhone with AirPlay. Guide: ${articleUrlById("glucose-on-tv", "en")}
- **Dexcom Follow is not working, what can I do?** Check Dexcom's status page, the internet connection of the phone with the sensor, that the Dexcom app is running there, and that Share is on with the follower still on the list. Dulce reads the same Share data, so it can't fix a Share outage. Guide: ${articleUrlById("dexcom-not-working", "en")}
- **Why is LibreLinkUp not updating?** Usually the sensor phone isn't uploading (no internet, Bluetooth off, app closed) or sharing isn't set up. Guide: ${articleUrlById("librelinkup-not-working", "en")}; live status: ${url("en", "/librelinkup-status")}
- **Does an Apple Watch measure blood sugar by itself?** No. It shows readings from a CGM sensor. Guide: ${articleUrlById("apple-watch-glucose", "en")}`;


/** /llms.txt (English) or /llms-<locale>.txt. */
export async function llmsIndex(locale: AppLocale): Promise<string> {
  const en = locale === "en";
  const head = en
    ? `# Dulce\n\n${SUMMARY}`
    : `# Dulce (${LANGUAGE[locale]})\n\n${SUMMARY}\n\nThis file lists Dulce's pages and guides in ${LANGUAGE[locale]}. English index: ${absoluteUrl("/llms.txt")}`;
  const otherLanguages = en
    ? `\n\n## Other languages\n\n${OTHER_LOCALES.map((l) => `- ${LANGUAGE[l]}: ${absoluteUrl(llmsPath(l))} (full text: ${absoluteUrl(llmsFullPath(l))})`).join("\n")}`
    : "";
  const helpSection = `## Help (how-to pages)\n\n${help(locale)}`;
  const firstGuide = ARTICLES.find((a) => isTranslated(a, locale));
  const guideSection = firstGuide
    ? `## Guides\n\nEvery guide is also available as Markdown at /md/${locale}/<slug>.md (for example ${absoluteUrl(markdownPath(firstGuide, locale))}).\n\n${guides(locale)}`
    : "";
  const optional = `## Optional\n\n- [Full text of the site in ${LANGUAGE[locale]} (Markdown)](${absoluteUrl(llmsFullPath(locale))})\n- [Medical disclaimer](${url(locale, "/legal/disclaimer")})\n- [Privacy policy](${url(locale, "/legal/privacy")})`;
  return [
    head,
    KEY_FACTS,
    `## Pages\n\n${await pages(locale)}`,
    en ? COMMON_QUESTIONS() : "",
    en ? WHO_FOR : "",
    helpSection,
    `## Free tools\n\n${tools(locale)}`,
    guideSection,
    optional + otherLanguages,
  ]
    .filter(Boolean)
    .join("\n\n")
    .concat("\n");
}

/** /llms-full.txt (English) or /llms-full-<locale>.txt: the site's text in one language. */
export async function llmsFull(locale: AppLocale): Promise<string> {
  const articles = ARTICLES.filter((a) => isTranslated(a, locale))
    .map((a) => articleMarkdown(a, locale).replace(/^# /, "## ").replace(/\n## /g, "\n### "))
    .join("\n---\n\n");
  const others = locale === "en"
    ? `\n\nOther languages: ${OTHER_LOCALES.map((l) => `${LANGUAGE[l]} ${absoluteUrl(llmsFullPath(l))}`).join(", ")}.`
    : "";
  return `# Dulce: full site text in ${LANGUAGE[locale]}

${SUMMARY}

Short index: ${absoluteUrl(llmsPath(locale))}${others}

${await sitePagesMarkdown(locale)}

${TOOLS.map((t) => toolMarkdown(t.path, t.name, locale)).join("\n\n")}

# Guides in ${LANGUAGE[locale]}

${articles}
`;
}

export function textResponse(body: string): Response {
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
